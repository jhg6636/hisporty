from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine
import models
from routers import auth, teams, matches, reviews

# Create database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Hisporty API",
    description="KBO Match Review Platform API",
    version="2.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # Next.js default port
        "http://localhost:3001",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(teams.router)
app.include_router(matches.router)
app.include_router(reviews.router)


@app.get("/")
def root():
    """Root endpoint"""
    return {
        "message": "Welcome to Hisporty API",
        "version": "2.0.0",
        "docs": "/docs"
    }


@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}


@app.on_event("startup")
async def startup_event():
    """Run on startup"""
    print("🚀 Hisporty API is starting...")
    print("📚 API documentation available at: http://localhost:8000/docs")
