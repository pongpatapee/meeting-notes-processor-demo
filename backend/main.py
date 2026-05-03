from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers.process import router as process_router

app = FastAPI(title="Meeting Notes Processor")

app.include_router(process_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}
