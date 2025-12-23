from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
import os

from app.routers import web

# إنشاء التطبيق
app = FastAPI(
    title="My FastAPI Project",
    description="مشروع FastAPI مع واجهة HTML",
    version="1.0.0"
)

# تحميل القوالب والملفات الثابتة
templates = Jinja2Templates(directory="app/templates")

# تضمين الراوترات
app.include_router(web.router)

# خدمة الملفات الثابتة
app.mount("/static", StaticFiles(directory="app/static"), name="static")

@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    return templates.TemplateResponse(
        "index.html",
        {"request": request, "title": "الصفحة الرئيسية"}
    )

@app.get("/health")
async def health_check():
    return {"status": "healthy", "message": "التطبيق يعمل بشكل صحيح"}