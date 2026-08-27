from pydantic import BaseModel


class Transport(BaseModel):
    mode: str
    duration: str
    cost: int