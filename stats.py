# stats.py
import requests

def buscar_time_id(nome_time):
    # Tenta limpar o nome (removendo siglas se vierem no texto, ex: "VIT-BA")
    # No SofaScore, o "nome" do time na busca é flexível.
    url = f"https://api.sofascore.com/api/v1/search/all?q={nome_time}"

    try:
        r = requests.get(url, timeout=10)
        data = r.json()

        for item in data.get("results", []): # Mudou de 'teams' para 'results' no SofaScore as vezes
            if item.get("type") == "team" and nome_time.lower() in item.get("entity", {}).get("name", "").lower():
                return item["entity"]["id"]

        # Se não achou na busca geral, tenta no teams
        for item in data.get("teams", []):
            if nome_time.lower() in item["name"].lower():
                return item["id"]

    except Exception:
        return None


def pegar_estatisticas_time(time_id):
    try:
        url = f"https://api.sofascore.com/api/v1/team/{time_id}/statistics/overall"
        r = requests.get(url, timeout=10)
        data = r.json()
        stats = data.get("statistics", {})
        return stats.get("cornerKicks", {}).get("average", 0)
    except Exception:
        return 0


def analisar_jogo(jogo):
    try:
        # Padrão esperado do scraper: "Time A x Time B" ou "SÃO 4 x 1 CRU"
        # Precisamos limpar placares se existirem.
        partes = jogo.split(" x ")
        if len(partes) != 2:
            return None
            
        casa_cru = partes[0].strip()
        fora_cru = partes[1].strip()

        # Limpa placares (ex: se for "SÃO 4")
        # Se o final for um número, removemos
        def limpar_nome(n):
            import re
            return re.sub(r'\d+', '', n).strip()

        casa = limpar_nome(casa_cru)
        fora = limpar_nome(fora_cru)

        id_casa = buscar_time_id(casa)
        id_fora = buscar_time_id(fora)

        if not id_casa or not id_fora:
            return None

        esc_casa = pegar_estatisticas_time(id_casa)
        esc_fora = pegar_estatisticas_time(id_fora)

        media_total = float(esc_casa) + float(esc_fora)

        return {
            "jogo": f"{casa} x {fora}",
            "media_escanteios": round(media_total, 2)
        }

    except Exception as e:
        print(f"Erro analisando stats de {jogo}: {e}")
        return None