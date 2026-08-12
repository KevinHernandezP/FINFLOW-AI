# 💰 AI Expense Optimizer

> **Track smarter. Spend better. Save more.**

AI Expense Optimizer is a modern mobile personal-finance application built with **React Native and Expo** that helps users track their expenses, automatically categorize transactions with AI, visualize their spending habits, and discover personalized opportunities to save money.

The goal is not just to record expenses.

The goal is to **turn raw spending data into actionable financial insights.**

---

## ✨ What is AI Expense Optimizer?

Managing personal finances often starts with manually recording expenses, but simply knowing *where your money went* isn't always enough.

AI Expense Optimizer combines:

* 📱 A modern mobile-first experience
* 💾 Local-first expense storage
* 🤖 AI-powered expense categorization
* 📊 Spending analytics and visualizations
* 💡 Personalized saving opportunities
* 📅 Automated weekly financial insights
* ⚡ Smart caching to reduce unnecessary AI requests

### Example

A user enters:

```text
Uber 185 MXN
```

The application can automatically understand:

```text
Merchant: Uber
Amount: 185 MXN
Category: Transportation
```

Another transaction:

```text
Starbucks 120 MXN
```

becomes:

```text
Merchant: Starbucks
Amount: 120 MXN
Category: Food
```

The application can then analyze the user's spending patterns and generate insights such as:

> **You spent 23% more on food this week. Reducing two purchases per week could save approximately $960 MXN per month.**

---

# 🎯 Project Goals

This project is designed to demonstrate how to build a **production-style mobile application** while combining modern frontend architecture, local persistence, analytics, and AI.

The main goals are:

* Build a polished React Native mobile UI.
* Create a scalable frontend architecture.
* Persist financial data locally.
* Implement efficient state management.
* Use AI for structured expense classification.
* Generate meaningful financial insights.
* Visualize spending trends.
* Minimize unnecessary API and AI requests.
* Maintain a clean separation between UI, business logic, data, and external services.

---

# 🧠 Core Features

## 💳 Expense Tracking

Users can create and manage expenses containing information such as:

```text
Merchant
Amount
Currency
Category
Date
Description
```

Example:

```text
Uber
$185 MXN
Transportation
August 12, 2026
Ride to work
```

---

## 🤖 AI Expense Categorization

Instead of forcing users to manually select a category, the application can use AI to classify transactions.

```text
"Uber 185"
       ↓
    AI Model
       ↓
Transportation
```

Supported categories include:

* 🍔 Food
* 🚗 Transportation
* 🛍️ Shopping
* 🎮 Entertainment
* ❤️ Health
* 🏠 Housing
* 🔁 Subscriptions
* 📦 Other

The AI is constrained to a predefined category system so that similar transactions remain consistent.

---

# 📊 Spending Analytics

The application provides visual representations of spending patterns.

Users can analyze:

* Total monthly spending
* Spending by category
* Weekly trends
* Monthly comparisons
* Largest expense categories
* Changes compared to previous periods

Example:

```text
Monthly Spending

Food          ████████████████  $1,420
Transport     ██████████         $850
Shopping      ████████           $720
Entertainment ████               $395
```

---

# 💡 AI Financial Insights

The application goes beyond categorizing expenses.

It analyzes spending patterns to identify potential opportunities for saving money.

Example:

```text
💡 Smart Insight

You spent 23% more on food this week.

Reducing two purchases per week could
save approximately $960 MXN per month.
```

The objective is to make financial data **actionable**, rather than simply displaying statistics.

---

# 📅 Weekly Financial Summary

One of the most important architectural features is the weekly financial summary.

Instead of requesting an AI-generated analysis every time the application opens:

```text
❌ Every app launch
       ↓
    OpenAI API
       ↓
    Generate insight
```

the application will generate and cache a weekly summary:

```text
Expenses
    ↓
Weekly aggregation
    ↓
Check cached insight
    ↓
 ┌───────────────┐
 │ Already exists│
 └───────┬───────┘
         │
       YES
         ↓
    Use cached data
```

If a summary doesn't exist or is outdated:

```text
Expenses
    ↓
Aggregation
    ↓
Backend
    ↓
OpenAI
    ↓
Weekly Insight
    ↓
Cache locally
```

This approach helps reduce:

* API requests
* AI costs
* Response latency
* Unnecessary computation

It also demonstrates an important real-world engineering principle:

> **Don't call an expensive service when the answer can be reused.**

---

# 🏗️ Architecture

The application follows a **feature-oriented and layered architecture**.

The main principle is to keep responsibilities separated.

