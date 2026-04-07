# filtro.py
from stats import analisar_jogo

def filtrar_jogos(jogos):
    bons = []

    for j in jogos:
        analise = analisar_jogo(j)

        if not analise:
            continue

        if analise["media_escanteios"] >= 9:
            bons.append(analise)

    # ordena pelos melhores
    bons.sort(key=lambda x: x["media_escanteios"], reverse=True)

    return bons[:4]