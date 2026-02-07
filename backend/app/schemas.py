from pydantic import BaseModel
from datetime import date

class CustomerCreate(BaseModel):
    first_name: str
    last_name: str
    date_of_birth: date

class CustomerResponse(CustomerCreate):
    id: int

    class Config:
        from_attributes = True
