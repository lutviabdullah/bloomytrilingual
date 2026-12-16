<div align="center">

  <h1>🌱🌸 Bloomy Trilingual</h1>
  <p><em>A cute, gamified trilingual mental wellness, habit-quest, and family care companion built with React, Vite & Tailwind CSS.</em></p>

  <p>
    <img src="https://img.shields.io/badge/React-18+-2E6F5E?style=for-the-badge&logo=react&logoColor=FAF9F6" alt="React" />
    <img src="https://img.shields.io/badge/Vite-Bundler-D97742?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-Styling-182622?style=for-the-badge&logo=tailwindcss&logoColor=FAF9F6" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/i18n-Trilingual_+_IME-2E6F5E?style=for-the-badge&logo=googletranslate&logoColor=white" alt="Trilingual i18n" />
    <img src="https://img.shields.io/badge/Deploy-Vercel-182622?style=for-the-badge&logo=vercel&logoColor=FAF9F6" alt="Vercel Ready" />
  </p>

  <p>
    <a href="#-interactive-feature-garden">Explore Features</a> •
    <a href="#-architecture--user-flow">System Flow</a> •
    <a href="#-project-anatomy">Project Structure</a> •
    <a href="#-quickstart">Run Locally</a>
  </p>

</div>

---

### 🪴 Why Bloomy?

Most wellness apps feel clinical, rigid, or locked into a single language. **Bloomy Trilingual** blends **behavioral habit loops**, **botanical visual feedback** (`BloomyMascot`, `PottedPlant`, `PetalConfetti`), **guided grounding tools**, and **therapist & family care workflows** into a responsive mobile-first experience—complete with real-time trilingual switching and Input Method Editor (`IME`) support.

---

### 🧭 Architecture & User Flow

```mermaid
flowchart TD
    A["🌼 OnboardingScreen<br/>(Language & Initial Setup)"] --> B["🏡 HomeScreen<br/>(Daily Quests, PottedPlant & MoodFace)"]
    B --> C["📓 JournalScreen<br/>(Reflections & Weekly Report)"]
    B --> D["🩺 TherapistsScreen & BookingScreen<br/>(LiveChat, WaitingRoom & Ticket)"]
    B --> E["👨‍👩‍👧 FamilyScreen<br/>(Shared Care & Curriculum Modules)"]
    B -.-> F["🆘 Quick Wellness Modals<br/>(BreathingModal, SosModal & EcoHabits)"]
    G["🌐 i18n Engine<br/>(translations.js + contentData.js + ime.js)"] --> B
    G --> C
    G --> D
    G --> E

    style A fill:#FAF9F6,stroke:#2E6F5E,color:#182622
    style B fill:#2E6F5E,stroke:#182622,color:#FAF9F6
    style C fill:#FAF9F6,stroke:#2E6F5E,color:#182622
    style D fill:#FAF9F6,stroke:#2E6F5E,color:#182622
    style E fill:#FAF9F6,stroke:#2E6F5E,color:#182622
    style F fill:#D97742,stroke:#182622,color:#FAF9F6
    style G fill:#182622,stroke:#2E6F5E,color:#FAF9F6
