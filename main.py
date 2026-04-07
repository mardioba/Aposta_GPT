from scraper import pegar_jogos
from filtro import filtrar_jogos
from bilhete import gerar_bilhete

print("📊 Buscando jogos...")
jogos = pegar_jogos()

print(f"Total: {len(jogos)}")

print("\n🧠 Analisando escanteios (SofaScore)...")

jogos_bons = filtrar_jogos(jogos)

print("\n🔥 Jogos selecionados:\n")

for j in jogos_bons:
    print(f"{j['jogo']} | média: {j['media_escanteios']}")

print("\n🎯 Gerando bilhete...\n")

bilhete = gerar_bilhete(jogos_bons)

print("📄 BILHETE:\n")
print(bilhete)