from fastapi import FastAPI, HTTPException, Response # <-- Добавили Response
from pydantic import BaseModel
from typing import List, Optional
import uuid # <-- Для генерации ID сессии

app = FastAPI()

class Appliance(BaseModel):
    id: int
    name: str
    power: int
    frequency: int
    price: float
    image: Optional[str] = ""
    video: Optional[str] = ""
    likes: int = 0

db = [
    Appliance(id=1, name="Супер Чайник", power=2000, frequency=50, price=2500, image="https://via.placeholder.com/300x200?text=Teapot"),
    Appliance(id=2, name="Бэкенд Утюг", power=1500, frequency=50, price=1500)
]

class LoginData(BaseModel):
    username: str
    password: str

@app.post("/api/login")
def login(data: LoginData, response: Response): # <-- Добавили response
    if data.username == "admin" and data.password == "admin":
        # Генерируем случайный ID сессии (в реальной лабе он должен сохраняться в Redis)
        session_id = str(uuid.uuid4())

        # Устанавливаем cookie
        response.set_cookie(
            key="session",
            value=session_id,
            httponly=True,
            max_age=3600,
            samesite="lax"
        )

        # Возвращаем успех БЕЗ ТОКЕНА
        return {"status": "success", "message": "Вы успешно вошли"}

    raise HTTPException(status_code=401, detail="Bad credentials")

@app.get("/api/appliances", response_model=List[Appliance])
def get_appliances(minPower: int = 0):
    return [item for item in db if item.power >= minPower]

@app.post("/api/appliances")
def add_appliance(item: Appliance):
    item.id = len(db) + 1
    db.append(item)
    return item

@app.delete("/api/appliances/{item_id}")
def delete_appliance(item_id: int):
    global db
    db = [item for item in db if item.id != item_id]
    return {"ok": True}

@app.post("/api/appliances/{item_id}/like")
def like_appliance(item_id: int):
    for item in db:
        if item.id == item_id:
            item.likes += 1
            return item
    raise HTTPException(status_code=404)
