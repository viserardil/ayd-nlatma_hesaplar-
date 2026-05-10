def calculate_demand_power_logic(installed_power: float):
    """
    Talep Güç Hesabı Mantığı:
    - İlk 8000 W'a kadar: 0.6 çarpanı
    - 8000 W ve üzeri: 0.4 çarpanı
    """
    p = installed_power
    demand_power = 0
    
    if p <= 8000:
        demand_power = p * 0.6
    else:
        demand_power = (8000 * 0.6) + ((p - 8000) * 0.4)
    
    return {
        "installed_power": p,
        "demand_power": round(demand_power, 2),
        "reduction_factor": round(demand_power / p, 3) if p > 0 else 0
    }

# Gelecekte buraya Gerilim Düşümü, Aydınlatma Verimi vb. fonksiyonlar eklenecek.
