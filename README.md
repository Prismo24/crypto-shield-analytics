# 🛡️ Crypto-Shield Analytics | Enterprise-Grade DeFi Monitor

[![React](https://img.shields.io/badge/React-19-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-purple.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC.svg)](https://tailwindcss.com/)

**Crypto-Shield Analytics** es una plataforma avanzada de monitoreo de criptomonedas diseñada con una capa profunda de ciberseguridad y análisis predictivo mediante IA. Esta aplicación representa la convergencia entre el desarrollo frontend moderno y la auditoría de seguridad descentralizada.

---

## 🎯 Key Differentiators (Value Proposition)

* **Cyber-Security Core**: Módulo de validación heurística de billeteras EVM para detectar patrones de phishing y direcciones maliciosas.
* **AI-Powered Insights**: Integración nativa con **Google Gemini 3 Flash** para generar diagnósticos de mercado y sentimiento en tiempo real.
* **High-Performance Architecture**: Implementación de **TanStack Query** para polling de datos cada 30 segundos con estrategias de caching agresivas.
* **Premium UX/UI**: Estética "Glassmorphism" con soporte nativo para **Dark/Light Mode** persistente y animaciones de alta fidelidad vía **Framer Motion**.

---

## 🛠️ Technical Stack & Architecture

### Frontend Engine
* **Core**: React 19 (Hooks, Suspense, Error Boundaries).
* **Build Tool**: Vite 6 (HMR optimizado para hardware i9 de 13ª generación).
* **State Management**: 
    * `Zustand`: Para el estado global del tema y navegación.
    * `TanStack Query`: Para el manejo de estado asíncrono y caché de servidor.
* **Styling**: Tailwind CSS (Estrategia de clases dinámicas y custom properties).

### Architecture Pattern: Feature-First
El proyecto sigue una estructura basada en funcionalidades (`/features`), lo que garantiza escalabilidad y separación de responsabilidades (*Separation of Concerns*):
- `market/`: Lógica de visualización de activos y tablas.
- `wallet-shield/`: Algoritmos de validación de seguridad.
- `analytics/`: Integración con modelos LLM.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20.19+ / 22.12+
- Gemini API Key ([Google AI Studio](https://aistudio.google.com/))

### Installation
1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/tu-usuario/crypto-shield-analytics.git](https://github.com/tu-usuario/crypto-shield-analytics.git)