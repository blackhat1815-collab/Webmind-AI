from pydantic import BaseModel, EmailStr, Field, ConfigDict, field_validator
from typing import Any

class SignupInput(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    @field_validator("name")
    @classmethod
    def clean_name(cls, value: str) -> str:
        value = value.strip()
        if len(value) < 2:
            raise ValueError("Name must contain at least two characters.")
        return value

class LoginInput(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)

class TaskInput(BaseModel):
    prompt: str = Field(min_length=3, max_length=4000)
    @field_validator("prompt")
    @classmethod
    def clean_prompt(cls, value: str) -> str:
        value = value.strip()
        if len(value) < 3:
            raise ValueError("Please enter a more detailed request.")
        return value

class BrowserVisitInput(BaseModel):
    url: str = Field(min_length=8, max_length=2048)

class UserOutput(BaseModel):
    id: int
    name: str
    email: str
    model_config = ConfigDict(from_attributes=True)

class TaskOutput(BaseModel):
    id: int
    prompt: str
    status: str
    mode: str
    result: dict[str, Any]
    created_at: str