```text
┌───────────────────────────────────────────────┐
│                    UI Layer                   │
│                                               │
│ React Native + Expo + Expo Router             │
└──────────────────────┬────────────────────────┘
                       │
                       ▼
┌───────────────────────────────────────────────┐
│               State / Data Layer              │
│                                               │
│ Zustand + TanStack Query                      │
└──────────────────────┬────────────────────────┘
                       │
                       ▼
┌───────────────────────────────────────────────┐
│                 Domain Layer                  │
│                                               │
│ Expense logic / Analytics / Insights           │
└──────────────────────┬────────────────────────┘
                       │
                       ▼
┌───────────────────────────────────────────────┐
│                 Persistence                   │
│                                               │
│ Expo SQLite                                   │
└──────────────────────┬────────────────────────┘
                       │
                       ▼
┌───────────────────────────────────────────────┐
│                External Services              │
│                                               │
│ Backend API → OpenAI API                      │
└───────────────────────────────────────────────┘
```

---

# 📁 Project Structure

The project is organized to keep navigation, UI components, business logic, persistence, and external services independent.

```text
ai-expense-optimizer/
│
├── app/
│   ├── _layout.tsx
│   │
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── expenses.tsx
│   │   ├── analytics.tsx
│   │   └── settings.tsx
│   │
│   ├── expense/
│   │   ├── new.tsx
│   │   └── [id].tsx
│   │
│   └── insights/
│       └── weekly.tsx
│
├── src/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── dashboard/
│   │   ├── expenses/
│   │   ├── analytics/
│   │   └── insights/
│   │
│   ├── features/
│   │   ├── expenses/
│   │   ├── analytics/
│   │   └── insights/
│   │
│   ├── db/
│   │   ├── database.ts
│   │   ├── migrations.ts
│   │   └── repositories/
│   │
│   ├── services/
│   │   ├── ai/
│   │   └── api/
│   │
│   ├── stores/
│   │   ├── expenseStore.ts
│   │   └── settingsStore.ts
│   │
│   ├── queries/
│   │   ├── expenses.ts
│   │   ├── analytics.ts
│   │   └── insights.ts
│   │
│   ├── types/
│   │
│   ├── constants/
│   │
│   └── utils/
│
├── backend/
│   └── src/
│       ├── routes/
│       ├── services/
│       └── server.ts
│
├── assets/
│
├── package.json
├── tsconfig.json
└── README.md
```

---

# 🧩 Architecture Responsibilities

## `app/`

Responsible primarily for **routing and screens**.

Expo Router uses the file system to define application routes.

The goal is to avoid placing complex business logic directly inside route files.

---

## `components/`

Contains reusable presentation components.

Examples:

```text
ExpenseItem
SpendingCard
CategoryBadge
InsightCard
ChartCard
Button
Input
```

Components should focus on rendering UI and handling presentation-level interactions.

---

## `features/`

Contains functionality organized around business domains.

For example:

```text
features/
└── expenses/
    ├── components/
    ├── hooks/
    └── logic/
```

This makes it easier to scale the application as new features are introduced.

---

## `db/`

Responsible for local persistence.

SQLite will store:

* Expenses
* Categories
* Weekly insights
* Potentially user preferences

The UI should not directly manipulate SQLite.

Instead:

```text
UI
 ↓
Query / Hook
 ↓
Repository
 ↓
SQLite
```

This abstraction makes the persistence layer easier to replace or test.

---

## `stores/`

Zustand will handle lightweight global application state.

Examples:

```text
Selected filters
UI preferences
Currency preference
Date range
Temporary application state
```

Zustand should **not** become a replacement for the database.

---

## `queries/`

TanStack Query will handle asynchronous data access and caching.

Examples:

```text
useExpenses()
useMonthlyAnalytics()
useWeeklyInsight()
```

This keeps data fetching logic away from UI components.

---

# 🔄 Data Flow

For a normal expense:

```text
User
 ↓
Add Expense Screen
 ↓
Expense Service
 ↓
Expense Repository
 ↓
SQLite
 ↓
TanStack Query
 ↓
Dashboard
```

For AI categorization:

```text
User Input
 ↓
"Uber 185 MXN"
 ↓
Frontend
 ↓ HTTPS
Backend
 ↓
OpenAI
 ↓
Structured Response
 ↓
Transportation
 ↓
Frontend
 ↓
SQLite
```

---

# 🔐 Security

The OpenAI API key will **never be stored inside the React Native application**.

The architecture will use:

```text
Mobile App
    │
    │ HTTPS
    ▼
Backend API
    │
    │ Secret API Key
    ▼
OpenAI
```

This prevents exposing the OpenAI credentials inside the mobile bundle.

---

# ⚡ Performance Strategy

Performance is part of the architecture, not an afterthought.

The application will use:

### Local-first data

Expense data will primarily live locally using SQLite.

This allows the application to remain useful without requiring a network request for every interaction.

### Query caching

TanStack Query will cache frequently accessed data.

### AI result caching

AI-generated weekly insights will be persisted and reused instead of being regenerated every time.

### Optimized database queries

Instead of loading every expense and calculating everything in JavaScript, aggregation queries can be performed directly in SQLite when appropriate.

For example:

```sql
SELECT
  category,
  SUM(amount) AS total
FROM expenses
GROUP BY category;
```

This becomes especially important as the number of stored expenses grows.

---

# 🎨 UI / UX

