import json, logging
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.database.models import User, Task
from app.schemas import TaskInput
from app.security import get_current_user
from app.agents.orchestrator import execute

router = APIRouter(prefix="/api/tasks", tags=["tasks"])
logger = logging.getLogger(__name__)

def serialize(task: Task):
    return {"id": task.id, "prompt": task.prompt, "status": task.status, "mode": task.mode,
            "result": json.loads(task.result_json), "created_at": task.created_at.isoformat()}

@router.post("")
async def create_task(data: TaskInput, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    try:
        result = await execute(data.prompt.strip())
    except RuntimeError as exc:
        logger.exception("Workflow provider error")
        raise HTTPException(status_code=503, detail=str(exc))
    except Exception as exc:
        logger.exception("Workflow execution failed")
        raise HTTPException(status_code=500, detail="Workflow execution failed. Check backend logs for details.")
    task = Task(user_id=user.id, prompt=data.prompt.strip(), status=result["status"], mode=result["mode"], result_json=json.dumps(result, ensure_ascii=False))
    try:
        db.add(task); db.commit(); db.refresh(task)
    except Exception:
        db.rollback(); logger.exception("Could not persist workflow")
        raise HTTPException(status_code=500, detail="The workflow ran, but its result could not be saved.")
    return serialize(task)

@router.get("")
def list_tasks(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    tasks = db.query(Task).filter(Task.user_id == user.id).order_by(Task.created_at.desc()).limit(50).all()
    return [serialize(t) for t in tasks]

@router.get("/{task_id}")
def get_task(task_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    task = db.query(Task).filter(Task.id == task_id, Task.user_id == user.id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found.")
    return serialize(task)
