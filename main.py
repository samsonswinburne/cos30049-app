from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class SimpleRequest(BaseModel):
    email: str
    body: str
    subject: str
@app.get("/")
async def root():
    return {"message": "Hello World"}


@app.get("/hello/{name}")
async def say_hello(name: str):
    return {"message": f"Hello {name}"}

@app.post("/api/simple")
async def get_api_result(request: SimpleRequest):
