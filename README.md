# ⚡ Enterprise Vue 3 + Pinia + Axios + JSON-Server Application

A modern, high-performance dashboard application built with **Vue 3 (Composition API)**, **Vite**, **Pinia** for global state management, and **Axios** for interfacing with a mock API server running on **JSON-Server**. It features interactive navigation, client-side form management, direct REST API CRUD operation tracking (with live search and delete history logs), and reactive global state demonstration.

---

## 🏗️ System Architecture & Workflow

The application is structured as a decoupled SPA (Single Page Application) interacting with an automated JSON Database mock server.

```mermaid
graph TD
    User([User Interaction]) --> App[App.vue]
    App --> Router[vue-router]
    
    subgraph Views
        Router --> HomeView[HomeView.vue]
        Router --> FormView[formView.vue]
        Router --> StateView[stateView.vue]
        Router --> ApiView[nameApiView.vue]
    end

    subgraph Core Logic & Components
        FormView --> FormComp[formComponent.vue]
        StateView --> PiniaStore[(Pinia Store: counter.js)]
        ApiView --> AxiosService[axiosApi.js Service]
    end

    subgraph Data Layer
        AxiosService <--> JSONServer[(JSON-Server: http://localhost:8080)]
        JSONServer <--> DBFile[(db.json)]
    end

    style App fill:#41B883,stroke:#35495E,stroke-width:2px,color:#fff
    style PiniaStore fill:#FFE082,stroke:#FFB300,stroke-width:2px,color:#000
    style JSONServer fill:#2B2B2B,stroke:#000,stroke-width:2px,color:#fff
```

---

## 🛠️ Tech Stack & Key Technologies

| Technology | Purpose | Configuration File |
| :--- | :--- | :--- |
| **Vue 3** | Frontend framework using Vue 3 Composition API & SFCS | [main.js](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/src/main.js) |
| **Vite** | Next-generation frontend tooling and bundler | [vite.config.js](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/vite.config.js) |
| **Vue Router** | Client-side routing management & navigation guards | [router/index.js](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/src/router/index.js) |
| **Pinia** | Intuitive, type-safe global state store | [stores/counter.js](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/src/stores/counter.js) |
| **Axios** | Promise-based HTTP client for API communication | [services/axiosApi.js](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/src/services/axiosApi.js) |
| **JSON-Server** | Database mock API hosting a local JSON file server | [db.json](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/db.json) |
| **ESLint & Oxlint** | Code linting suite for high-speed syntax checking | [eslint.config.js](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/eslint.config.js) |

---

## 📂 Project Structure Directory Map

```text
vue-project2/
├── .vscode/                 # Code Editor Workspace Settings
├── public/                  # Static assets (favicons, etc.)
├── src/
│   ├── assets/              # Base stylesheets & logo media assets
│   │   ├── main.css         # Global default reset and base layout styling
│   │   └── logo.svg
│   ├── components/          # Reusable UI component modules
│   │   ├── backBtn.vue      # Modularized back button emitter
│   │   ├── formComponent.vue# Client-side user database list viewer & editor
│   │   ├── toApiBtn.vue     # View transition navigation action controls
│   │   ├── toFormBtn.vue
│   │   └── toStateBtn.vue
│   ├── router/
│   │   └── index.js         # Navigation routes configuration and mapping
│   ├── services/
│   │   └── axiosApi.js      # Central Axios REST API HTTP Service wrapper
│   ├── stores/
│   │   └── counter.js       # Pinia state store with actions, getters, and computed sums
│   ├── views/               # Page components rendered via Vue Router
│   │   ├── AboutView.vue    # Lazy-loaded about information route
│   │   ├── formView.vue     # Client-side stateful record database form
│   │   ├── HomeView.vue     # Dynamic dashboard route chooser view
│   │   ├── nameApiView.vue  # Full Axios CRUD page with state logs
│   │   └── stateView.vue    # Counter manager showcasing Pinia reactive values
│   ├── App.vue              # Global application template root
│   └── main.js              # Application bootstrapper initializing Pinia & Router
├── db.json                  # JSON-Server Mock DB containing mock objects
├── package.json             # Build configurations & module dependencies
└── vite.config.js           # Vite development and build settings configurations
```

---

## ⚡ Main Application Flows

