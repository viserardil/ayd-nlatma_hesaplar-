def calculate_current_logic(P: float, V: float, cos_phi: float, q: float, phase_type: str):
    """
    Akım Hesabı ve Kesit Uygunluk Kontrolü
    - Tek Faz: I = P / (V * cos_phi)
    - Üç Faz: I = P / (3 * V * cos_phi)
    """
    # Standart Akım Taşıma Kapasiteleri (Kullanıcı Tablosuna Göre)
    capasities = {
        1: 12,
        1.5: 16,
        2.5: 21,
        4: 27,
        6: 35,
        10: 48,
        16: 65,
        25: 88,
        35: 110,
        50: 140,
        70: 175,
        95: 215,
        120: 255,
        150: 295,
        185: 340
    }

    if phase_type == "monofaze":
        I = P / (V * cos_phi) if (V * cos_phi) > 0 else 0
    else:
        I = P / (3 * V * cos_phi) if (3 * V * cos_phi) > 0 else 0
    
    i_max = capasities.get(q, 0)
    status = "Uygun" if I <= i_max else "UYGUN DEĞİL (Aşırı Yük)"
    
    return {
        "current": round(I, 2),
        "i_max": i_max,
        "status": status,
        "P": P,
        "V": V,
        "cos_phi": cos_phi,
        "q": q,
        "phase_type": phase_type
    }
