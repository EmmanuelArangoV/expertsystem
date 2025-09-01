import clips

def recomendar_fertilizante(tipo_suelo, ph_valor, humedad_valor):
    print("=== DEBUG INICIO ===")
    print("tipo_suelo:", tipo_suelo)
    print("ph_valor:", ph_valor)
    print("humedad_valor:", humedad_valor)

    # Normalizar el tipo de suelo (capitalizar primera letra)
    tipo_suelo = tipo_suelo.capitalize()

    # Crear el entorno
    env = clips.Environment()

    # --- Reglas de selección de fertilizante base según tipo de suelo ---
    env.build('(defrule fertilizante_arenoso (suelo Arenoso) => (assert (combinacion "A")))')
    env.build('(defrule fertilizante_franco (suelo Franco) => (assert (combinacion "B")))')
    env.build('(defrule fertilizante_arcilloso (suelo Arcilloso) => (assert (combinacion "C")))')

    # --- Reglas de ajuste según pH ---
    env.build('(defrule reglaA-Acido (ph Acido) (combinacion "A") => (assert (combinacion "A + cal")))')
    env.build('(defrule reglaA-Neutro (ph Neutro) (combinacion "A") => (assert (combinacion "A sin ajuste")))')
    env.build('(defrule reglaA-Alcalino (ph Alcalino) (combinacion "A") => (assert (combinacion "A + acido")))')

    env.build('(defrule reglaB-Acido (ph Acido) (combinacion "B") => (assert (combinacion "B + cal")))')
    env.build('(defrule reglaB-Neutro (ph Neutro) (combinacion "B") => (assert (combinacion "B sin ajuste")))')
    env.build('(defrule reglaB-Alcalino (ph Alcalino) (combinacion "B") => (assert (combinacion "B + acido")))')

    env.build('(defrule reglaC-Acido (ph Acido) (combinacion "C") => (assert (combinacion "C + cal")))')
    env.build('(defrule reglaC-Neutro (ph Neutro) (combinacion "C") => (assert (combinacion "C sin ajuste")))')
    env.build('(defrule reglaC-Alcalino (ph Alcalino) (combinacion "C") => (assert (combinacion "C + acido")))')

    # --- Reglas de frecuencia de fertilización según pH ---
    env.build('(defrule frecuencia_acido (ph Acido) => (assert (frecuencia "Cada 30 días")))')
    env.build('(defrule frecuencia_neutro (ph Neutro) => (assert (frecuencia "Cada 45 días")))')
    env.build('(defrule frecuencia_alcalino (ph Alcalino) => (assert (frecuencia "Cada 60 días")))')

    # --- Reglas de frecuencia de riego según humedad y pH ---
    env.build('(defrule riego_bajo_acido (humedad Baja) (ph Acido) => (assert (riego "Cada 2 días")))')
    env.build('(defrule riego_bajo_neutro (humedad Baja) (ph Neutro) => (assert (riego "Cada 3 días")))')
    env.build('(defrule riego_bajo_alcalino (humedad Baja) (ph Alcalino) => (assert (riego "Cada 4 días")))')

    env.build('(defrule riego_medio_acido (humedad Media) (ph Acido) => (assert (riego "Cada 4 días")))')
    env.build('(defrule riego_medio_neutro (humedad Media) (ph Neutro) => (assert (riego "Cada 5 días")))')
    env.build('(defrule riego_medio_alcalino (humedad Media) (ph Alcalino) => (assert (riego "Cada 6 días")))')

    env.build('(defrule riego_alto_acido (humedad Alta) (ph Acido) => (assert (riego "Cada 6 días")))')
    env.build('(defrule riego_alto_neutro (humedad Alta) (ph Neutro) => (assert (riego "Cada 7 días")))')
    env.build('(defrule riego_alto_alcalino (humedad Alta) (ph Alcalino) => (assert (riego "Cada 8 días")))')

    # Clasificar pH
    if ph_valor < 6.0:
        nivel_ph = "Acido"
    elif 6.0 <= ph_valor <= 7.5:
        nivel_ph = "Neutro"
    else:
        nivel_ph = "Alcalino"

    # Clasificar humedad
    if humedad_valor < 40:
        nivel_humedad = "Baja"
    elif 40 <= humedad_valor <= 70:
        nivel_humedad = "Media"
    else:
        nivel_humedad = "Alta"

    print(f"Clasificaciones: tipo_suelo={tipo_suelo}, nivel_ph={nivel_ph}, nivel_humedad={nivel_humedad}")

    # --- Asignar hechos ---
    env.assert_string(f'(suelo {tipo_suelo})')
    env.assert_string(f'(ph {nivel_ph})')
    env.assert_string(f'(humedad {nivel_humedad})')

    # --- Ejecutar el motor de inferencia ---
    env.run()

    # --- Extraer resultados ---
    combinaciones = []
    frecuencia = "No determinada"
    riego = "No determinado"

    for fact in env.facts():
        print(f"Fact: {fact.template.name} -> {fact}")
        if fact.template.name == "combinacion":
            combinaciones.append(fact[0])
        elif fact.template.name == "frecuencia":
            frecuencia = fact[0]
        elif fact.template.name == "riego":
            riego = fact[0]

    print(f"Combinaciones encontradas: {combinaciones}")
    print(f"Frecuencia: {frecuencia}")
    print(f"Riego: {riego}")

    # --- Construir análisis ---
    analisis = ""

    # Paso 1: Selección de fertilizante base
    if combinaciones:
        analisis += "Se escogió fertilizante: " + combinaciones[0] + ". "

    # Paso 2: Ajuste según pH (si hay un ajuste)
    if len(combinaciones) > 1:
        analisis += "Después de analizar el pH, se ajustó a: " + combinaciones[-1] + ". "

    # Paso 3: Frecuencia de fertilización
    analisis += "Frecuencia de fertilización recomendada: " + frecuencia + ". "

    # Paso 4: Frecuencia de riego
    analisis += "Se analizó el pH junto a la humedad del suelo enda una frecuencia de riego de: " + riego + ". "

    resultado = {
        "fertilizante": combinaciones[-1] if combinaciones else "No determinado",
        "frecuencia_fertilizacion": frecuencia,
        "frecuencia_riego": riego,
        "nivel_ph": nivel_ph,
        "nivel_humedad": nivel_humedad,
        "tipo_suelo": tipo_suelo,
        "analisis": analisis
    }

    print("=== RESULTADO ===")
    print(resultado)
    print("=== DEBUG FIN ===")

    return resultado