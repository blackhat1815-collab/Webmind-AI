import { useState } from 'react'
import { useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import Sidebar from '../components/Sidebar'
import { runModule } from '../services/api'

const info = {
  webpilot: [
    'WebPilot',
    'Navigate public websites, extract page content and generate easy-to-understand website analysis reports.',
    'Enter a website URL or describe what you want WebPilot to analyze.'
  ],
  researchmind: [
    'ResearchMind',
    'Build structured research plans and evidence-linked reports. Live sources require a search provider.',
    'What topic would you like to research?'
  ],
  webguardian: [
    'WebGuardian',
    'Investigate domain details and suspicious claims without overstating certainty.',
    'Enter a website URL or describe a trust concern.'
  ],
  applymate: [
    'ApplyMate',
    'Organize application requirements, eligibility, documents and deadlines.',
    'Describe the internship, scholarship or application you are preparing.'
  ],
  pricehunter: [
    'PriceHunter',
    'Compare product options, specifications and total costs. Live prices require retailer data.',
    'Which products or specifications should be compared?'
  ],
  opportunityradar: [
    'OpportunityRadar',
    'Organize internships, scholarships, hackathons and competitions.',
    'Describe the opportunities you want to discover.'
  ],
  accessweb: [
    'AccessWeb',
    'Simplify content and support accessible, multilingual workflows.',
    'Paste text or describe the accessibility task.'
  ]
}

// Custom rendering for the Markdown report:
// tables scroll sideways inside the panel, links open in a new tab.
const markdownComponents = {
  table: ({ node, ...props }) => (
    <div className="table-scroll">
      <table {...props} />
    </div>
  ),
  a: ({ node, ...props }) => (
    <a {...props} target="_blank" rel="noopener noreferrer" />
  ),
}

export default function Module() {
  const { moduleId } = useParams()

  const item = info[moduleId] || info.researchmind

  // State is stored PER MODULE, keyed by moduleId,
  // so results from one section never appear in another.
  const [inputs, setInputs] = useState({})
  const [results, setResults] = useState({})
  const [errors, setErrors] = useState({})
  const [busyMap, setBusyMap] = useState({})

  // Values for the CURRENT module only
  const input = inputs[moduleId] || ''
  const result = results[moduleId] || null
  const error = errors[moduleId] || ''
  const busy = !!busyMap[moduleId]

  // Run the selected AI module
  async function submit(e) {
    e.preventDefault()

    // Remember which section started this request
    const currentModule = moduleId
    const text = input.trim()

    if (!text) return

    setBusyMap((b) => ({ ...b, [currentModule]: true }))
    setErrors((x) => ({ ...x, [currentModule]: '' }))
    setResults((x) => ({ ...x, [currentModule]: null }))

    try {
      const response = await runModule(currentModule, text)

      if (response?.result?.status === 'failed') {
        throw new Error(
          response.result.error || 'The module could not complete the task.'
        )
      }

      // Save the result under the section that asked for it
      setResults((x) => ({ ...x, [currentModule]: response }))

    } catch (err) {
      setErrors((x) => ({
        ...x,
        [currentModule]:
          err.response?.data?.detail ||
          err.message ||
          'Module request failed.'
      }))
    } finally {
      setBusyMap((b) => ({ ...b, [currentModule]: false }))
    }
  }

  // Read the AI module response
  const moduleResult = result?.result || result

  const report =
    moduleResult?.summary || ''

  const pageInfo =
    moduleResult?.page || {}

  const pageTitle =
    pageInfo.title || ''

  const pageUrl =
    pageInfo.url || ''

  const extractedText =
    moduleResult?.extracted_text || ''

  const notice =
    moduleResult?.notice || ''

  const sources =
    moduleResult?.sources || []

  const mode =
    moduleResult?.mode || result?.mode || 'ai_only'

  return (
    <div className="app-shell">

      <Sidebar />

      <main className="app-main">

        <div className="topbar">
          <span>
            INTELLIGENCE CONSOLE / MODULES / {item[0].toUpperCase()}
          </span>

          <span className="status-pill">
            <i /> MODULE READY
          </span>
        </div>

        <div className="module-content">

          <div className="section-eyebrow">
            SPECIALIST AGENT
          </div>

          <h1>{item[0]}</h1>

          <p className="page-intro">
            {item[1]}
          </p>

          {/* User input */}

          <div className="module-form panel">

            <label>{item[2]}</label>

            <form onSubmit={submit}>

              <textarea
                value={input}
                onChange={(e) =>
                  setInputs((i) => ({ ...i, [moduleId]: e.target.value }))
                }
                placeholder={
                  moduleId === 'webpilot'
                    ? 'https://www.python.org'
                    : 'Describe what you need…'
                }
                rows="4"
              />

              <button
                className="btn btn-primary"
                disabled={busy || !input.trim()}
              >
                {busy
                  ? (moduleId === 'webpilot' ? 'Analyzing website…' : 'Running…')
                  : 'Run module ↗'}
              </button>

            </form>

          </div>

          {/* Error */}

          {error && (
            <div className="error-box">
              {error}
            </div>
          )}

          {/* Results */}

          {result && (

            <div className="result-panel">

              <div className="result-title">

                <h2>Module output</h2>

                <span
                  className={
                    mode === 'live_browser'
                      ? 'live-tag'
                      : 'demo-tag'
                  }
                >
                  {mode.replaceAll('_', ' ')} mode
                </span>

              </div>

              {/* Website information */}

              {pageTitle && (
                <div className="website-info">
                  <h3>{pageTitle}</h3>

                  {pageUrl && (
                    <a
                      href={pageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {pageUrl}
                    </a>
                  )}
                </div>
              )}

              {/* Structured AI report */}

              {report ? (

                <div className="webpilot-report">

                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={markdownComponents}
                  >
                    {report}
                  </ReactMarkdown>

                </div>

              ) : (

                <p>
                  {moduleResult?.error ||
                    notice ||
                    'No analysis report was returned. Please try again.'}
                </p>

              )}

              {/* Original extracted content */}

              {extractedText && (

                <details className="extracted-content">

                  <summary>
                    View original extracted website text
                  </summary>

                  <pre className="page-extract">
                    {extractedText}
                  </pre>

                </details>

              )}

              {/* Browser notice */}

              {notice && (
                <p className="report-notice">
                  {notice}
                </p>
              )}

              {/* AI limitations */}

              {moduleResult?.limitations && (
                <small className="report-limitations">
                  {moduleResult.limitations}
                </small>
              )}

              {/* Sources (numbered to match [1], [2] citations in the report) */}

              {sources.length > 0 && (

                <div className="report-sources">

                  <h3>Sources and references</h3>

                  {sources.map((source, index) => (

                    <p key={index}>

                      <span className="source-num">[{index + 1}]</span>{' '}

                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {source.title || source.url}
                      </a>

                    </p>

                  ))}

                </div>

              )}

            </div>

          )}

        </div>

      </main>

    </div>
  )
}