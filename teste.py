from playwright.sync_api import sync_playwright

URL = "https://www.cbf.com.br/futebol-brasileiro/tabelas/campeonato-brasileiro/serie-a/2026"

def pegar_jogos():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False)
        page = browser.new_page()

        print("🌐 Abrindo página...")
        page.goto(URL)
        page.wait_for_load_state("networkidle")

        print("➡️ Clicando UMA vez na seta...")

        botao_direita = page.locator('aside header div button').nth(1)

        # garante que está visível
        botao_direita.wait_for()

        # clica só uma vez
        botao_direita.click()

        # espera atualizar (importante!)
        page.wait_for_selector('div[class*="styles_gameCardContainer"]')

        print("📊 Coletando jogos...\n")

        jogos = page.locator('div[class*="styles_gameCardContainer"]')

        for i in range(jogos.count()):
            jogo = jogos.nth(i)

            try:
                texto = jogo.inner_text()
                linhas = [l.strip() for l in texto.split("\n") if l.strip()]

                # padrão fixo
                time_casa = linhas[0]
                time_fora = linhas[2]

                # procura linha que contém data
                data_hora = next((l for l in linhas if "/" in l and "-" in l), "")

                print(f"{data_hora} - {time_casa} x {time_fora}")

            except Exception as e:
                print(f"Erro: {e}")

        browser.close()


# EXECUTA
pegar_jogos()