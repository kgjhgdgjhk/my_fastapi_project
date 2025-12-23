from fastapi import APIRouter, Request, Form
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.templating import Jinja2Templates
import os

router = APIRouter(tags=["web"])
templates = Jinja2Templates(directory="app/templates")

# بيانات تجريبية
users = [
    {"id": 1, "name": "أحمد", "email": "ahmed@example.com"},
    {"id": 2, "name": "محمد", "email": "mohamed@example.com"},
    {"id": 3, "name": "فاطمة", "email": "fatima@example.com"}
]

@router.get("/about", response_class=HTMLResponse)
async def about_page(request: Request):
    return templates.TemplateResponse(
        "about.html",
        {"request": request, "title": "معلومات عنا"}
    )

@router.get("/users", response_class=HTMLResponse)
async def users_page(request: Request):
    return templates.TemplateResponse(
        "users.html",
        {"request": request, "title": "قائمة المستخدمين", "users": users}
    )

@router.get("/contact", response_class=HTMLResponse)
async def contact_page(request: Request):
    return templates.TemplateResponse(
        "contact.html",
        {"request": request, "title": "اتصل بنا"}
    )

@router.post("/contact")
async def submit_contact(
    request: Request,
    name: str = Form(...),
    email: str = Form(...),
    message: str = Form(...)
):
    # هنا يمكنك حفظ الرسالة في قاعدة بيانات
    print(f"رسالة جديدة من: {name} ({email})")
    print(f"الرسالة: {message}")
    
    # إعادة توجيه بعد الإرسال
    return RedirectResponse(url="/contact?success=true", status_code=303)

@router.get("/api/users")
async def get_users():
    return {"users": users, "count": len(users)}