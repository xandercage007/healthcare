# Healthcare

A modern healthcare platform built with React, designed to bring personal health information, medical records, and health analytics together in one place.

Healthcare provides a centralized interface for managing health-related data, exploring medical conditions, tracking vital indicators, and accessing consultation features.

## Features

- **Health Records** – Manage personal health information, including blood pressure, blood glucose, heart rate, oxygen levels, cholesterol, weight, and medical history.
- **Health Analytics** – Visualize health metrics through interactive charts and data-driven reports.
- **Medical Conditions** – Browse categorized information about heart, blood, lung, and pancreatic conditions.
- **User Management** – Registration, authentication, OTP verification, and profile management.
- **Consultation** – Access the consultation interface and manage conversations.
- **Multilingual Support** – Built-in support for English, German, and Persian.
- **Responsive Interface** – A component-based UI designed for different screen sizes.
- **Progressive Web App Support** – Includes service worker functionality.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI development |
| Vite 6 | Development and build tooling |
| TypeScript | Type-safe utilities and state management |
| Redux Toolkit | Global state management |
| Material UI | UI components and theming |
| Tailwind CSS | Utility-first styling |
| React Hook Form | Form management |
| Axios | HTTP communication |
| i18next | Internationalization |
| Recharts | Data visualization |
| Framer Motion | UI animations |
| Lottie | Animated illustrations |

## Project Structure

```text
src/
├── animations/       # Reusable animation configurations
├── assets/           # Images, fonts, and animations
├── components/       # Reusable UI components
│   ├── Charts/       # Health data visualizations
│   ├── Conditions/   # Medical condition components
│   ├── HealthPressure/
│   ├── Messages/
│   ├── Profile/
│   └── ...
├── hooks/            # Custom React hooks
├── layouts/          # Application layouts and route guards
├── lib/              # Shared utilities
├── pages/            # Application pages
│   ├── auth/
│   ├── conditions/
│   ├── consult/
│   ├── home/
│   ├── profile/
│   └── reports/
├── slices/           # Redux slices and API configuration
├── i18n.js           # Internationalization setup
├── routes.jsx        # Application routing
└── main.jsx          # Application entry point
```

## Getting Started

### Prerequisites

- Node.js
- pnpm

### Installation

Clone the repository:

```bash
git clone https://github.com/xandercage007/healthcare.git
```

Navigate to the project directory:

```bash
cd healthcare
```

Install dependencies:

```bash
pnpm install
```

### Environment Configuration

Configure the required environment variables before running the application. API endpoints and backend configuration should match your deployment environment.

### Development

Start the development server:

```bash
pnpm dev
```

### Production Build

Create an optimized production build:

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```

## Internationalization

The application currently includes three language resources:

- English (`en`)
- German (`de`)
- Persian (`fa`)

Translation files are maintained in:

```text
public/locales/
```

## State Management

Redux Toolkit is used to organize application state into separate slices, including:

- Authentication
- Health information
- User profile
- General application state

API-related logic is organized separately to keep data communication and application state management maintainable.

## License

No license has been specified yet.