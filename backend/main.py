from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session

from agent import graph
from database import SessionLocal, engine
from models import Base, Interaction
from schemas import InteractionCreate

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

chat_history = []


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {"message": "AI CRM Backend is Running Successfully!"}


@app.post("/save")
def save_interaction(data: InteractionCreate):
    db: Session = SessionLocal()

    interaction = Interaction(
        doctor_name=data.doctor_name,
        hospital=data.hospital,
        date=data.date,
        interaction_type=data.interaction_type,
        discussion=data.discussion,
        followup_date=data.followup_date,
    )

    db.add(interaction)
    db.commit()
    db.refresh(interaction)
    db.close()

    return {
        "status": "success",
        "message": "Interaction saved successfully!"
    }


@app.post("/chat")
def chat(request: ChatRequest):
    result = graph.invoke({
        "input": request.message
    })

    ai_reply = result["output"]

    chat_history.append({
        "user": request.message,
        "ai": ai_reply
    })

    return {
        "reply": ai_reply
    }


@app.get("/history")
def get_history():
    return chat_history

@app.get("/interactions")
def get_interactions():
    db = SessionLocal()

    interactions = db.query(Interaction).all()

    db.close()

    return interactions


@app.put("/interactions/{id}")
def update_interaction(id: int, data: InteractionCreate):
    db = SessionLocal()

    interaction = db.query(Interaction).filter(Interaction.id == id).first()

    if not interaction:
        db.close()
        return {"message": "Interaction not found"}

    interaction.doctor_name = data.doctor_name
    interaction.hospital = data.hospital
    interaction.date = data.date
    interaction.interaction_type = data.interaction_type
    interaction.discussion = data.discussion
    interaction.followup_date = data.followup_date

    db.commit()
    db.refresh(interaction)
    db.close()

    return {
        "status": "success",
        "message": "Interaction updated successfully!"
    }