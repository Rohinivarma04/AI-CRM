from pydantic import BaseModel


class InteractionCreate(BaseModel):
    doctor_name: str
    hospital: str
    date: str
    interaction_type: str
    discussion: str
    followup_date: str