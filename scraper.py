from playwright.sync_api import sync_playwright
import time

URL = "https://www.cbf.com.br/futebol-brasileiro/tabelas/campeonato-brasileiro/serie-a/2026"

def pegar_jogos():
    jogos_lista = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        print("🌐 Abrindo página da CBF...")
        try:
            page.goto(URL, wait_until="networkidle", timeout=60000)
            
            # Aceita cookies se aparecer
            try:
                page.click("text=Concordo", timeout=2000)
            except:
                pass

            # Procura o seletor de rodada. Geralmente mostra a rodada atual.
            # Se a rodada atual já terminou (tem placares), clicamos na seta para a direita.
            print("📊 Verificando rodadas...")
            
            # Localiza a seta para a direita na seção de jogos
            botao_proxima = page.locator(".styles_rounds__M8hHN button").last
            
            # Tenta identificar se os jogos exibidos são do passado (tem "X" ou placar numérico)
            # No site da CBF, se houver 'num - num', o jogo já ocorreu.
            # Vamos clicar na seta para a direita uma vez para garantir que estamos na PRÓXIMA rodada.
            if botao_proxima.is_visible():
                print("➡️ Navegando para a PRÓXIMA rodada...")
                botao_proxima.click()
                time.sleep(2) # Espera carregar rodada
            
            # Agora extraímos os confrontos
            print("🔎 Extraindo confrontos da rodada alvo...")
            
            # Busca links que contenham o padrão de confronto (ex: "vitoria-x-sao-paulo")
            # Mas como queremos o texto amigável, buscaremos os nomes dos times em negrito ou containers
            links = page.locator("a:has-text(' x ')")
            
            total = links.count()
            for i in range(total):
                texto = links.nth(i).inner_text().strip()
                if " x " in texto and len(texto) < 60:
                    jogos_lista.append(texto)

            # Se ainda estiver vazio, tenta uma busca por spans/divs na nova rodada
            if not jogos_lista:
                elementos = page.locator(".styles_rounds__M8hHN span:has-text(' x ')")
                for i in range(elementos.count()):
                    texto = elementos.nth(i).inner_text().strip()
                    if " x " in texto and len(texto) < 60:
                        jogos_lista.append(texto)

        except Exception as e:
            print(f"❌ Erro no scraper: {e}")
        finally:
            browser.close()

    # Limpeza final
    resultado = list(set([j.replace('\n', ' ').strip() for j in jogos_lista if j]))
    
    if not resultado:
        print("⚠️ Nenhum jogo futuro detectado. Verifique os seletores.")
        return []

    print(f"✅ {len(resultado)} Jogos da próxima rodada detectados.")
    return resultado