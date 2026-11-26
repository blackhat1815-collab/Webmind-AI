import ipaddress, socket
from urllib.parse import urlparse, urljoin
import httpx
from bs4 import BeautifulSoup

async def _validate_public_url(url: str) -> str:
    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https") or not parsed.hostname:
        raise ValueError("Enter a valid public http:// or https:// URL.")
    if parsed.username or parsed.password:
        raise ValueError("URLs containing embedded credentials are not allowed.")
    host = parsed.hostname.rstrip(".").lower()
    if host == "localhost" or host.endswith((".localhost", ".local", ".internal")):
        raise ValueError("Local and internal addresses are not allowed.")
    try:
        addresses = socket.getaddrinfo(host, parsed.port or (443 if parsed.scheme == "https" else 80), type=socket.SOCK_STREAM)
    except socket.gaierror:
        raise ValueError("The website hostname could not be resolved.")
    for item in addresses:
        ip = ipaddress.ip_address(item[4][0].split("%", 1)[0])
        if not ip.is_global:
            raise ValueError("The website resolves to a private or reserved network address and was blocked.")
    return url

async def visit_public_page(url: str) -> dict:
    current = await _validate_public_url(url)
    headers = {"User-Agent": "WEBMIND-AI/1.0 (public-page-reader)"}
    async with httpx.AsyncClient(timeout=18, follow_redirects=False, headers=headers) as client:
        for _ in range(6):
            await _validate_public_url(current)
            response = await client.get(current)
            if response.is_redirect:
                location = response.headers.get("location")
                if not location:
                    break
                current = urljoin(str(response.url), location)
                continue
            response.raise_for_status()
            content_type = response.headers.get("content-type", "")
            if "text/html" not in content_type and "text/plain" not in content_type:
                raise ValueError(f"Unsupported content type: {content_type or 'unknown'}. Only HTML and plain text pages are supported.")
            if len(response.content) > 3_000_000:
                raise ValueError("The page is larger than the 3 MB extraction limit.")
            if "text/plain" in content_type:
                title, text = str(response.url), response.text
            else:
                soup = BeautifulSoup(response.text, "html.parser")
                title = soup.title.get_text(" ", strip=True) if soup.title else str(response.url)
                for node in soup(["script", "style", "noscript", "svg"]):
                    node.decompose()
                text = soup.get_text(" ", strip=True)
            return {"mode": "live_browser", "url": str(response.url), "title": title, "text": text[:16000],
                    "notice": "Public page content extracted. No forms were submitted and no account actions were performed."}
        raise ValueError("The website redirected too many times.")
