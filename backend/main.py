from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from demand_power import calculate_demand_power_logic
from voltage_drop import calculate_voltage_drop_logic
from current_compliance import calculate_current_logic

app = FastAPI(title="Aydınlatma Proje API")

# Frontend ile iletişim için CORS ayarları
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class DemandPowerInput(BaseModel):
    installed_power: float

class VoltageDropInput(BaseModel):
    L: float
    P: float
    q: float
    phase_type: str

class CurrentInput(BaseModel):
    P: float
    V: float
    cos_phi: float
    q: float
    phase_type: str

@app.get("/")
def read_root():
    return {"message": "Aydınlatma Proje API çalışıyor."}

@app.post("/calculate/demand-power")
def calculate_demand_power(data: DemandPowerInput):
    # Hesaplama mantığını ayrı dosyadan çağırıyoruz
    result = calculate_demand_power_logic(data.installed_power)
    return result

@app.post("/calculate/voltage-drop")
def calculate_voltage_drop(data: VoltageDropInput):
    result = calculate_voltage_drop_logic(data.L, data.P, data.q, data.phase_type)
    return result

@app.post("/calculate/current")
def calculate_current(data: CurrentInput):
    result = calculate_current_logic(data.P, data.V, data.cos_phi, data.q, data.phase_type)
    return result

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