### 1. Home Dashboard Control Center
- **Path**: `/`
- **File**: [HomeView.vue](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/src/views/HomeView.vue)
- **Flow**: Acts as the central launchpad, routing users dynamically to three distinct core modules of the application using localized route transition buttons (`toFormBtn`, `toApiBtn`, and `toStateBtn`).

---

### 2. Client-Side User Form View
- **Path**: `/form`
- **File**: [formView.vue](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/src/views/formView.vue)
- **Flow**:
  - Inputs user metadata details (Firstname, Middlename, Lastname, Phone Number, Email Address) into a structured submission schema.
  - Implements client-side phone number validation requiring an exact 10-digit format (`[0-9]{10}`).
  - Manages list modification interactions, including addition, inline updating via `splice()` mutations, single-item deletion, and a total canvas flush operation via the **Clear All** trigger.
  - Offloads the tabular record listing directly to the reusable custom component [formComponent.vue](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/src/components/formComponent.vue).

---

### 3. Backend Axios API View (CRUD with History Watchers)
- **Path**: `/api`
- **File**: [nameApiView.vue](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/src/views/nameApiView.vue)
- **Flow**:
  - Automatically loads names database list from Mock Backend Server [db.json](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/db.json) during Vue's `onMounted` lifecycle hook.
  - Employs a custom HTTP service client wrapper [axiosApi.js](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/src/services/axiosApi.js) to trigger REST commands:
    * **`getNames()`**: Fetches all names currently in the collection.
    * **`getName(id)`**: Fetches a single user matching the unique identifier.
    * **`addName(person)`**: Creates a new record in the persistent JSON store.
    * **`updateName(id, person)`**: Modifies properties of a matching record using `PUT`.
    * **`deleteName(id)`**: Safely removes a record from the database structure.
  - **Audit Logging**: Leverages Vue 3 reactive `watch` monitors to automatically populate history arrays (`history` and `delhistory`) tracking:
    * Exact lookup times/dates when a user is searched.
    * Exact deletion timestamps showing when records were removed.

---

### 4. Global State & Computational Sum View
- **Path**: `/state`
- **File**: [stateView.vue](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/src/views/stateView.vue)
- **Flow**:
  - Connects to Pinia store [counter.js](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/src/stores/counter.js).
  - Displays reactive tracking of:
    * `count`: Managed increment, decrement, and reset actions.
    * `doubleCount`: Getter computing the value multiplied by 2.
    * `naturalSum`: Getter calculation using math sequence formula:
      $$\text{Sum} = \frac{n \times (n + 1)}{2}$$
      providing optimized complexity compared to linear loops.
  - Utilizes active console logging watch triggers logging the exact state value `before` and `after` updates occur.

---

## 🛠️ Step-by-Step Local Setup Guide

Follow these instructions to start both the development bundler and backend API server locally.

### Prerequisites

Ensure you have **Node.js (version 22.18.0 or >=24.12.0)** installed.

### 1. Install Dependencies
Clone the repository and install npm packages. Since `axios` is required by the API service, make sure it is installed:
```bash
# Install core and developer packages
npm install

# Verify or add Axios library if it is not present in package.json
npm install axios
```

### 2. Start the Backend API Server
This application relies on a local database mock. Launch `json-server` pointing to [db.json](file:///c:/Users/shyam/OneDrive/Desktop/my%20projects/NGP%20INTERNSHIP/vue-project2/db.json) on port **8080** as defined in `axiosApi.js`:
```bash
# Run json-server
npx json-server --watch db.json --port 8080
```
> [!NOTE]
> Keep this console running. The REST endpoint will be listening at `http://localhost:8080/names`.

### 3. Launch Development Server
In a separate terminal tab, run Vite:
```bash
npm run dev
```
Open the local host URL shown in your terminal (usually `http://localhost:5173`) in your browser to view the application.

---

## 💻 Available Project Command Scripts

Run these tasks using npm wrappers:

* **Start Hot-Reload Server**:
  ```bash
  npm run dev
  ```
* **Build Bundle for Production**:
  ```bash
  npm run build
  ```
* **Verify Production Bundle Locally**:
  ```bash
  npm run preview
  ```
* **Format Project Source Code with Prettier**:
  ```bash
  npm run format
  ```
* **Run Lint Suites (Oxlint & ESLint)**:
  ```bash
  npm run lint
  ```
