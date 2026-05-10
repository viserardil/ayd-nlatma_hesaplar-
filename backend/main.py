from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from calculations import calculate_demand_power_logic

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

@app.get("/")
def read_root():
    return {"message": "Aydınlatma Proje API çalışıyor."}

@app.post("/calculate/demand-power")
def calculate_demand_power(data: DemandPowerInput):
    # Hesaplama mantığını ayrı dosyadan çağırıyoruz
    result = calculate_demand_power_logic(data.installed_power)
    return result

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
