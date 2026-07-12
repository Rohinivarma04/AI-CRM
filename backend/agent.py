from langchain_groq import ChatGroq
from langgraph.graph import StateGraph, END
from typing import TypedDict
from config import GROQ_API_KEY


# State for LangGraph
class AgentState(TypedDict):
    input: str
    output: str


# Load Groq LLM
llm = ChatGroq(
    groq_api_key=GROQ_API_KEY,
    model_name="llama-3.3-70b-versatile"
)


# AI Node
def ai_node(state: AgentState):
    response = llm.invoke(state["input"])

    return {
        "output": response.content
    }


# Build LangGraph
builder = StateGraph(AgentState)

builder.add_node("ai_node", ai_node)

builder.set_entry_point("ai_node")

builder.add_edge("ai_node", END)

graph = builder.compile()