The application follows a modern fintech-inspired design language.

### Design principles

* Clean interfaces
* Strong visual hierarchy
* Generous spacing
* Rounded cards
* Accessible contrast
* Meaningful colors
* Lightweight animations
* Clear financial information
* Minimal friction when adding expenses

The main navigation will include:

```text
🏠 Home
💳 Expenses
📊 Analytics
⚙️ Settings
```

---

# 🛠️ Technology Stack

## Frontend

| Technology      | Purpose              |
| --------------- | -------------------- |
| React Native    | Mobile UI            |
| Expo            | Development platform |
| TypeScript      | Static typing        |
| Expo Router     | Navigation           |
| Zustand         | Global state         |
| TanStack Query  | Server/data state    |
| Expo SQLite     | Local persistence    |
| Reanimated      | Animations           |
| Gesture Handler | Touch interactions   |
| Victory Native  | Data visualization   |

## Backend

| Technology | Purpose                        |
| ---------- | ------------------------------ |
| Node.js    | Runtime                        |
| TypeScript | Backend language               |
| OpenAI API | AI classification and insights |

---

# 🗺️ Development Roadmap

## Phase 1 — UI Foundation

* [x] Create Expo project
* [x] Configure TypeScript
* [x] Configure Expo Router
* [x] Define visual theme
* [ ] Build bottom navigation
* [ ] Build dashboard
* [ ] Build expense list
* [ ] Build expense details
* [ ] Build add expense screen
* [ ] Build analytics screen
* [ ] Build weekly insights screen
* [ ] Add animations

---

## Phase 2 — Local Data

* [ ] Configure Expo SQLite
* [ ] Create database schema
* [ ] Create migrations
* [ ] Create expense repository
* [ ] Replace mock data
* [ ] Add CRUD operations
* [ ] Add database indexes
* [ ] Optimize aggregation queries

---

## Phase 3 — State & Data Management

* [ ] Configure Zustand
* [ ] Configure TanStack Query
* [ ] Create expense queries
* [ ] Create analytics queries
* [ ] Implement caching
* [ ] Implement optimistic UI where appropriate

---

## Phase 4 — AI

* [ ] Create backend
* [ ] Secure OpenAI API key
* [ ] Create expense classification endpoint
* [ ] Define structured AI responses
* [ ] Integrate AI classification
* [ ] Add fallback behavior
* [ ] Add AI confidence handling

---

## Phase 5 — Financial Intelligence

* [ ] Weekly spending aggregation
* [ ] Month-over-month comparison
* [ ] AI-generated weekly summaries
* [ ] Saving opportunity detection
* [ ] Insight caching
* [ ] Cost-aware AI request strategy

---

## Phase 6 — Polish

* [ ] Loading states
* [ ] Empty states
* [ ] Error states
* [ ] Animations
* [ ] Gesture interactions
* [ ] Accessibility improvements
* [ ] Performance optimization
* [ ] Testing
* [ ] Production build

---

# 🚀 Running the Project

Install dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npx expo start
```

Then open the application using:

```text
Expo Go
Android Emulator
iOS Simulator
Web
```

---

# 🧪 Development Philosophy

This project intentionally follows an incremental development strategy.

Instead of implementing everything at once:

```text
UI
 ↓
Mock Data
 ↓
Local Database
 ↓
State Management
 ↓
API
 ↓
AI
 ↓
Optimization
```

Each layer is introduced only after the previous layer is stable.

This makes the project easier to:

* Debug
* Test
* Understand
* Scale
* Refactor

---

# 💭 Why This Project?

AI Expense Optimizer is designed to demonstrate more than just the ability to build screens.

It demonstrates how to combine:

```text
Mobile Development
        +
Modern UI/UX
        +
Local Persistence
        +
State Management
        +
Data Visualization
        +
AI Integration
        +
Performance Optimization
```

The interesting part is not simply:

> "We use AI to categorize expenses."

The interesting part is designing a system where AI is used **only when it provides value**, while the rest of the application remains fast, local, predictable, and cost-efficient.

---

# 🌟 Final Vision

The long-term vision is to make AI Expense Optimizer feel like a **personal financial assistant** rather than a traditional expense tracker.

Instead of only saying:

```text
You spent $4,285 this month.
```

the application should eventually be able to say:

```text
You spent $4,285 this month.

That's 8.4% less than last month.

Your biggest increase was Food (+23%).

You made 9 restaurant purchases this week.

Reducing that to 7 could save approximately
$960 MXN per month.

Your current spending trend suggests you'll
finish the month around $5,100 MXN.
```

The application should transform financial data into **clear, useful decisions**.

---

## 📌 Project Status

🚧 **In active development**

Currently focusing on the **frontend UI and user experience** using mock data.

The backend, SQLite persistence, state management, and AI integration will be introduced incrementally as the frontend architecture stabilizes.

---

## Built With ❤️

**React Native · Expo · TypeScript · AI · SQLite · TanStack Query · Zustand**

> **Track smarter. Spend better. Save more.**
