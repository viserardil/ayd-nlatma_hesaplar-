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

def calculate_voltage_drop_logic(L: float, P: float, q: float, phase_type: str):
    """
    Gerilim Düşümü Hesabı:
    - Tek Faz: %e = 0.074 * (L * P) / q
    - Üç Faz: %e = 0.0124 * (L * P) / q
    (P: kW, L: Metre, q: mm2)
    """
    constant = 0.074 if phase_type == "monofaze" else 0.0124
    
    # Formül: e_yuzde = constant * (L * P) / q
    e_yuzde = constant * (L * P) / q if q > 0 else 0
    
    # Standart limitler: Aydınlatma/Priz için %1.5, Ana besleme için %3
    status = "Uygun" if e_yuzde <= 1.5 else "Uygun Değil"
    if phase_type == "trifaze" and e_yuzde <= 3:
        status = "Uygun"
    elif phase_type == "trifaze" and e_yuzde > 3:
        status = "Uygun Değil"

    return {
        "e_yuzde": round(e_yuzde, 4),
        "L": L,
        "P_kw": P,
        "q_mm2": q,
        "phase_type": phase_type,
        "status": status,
        "constant_used": constant
    }
