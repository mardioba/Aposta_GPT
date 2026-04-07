# bilhete.py
import json
import os
from datetime import datetime
from google import genai
from dotenv import load_dotenv

# Carrega as variáveis do arquivo .env
load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=api_key)

def gerar_bilhete(jogos):
    if not jogos:
        return {
            "bilhete": [],
            "odd_total": 0,
            "data": datetime.now().strftime('%d/%m/%Y'),
            "confianca": 0
        }

    texto_jogos = "\n".join(
        [f"{j['jogo']} (média histórica: {j['media_escanteios']})" for j in jogos]
    )

    prompt = f"""
Você é um especialista em análise estatística de escanteios (futebol).
Sua tarefa é criar um bilhete de apostas profissional baseado nos jogos abaixo:

JOGOS DISPONÍVEIS:
{texto_jogos}

REGRAS:
1. Selecione os melhores jogos (máximo 4).
2. Defina o mercado (ex: "Over 8.5 escanteios" ou "Over 9.5 escanteios") baseado na média.
3. Atribua uma odd realista entre 1.40 e 2.10 para cada jogo.
4. Calcule a odd total multiplicando as odds individuais.
5. Retorne APENAS um JSON no formato abaixo, sem explicações:

{{
  "bilhete": [
    {{
      "jogo": "Time A x Time B",
      "mercado": "Over 9.5 escanteios",
      "odd": 1.75
    }}
  ],
  "odd_total": 2.71,
  "data": "{datetime.now().strftime('%d/%m/%Y')}",
  "confianca": 85
}}

O campo 'confianca' deve ser um número de 0 a 100 baseado na média dos escanteios.
"""

    response = client.models.generate_content(
        model="gemini-2.0-flash",
        contents=prompt,
        config={
            "response_mime_type": "application/json"
        }
    )

    try:
        data = json.loads(response.text)
        if "bilhete" not in data: data["bilhete"] = []
        if "odd_total" not in data: data["odd_total"] = 0
        if "data" not in data: data["data"] = datetime.now().strftime('%d/%m/%Y')
        if "confianca" not in data: data["confianca"] = 50
        return data
    except Exception as e:
        print(f"Erro ao processar JSON: {e}")
        return {
            "bilhete": [],
            "odd_total": 0,
            "data": datetime.now().strftime('%d/%m/%Y'),
            "confianca": 0
        }