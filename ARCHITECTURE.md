# Soma Medical Copilot - Architecture Documentation

## Overview

Soma is built as a modern web application using Next.js 14 with the App Router, React 18, and TypeScript. The architecture follows a privacy-first, component-based approach with a focus on clinical decision support.

## Technology Stack

### Core Framework
- **Next.js 14.2**: React framework with App Router for server-side rendering and static generation
- **React 18.3**: UI library with concurrent features
- **TypeScript 5.3**: Type-safe development

### Styling & UI
- **Tailwind CSS 3.4**: Utility-first CSS framework
- **Framer Motion 11.0**: Animation library for smooth, purposeful motion
- **Lucide React**: Icon library for consistent iconography

### Data Visualization
- **Recharts 2.12**: Chart library for health trend visualization

## Project Structure

```
/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Landing page (client component)
│   ├── globals.css        # Global styles and Tailwind
│   └── dashboard/         # Dashboard routes
│       └── page.tsx       # Main dashboard page
├── components/            # Reusable React components
│   ├── SymptomIntakeForm.tsx
│   └── ClinicalBriefViewer.tsx
├── types/                 # TypeScript type definitions
│   └── health.ts         # Longitudinal Health Graph types
├── public/               # Static assets
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── tailwind.config.ts    # Tailwind design system
└── next.config.js        # Next.js configuration
```

## Design System

### Typography
- **Font Family**: Inter (single font for simplicity)
- **Sizes**: Responsive scale from 0.875rem (14px) to 3rem (48px)
- **Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)

### Color Palette
- **Primary**: Blue tones (trust, medical context)
  - Range: 50-900 with 600 as base
- **Secondary**: Neutral grays
  - Range: 50-900 for text hierarchy
- **Accent**: Red for alerts/urgent items
- **Success**: Green for positive indicators

### Spacing Scale
Base unit: 4px
- 0.5rem (8px)
- 1rem (16px)
- 1.5rem (24px)
- 2rem (32px)
- 3rem (48px)
- 4rem (64px)

### Responsive Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## Component Architecture

### Landing Page (`app/page.tsx`)
- Client component with animations
- Sections:
  - Hero with gradient background
  - Features grid
  - How It Works timeline
  - Call-to-action
  - Footer

### Dashboard (`app/dashboard/page.tsx`)
- Client component
- Key metrics cards
- Recent activity feed
- Health trends visualization
- Quick actions sidebar
- Alert panel

### SymptomIntakeForm
- Multi-step wizard (4 steps)
- Confidence tracking based on data completeness
- Touch-friendly form inputs
- Validation and error states

### ClinicalBriefViewer
- Comprehensive clinical report display
- Differential diagnosis cards
- Negative findings section
- Data gaps identification
- Suggested next decisions

## Data Models

### Longitudinal Health Graph (LHG)

The core data structure represents health information as a graph:

**Node Types:**
- `Patient`: Root patient information
- `PhysiologicalSignal`: Vital signs, HRV, SpO2, etc.
- `ClinicalEntity`: Diagnoses, medications, labs, procedures
- `Symptom`: Patient-reported symptoms
- `EnvironmentalFactor`: External factors (AQI, pollen, etc.)

**Edge Types:**
- `TEMPORAL_BEFORE/AFTER`: Time relationships
- `POTENTIALLY_CAUSED_BY`: Causal hypotheses
- `CLINICALLY_ASSOCIATED`: Clinical relationships
- `STATISTICAL_DEVIATION`: Baseline comparisons

### Clinical Brief
Structured output containing:
- Summary
- Differential diagnosis (ranked)
- Negative findings
- Data gaps
- Suggested next decisions
- Confidence scores

## Responsive Design Approach

### Mobile-First
- All components designed for mobile first
- Touch-friendly targets (minimum 44x44px)
- Flexible grid layouts
- Responsive typography

### Touch Interactions
- Large touch targets
- Swipe gestures support (ready for implementation)
- Safe area insets for notched devices

### Cross-Device Consistency
- Same functionality across devices
- Native-feeling interactions
- Optimized loading for slower connections

## Animation Strategy

### Principles
- Subtle and purposeful
- Guide attention, don't distract
- Respect reduced motion preferences
- Performance-optimized (GPU-accelerated)

### Usage
- Page transitions: fade and slide
- Card reveals: staggered animations
- Loading states: pulse effects
- Interactions: hover and active states

## Performance Optimizations

### Code Splitting
- Route-based splitting (automatic with Next.js)
- Component lazy loading (when needed)

### Image Optimization
- Next.js Image component (when images added)
- WebP format support

### Font Loading
- Optimized with `next/font`
- Font display: swap
- Preload critical fonts

## Accessibility

### WCAG Compliance
- High contrast ratios (AA compliant)
- Keyboard navigation support
- Screen reader friendly
- Semantic HTML

### ARIA Labels
- Interactive elements labeled
- Form inputs properly associated
- Navigation landmarks

## Build Process

### Development
```bash
npm run dev        # Start development server
npm run type-check # Verify TypeScript
npm run lint       # Run ESLint
```

### Production
```bash
npm run build      # Create production build
npm start          # Start production server
```

### Build Output
- Static pages pre-rendered where possible
- Client components hydrated on client
- Optimized JavaScript bundles
- CSS extracted and minified

## Future Enhancements

### Planned Features
1. Wearable device integration
2. FHIR/NHS Spine integration
3. Real-time health graph updates
4. Advanced charting with Recharts
5. PDF export for clinical briefs
6. Authentication and user management
7. Backend API integration
8. Federated learning support

### Technical Debt
- Add error boundaries
- Implement loading states
- Add unit tests
- Set up E2E testing
- Performance monitoring
- Analytics integration

## Security Considerations

### Privacy-First Architecture
- Edge processing for sensitive data
- Minimal cloud PII
- Consent granularity
- Encrypted data transmission (when implemented)

### Data Handling
- Client-side data validation
- Secure API endpoints (when implemented)
- GDPR/CCPA compliance ready
- HIPAA considerations documented

## Deployment

### Recommended Platforms
- Vercel (optimized for Next.js)
- AWS Amplify
- Netlify
- Self-hosted with Docker

### Environment Variables
- API endpoints
- Feature flags
- Analytics keys
- OAuth credentials (when implemented)

## Maintenance

### Code Quality
- TypeScript strict mode
- ESLint with Next.js config
- Prettier (recommended)
- Pre-commit hooks (recommended)

### Monitoring
- Error tracking (Sentry recommended)
- Performance monitoring
- User analytics
- Health checks
