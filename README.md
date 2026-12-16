<div align="center">

  <h1>🌱🌸 Bloomy - Behavioral Intelligence Apps</h1>
  <p><strong>A Gamified Trilingual Mental Wellness, Behavioral Habit-Quest & Family Care Companion</strong></p>
  <p><em>Blending behavioral science, living botanical micro-interactions, guided grounding tools, and seamless trilingual accessibility in React, Vite & Tailwind CSS.</em></p>

  <p>
    <img src="https://img.shields.io/badge/React-18+-2E6F5E?style=for-the-badge&logo=react&logoColor=FAF9F6" alt="React" />
    <img src="https://img.shields.io/badge/Vite-Frontend_Tooling-D97742?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-Utility_Styling-182622?style=for-the-badge&logo=tailwindcss&logoColor=FAF9F6" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/i18n-Trilingual_+_IME-2E6F5E?style=for-the-badge&logo=googletranslate&logoColor=white" alt="Trilingual i18n" />
    <img src="https://img.shields.io/badge/Platform-Mobile_&_Desktop_SPA-D97742?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel SPA" />
  </p>

  <p>
    <a href="#-vision--design-philosophy">Vision</a> •
    <a href="#-system-architecture">Architecture</a> •
    <a href="#-core-screens-explorer">6 Core Screens</a> •
    <a href="#-interactive-modal-suite">11 Interactive Modals</a> •
    <a href="#-botanical--tactile-ui-system">UI Kit</a> •
    <a href="#-trilingual-i18n--ime-engine">i18n & IME</a> •
    <a href="#-quickstart--deployment">Setup</a>
  </p>

</div>

---

## 🪴 Vision & Design Philosophy

Digital wellness platforms often fail in two predictable ways: they feel overly clinical and sterile, or they exclude multilingual households through rigid, single-language interfaces. **Bloomy Trilingual** bridges behavioral psychology, human-centered UI design, and accessible care navigation through four core principles:

1. **Living Botanical Feedback Loops:** Instead of intimidating streak counters or guilt-driven notifications, user progress nurtures an interactive visual ecosystem (`BloomyMascot`, `PottedPlant`, `MoodFace`, and `PetalConfetti`). Every completed wellness quest visibly grows your companion.
2. **Low-Friction Emotional Regulation:** High-stress moments require immediate, zero-clutter tools. Dedicated modals (`BreathingModal` and `SosModal`) sit one tap away from the main shell for paced breathing and immediate grounding.
3. **True Trilingual & Multi-Script Support:** Built from the ground up with full UI localization (`translations.js`), rich educational content dictionaries (`contentData.js`), and Input Method Editor composition helpers (`ime.js`) so users can journal and reflect naturally across languages.
4. **Continuum from Self-Care to Professional & Family Support:** Connects daily self-guided habits (`HomeScreen`, `JournalScreen`) directly to structured family learning (`FamilyScreen`) and end-to-end therapist discovery, booking, waiting room, and live chat workflows (`TherapistsScreen`, `BookingScreen`).

---

## 🧭 System Architecture

`App.jsx` acts as the central state orchestrator—managing active screen routing, language selection, persistent client storage (`storage.js`), audio feedback cues (`audio.js`), and an 11-modal overlay layer across both mobile (`StatusBar` + `BottomNav`) and desktop (`DesktopHeader`) viewports.

