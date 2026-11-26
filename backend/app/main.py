
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.products import router as products_router

app = FastAPI(
    title="PixScriti Admin API",
    description="Backend API for the PixScriti Admin Dashboard",
    version="1.0.0",
)

# Allow requests from the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routes
app.include_router(products_router)

@app.get("/")
def root():
    return {
        "message": "Welcome to PixScriti Admin API",
        "status": "running",
    }


@app.get("/api/v1/health")
def health_check():
    return {
        "status": "healthy",
        "application": "PixScriti Admin",
    }