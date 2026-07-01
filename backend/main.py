from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database.db import Base, engine
from routes import auth_routes, post_routes

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="DevLog API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router)
app.include_router(post_routes.router)

@app.get("/")
def root():
    return {"message": "DevLog API is running"}