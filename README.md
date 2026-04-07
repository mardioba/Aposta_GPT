# ⚽ Corner Bet PRO - Dashboard de Escanteios

[![Python 3.11](https://img.shields.io/badge/python-3.11-blue.svg)](https://www.python.org/downloads/release/python-3110/)
[![React 18](https://img.shields.io/badge/react-18-blue.svg)](https://reactjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

O **Corner Bet PRO** é uma plataforma analítica de alta performance para apostas esportivas, focada exclusivamente no mercado de escanteios do **Brasileirão Série A**. Utilizando Inteligência Artificial (Gemini) e automação de dados reais (CBF), o sistema gera bilhetes otimizados com odds realistas e alta probabilidade de acerto.

---

## 📸 Demonstração

![Dashboard Preview](/home/mardio/.gemini/antigravity/brain/3f25da61-3566-4bc8-8302-270166ad9c19/corner_bet_pro_round_11_verification_1775574568236.png)

*Interface moderna com dark theme e comprovante de aposta estilizado.*

---

## ✨ Funcionalidades Principais

*   **🏆 Monitoramento em Tempo Real**: Scraper automatizado que navega pelas rodadas do Brasileirão no site oficial da CBF.
*   **🧠 IA de Predição**: Integração com Google Gemini para análise estatística e definição de mercados (Over 8.5/9.5).
*   **📊 Cálculo de Odds**: Algoritmo que atribui odds realistas baseadas na média histórica de escanteios das equipes.
*   **🖼️ Exportação de Bilhete**: Gerador automático de comprovante em formato PNG para compartilhamento fácil.
*   **📱 Design Responsivo**: Interface premium construída com Tailwind CSS e Framer Motion.

---

## 🛠️ Stack Tecnológica

### Backend
*   **Linguagem**: Python 3.11
*   **Framework**: FastAPI
*   **Automação**: Playwright (Web Scraping)
*   **IA**: Google Generative AI (Gemini 2.0 Flash)

### Frontend
*   **Framework**: React (Vite)
*   **Estilização**: Tailwind CSS + Lucide Icons
*   **Animações**: Framer Motion
*   **Utilidades**: HTML2Canvas (Exportação de Imagem)

---

## 🚀 Instalação e Configuração

### 1. Pré-requisitos
*   Python 3.11+
*   Node.js 18+
*   Chave de API do Google Gemini

### 2. Configuração do Ambiente
Clone o repositório e crie o arquivo `.env` na raiz do projeto:

```env
GEMINI_API_KEY=sua_chave_aqui
PORT=8000
```

### 3. Instalação das Dependências

**Backend:**
```bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
playwright install chromium
```

**Frontend:**
```bash
cd frontend
npm install
```

### 4. Executando o Projeto
Para rodar tanto o servidor quanto o dashboard simultaneamente:
```bash
chmod +x run_dashboard.sh
./run_dashboard.sh
```

Acesse o dashboard em: `http://localhost:3000`

---

## 📑 Arquitetura do Projeto

*   `main_api.py`: Servidor FastAPI com endpoints de análise.
*   `scraper.py`: Motor de extração de dados da CBF.
*   `bilhete.py`: Lógica de processamento e integração com IA.
*   `stats.py`: Cálculo de médias e integração com SofaScore API.
*   `frontend/`: Aplicação React com o Dashboard.

---

## ⚠️ Aviso Legal
Este software é uma ferramenta de auxílio estatístico. Apostas esportivas envolvem riscos financeiros. Jogue sempre com responsabilidade (18+).

---

© 2026 Corner Bet PRO Dashboard • Desenvolvido para Excelência Analítica.