```mermaid
flowchart TD
    subgraph Core["🧠 App.jsx State & Persistence Layer"]
        STATE["Active Screen, User Quests & Mood State"]
        I18N["🌐 i18n Engine<br/>(translations.js + contentData.js + ime.js)"]
        UTILS["⚙️ Utilities<br/>(storage.js + audio.js)"]
        DATA["📦 Seed Dataset<br/>(bloomyData.js)"]
    end

    subgraph Shell["📱 Responsive Navigation Shell"]
        MOB["Mobile Shell<br/>(StatusBar + BottomNav)"]
        DESK["Desktop Shell<br/>(DesktopHeader + LanguageSwitcher)"]
    end

    subgraph Screens["🖥️ 6 Core Application Screens"]
        S1["🌼 OnboardingScreen"]
        S2["🏡 HomeScreen"]
        S3["📓 JournalScreen"]
        S4["🩺 TherapistsScreen"]
        S5["📅 BookingScreen"]
        S6["👨‍👩‍👧 FamilyScreen"]
    end

    subgraph Modals["🪟 11 Interactive Overlay Modals"]
        M1["Habits & Growth<br/>AddQuest • EcoHabits • Profile"]
        M2["Calm & Crisis<br/>Breathing • SOS"]
        M3["Care Journey<br/>TherapistDetail • TicketConfirmed • WaitingRoom • LiveChat"]
        M4["Insights & Learning<br/>WeeklyReportPreview • CurriculumModule"]
    end

    DATA --> STATE
    UTILS <--> STATE
    I18N --> Shell
    I18N --> Screens
    I18N --> Modals
    STATE --> Shell
    Shell --> Screens
    Screens <--> Modals

    style Core fill:#FAF9F6,stroke:#182622,color:#182622
    style Shell fill:#FAF9F6,stroke:#2E6F5E,color:#182622
    style Screens fill:#2E6F5E,stroke:#182622,color:#FAF9F6
    style Modals fill:#D97742,stroke:#182622,color:#FAF9F6

sequenceDiagram
    actor User
    participant Home as 🏡 HomeScreen
    participant Therapists as 🩺 TherapistsScreen
    participant Booking as 📅 BookingScreen
    participant Modals as 🪟 Care Modals
    participant Storage as 💾 storage.js

    User->>Home: Logs mood & completes daily quest
    Home->>Modals: Triggers PetalConfetti + audio.js chime
    Home->>Storage: Persists quest & plant growth state
    User->>Therapists: Navigates via BottomNav / DesktopHeader
    Therapists->>Modals: Opens TherapistDetailModal
    User->>Booking: Selects specialist & appointment slot
    Booking->>Modals: Displays TicketConfirmedModal
    User->>Modals: Enters WaitingRoomModal -> LiveChatModal
    Modals->>Storage: Saves session history & notes

bloomytrilingual/
├── index.html                        # HTML entry point & viewport metadata
├── package.json                      # Project scripts & React/Vite/Tailwind dependencies
├── package-lock.json                 # Deterministic dependency lockfile
├── vite.config.js                    # Vite build & dev server configuration
├── tailwind.config.js                # Custom color palette, typography & animation tokens
├── postcss.config.js                 # PostCSS pipeline for Tailwind CSS
├── vercel.json                       # SPA rewrite rules for clean client-side routing on Vercel
└── src/
    ├── main.jsx                      # React root mount
    ├── index.css                     # Global styles, custom scrollbars & utility layers
    ├── App.jsx                       # Root state machine, router & modal orchestrator
    ├── data/
    │   └── bloomyData.js             # Seed quests, therapist directory, eco-habits & defaults
    ├── i18n/
    │   ├── translations.js           # Trilingual UI string dictionary
    │   └── contentData.js            # Localized wellness curriculum & reflection prompts
    ├── screens/
    │   ├── OnboardingScreen.jsx      # Welcome & language setup flow
    │   ├── HomeScreen.jsx            # Daily quests, mood check-in & PottedPlant hub
    │   ├── JournalScreen.jsx         # Multi-language reflective journaling
    │   ├── TherapistsScreen.jsx      # Specialist directory & filtering
    │   ├── BookingScreen.jsx         # Consultation scheduling & session launchpad
    │   └── FamilyScreen.jsx          # Family wellness hub & curriculum browser
    ├── components/
    │   ├── feedback/
    │   │   ├── BloomSwitch.jsx       # Tactile toggle control
    │   │   ├── ModalSheet.jsx        # Responsive modal/bottom-sheet container
    │   │   ├── PetalConfetti.jsx     # Celebration particle animation
    │   │   ├── Toast.jsx             # Action confirmation notifications
    │   │   └── UsageProgress.jsx     # Visual habit progress bar
    │   ├── icons/
    │   │   ├── BloomyMascot.jsx      # Brand mascot SVG component
    │   │   ├── MoodFace.jsx          # Expressive mood state icons
    │   │   ├── PottedPlant.jsx       # Growth-stage botanical SVG
    │   │   └── TherapistAvatar.jsx   # Specialist avatar illustrations
    │   ├── layout/
    │   │   ├── BottomNav.jsx         # Mobile bottom tab navigation
    │   │   ├── DesktopHeader.jsx     # Wide-viewport top navigation bar
    │   │   ├── LanguageSwitcher.jsx  # Instant trilingual switcher
    │   │   └── StatusBar.jsx         # Mobile status/context header
    │   └── modals/
    │       ├── AddQuestModal.jsx
    │       ├── BreathingModal.jsx
    │       ├── CurriculumModuleModal.jsx
    │       ├── EcoHabitsModal.jsx
    │       ├── LiveChatModal.jsx
    │       ├── ProfileModal.jsx
    │       ├── SosModal.jsx
    │       ├── TherapistDetailModal.jsx
    │       ├── TicketConfirmedModal.jsx
    │       ├── WaitingRoomModal.jsx
    │       └── WeeklyReportPreviewModal.jsx
    └── utils/
        ├── audio.js                  # Lightweight Web Audio / sound feedback helpers
        ├── ime.js                    # IME composition event utilities
        └── storage.js                # LocalStorage serialization & safe fallbacks
