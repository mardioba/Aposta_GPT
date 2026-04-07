# main_api.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from scraper import pegar_jogos
from filtro import filtrar_jogos
from bilhete import gerar_bilhete
import uvicorn
import os

app = FastAPI(title="Corner Bet PRO API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "online", "service": "Corner Bet PRO"}

@app.get("/api/jogos")
async def get_jogos():
    try:
        jogos_brutos = pegar_jogos()
        jogos_bons = filtrar_jogos(jogos_brutos)
        return {"jogos": jogos_bons, "total": len(jogos_bons)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/bilhete")
async def get_new_bilhete():
    try:
        print("📥 Recebendo requisição para novo bilhete...")
        jogos_brutos = pegar_jogos()
        jogos_bons = filtrar_jogos(jogos_brutos)
        bilhete_json = gerar_bilhete(jogos_bons)
        print(f"✅ Bilhete gerado: {bilhete_json}")
        return bilhete_json
    except Exception as e:
        print(f"❌ Erro ao gerar bilhete: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("main_api:app", host="0.0.0.0", port=port, reload=True)
