from fastapi import FastAPI
from pydantic import BaseModel
from script import recomendar_fertilizante
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Habilitar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class FertilizanteRequest(BaseModel):
    tipo_suelo: str
    ph_valor: float
    humedad_valor: float

@app.post("/recomendar_fertilizante")
def recomendar_fertilizante_endpoint(request: FertilizanteRequest):
    resultado = recomendar_fertilizante(request.tipo_suelo, request.ph_valor, request.humedad_valor)
    return resultado