# Soma - The Longitudinal Diagnostic Co-Pilot

A privacy-first, continuously learning clinical reasoning companion for patients and clinicians.

## Overview

Soma is not a symptom checker. It's a trajectory analyzer that understands disease as a deviation over time, not a state. The system asks "What has changed, compared to you, and why does that matter now?" rather than "What's wrong today?"

## Key Features

- **Longitudinal Health Graph (LHG)**: Continuously updated, user-specific graph of physiological, clinical, behavioral, environmental, and subjective data
- **Differential Diagnosis Engine**: Bias-aware DDx reasoner that ranks diagnoses with clear explanations
- **Pre-Symptomatic Drift Alerts**: Pattern-based alerts that identify deviations before symptoms appear
- **Clinical Brief Generator**: Comprehensive summaries for clinician review
- **Privacy-First Architecture**: Edge processing with minimal cloud PII

## Tech Stack

- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Design System

### Typography
- Primary font: Inter (system fallback)
- Single font family for simplicity and consistency

### Spacing Scale
- Consistent 4px base unit
- Scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, etc.

### Color Palette
- High contrast for accessibility (WCAG AA compliant)
- Primary: Blue tones for trust and medical contexts
- Secondary: Neutral grays
- Accent: Red for urgent/important items
- Success: Green for positive indicators

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Project Structure

```
/
├── app/              # Next.js app directory
│   ├── page.tsx     # Landing page
│   ├── layout.tsx   # Root layout
│   └── dashboard/   # Dashboard pages
├── components/      # Reusable components
├── lib/            # Utilities and helpers
├── types/          # TypeScript definitions
└── public/         # Static assets
```

## Development Roadmap

See [BUILD_LOG.md](./BUILD_LOG.md) for detailed build process documentation.

## License

Proprietary - All Rights Reserved
