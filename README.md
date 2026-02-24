# Harbor

A production-ready coordination and research desk built with Next.js 14 (App Router).

## Design Philosophy

Harbor is institutional, editorial, and long-term. It feels like a research arm, not a product.

### Strict Design Rules

- **Colors**: Only `#0B0B0B` (background) and `#F2F1ED` (text/borders)
- **No gradients, glowing effects, glassmorphism, or colorful accents**
- **Dark mode only** (no toggle)
- **Typography-focused** with elegant serif headlines and clean sans-serif body text
- **Minimal, structural design** inspired by financial terminals

## Features

### ✅ Live Ecosystem Pulse
- **Builder Activity Index**: Real GitHub data fetching
  - Activity scores calculated from commit frequency, contributor count, and recency
  - Momentum indicators (↑ ↓ —)
  - Last update timestamps
- **Ecosystem Metrics**: Growth velocity, collaboration density, stability index
- **API Route**: `/api/pulse` returns structured JSON

### ✅ GitHub Integration
- Fetches real repository data via GitHub REST API
- Calculates weighted activity scores
- Tracks commit frequency and contributor engagement
- Supports GitHub token authentication (see `.env.example`)

### ✅ Data Aggregation Layer
- **Scoring Engine**: `calculateStructuralScore()` analyzes:
  - Consistency (commit patterns)
  - Collaboration (contributor diversity)
  - Growth (activity acceleration)
  - Stability (contribution regularity)
- **In-memory store** (prepared for PostgreSQL expansion)
- **Scheduled job structure** (ready for cron integration)

### ✅ Dock Room (Access-Gated)
- **Wallet connection** using wagmi + viem
- **Allowlist-based access control**
- Advanced ecosystem metrics and coordination reports
- Prepared for future expansion:
  - Token balance checks
  - On-chain credential verification
  - NFT ownership gating

### ✅ Reusable Components
- `Button`: Outline and solid variants
- `Section` & `SectionTitle`: Consistent layout structure
- `Divider`: Thin horizontal separators
- `MetricCard`: Terminal-style metric display
- `ActivityTable`: Data table with monospaced numbers
- `EcosystemMap`: Interactive SVG network graph
- `BriefsList`: Editorial research list layout

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Web3**: wagmi + viem
- **Fonts**: Playfair Display (serif), Inter (sans), JetBrains Mono (mono)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Add your credentials:
- `GITHUB_TOKEN`: GitHub personal access token (for API rate limits)
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`: WalletConnect project ID (for wallet connection)

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Configure Allowlist

Edit `/lib/allowlist.ts` to add wallet addresses for Dock Room access:

```typescript
export const ALLOWLIST_ADDRESSES: string[] = [
  "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
  // Add more addresses...
];
```

## Project Structure

```
harbor/
├── app/
│   ├── api/pulse/          # API route for ecosystem data
│   ├── dock-room/          # Access-gated section
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles
├── components/
│   ├── ActivityTable.tsx   # Builder activity table
│   ├── BriefsList.tsx      # Editorial briefs list
│   ├── Button.tsx          # Reusable button
│   ├── Divider.tsx         # Thin divider
│   ├── EcosystemMap.tsx    # Interactive network graph
│   ├── MetricCard.tsx      # Terminal-style metric card
│   ├── Section.tsx         # Layout section wrapper
│   ├── WalletConnect.tsx   # Wallet connection UI
│   └── Web3Provider.tsx    # wagmi provider setup
├── lib/
│   ├── aggregator.ts       # Data aggregation & scoring engine
│   ├── allowlist.ts        # Access control
│   ├── github.ts           # GitHub API integration
│   └── mock-data.ts        # Mock projects & briefs
└── public/                 # Static assets
```

## API Routes

### GET `/api/pulse`

Returns ecosystem pulse data:

```json
{
  "builderActivity": [
    {
      "projectName": "OpenClaw",
      "activityScore": 85,
      "lastUpdate": "Feb 24, 2024",
      "momentum": "up",
      "repoUrl": "https://github.com/..."
    }
  ],
  "ecosystemMetrics": {
    "growthVelocity": 73.2,
    "collaborationDensity": 64.8,
    "stabilityIndex": 81.5
  },
  "structuralScores": [...],
  "timestamp": "2024-02-24T..."
}
```

## Customization

### Adding Projects

Edit `/lib/mock-data.ts`:

```typescript
export const MOCK_PROJECTS: ProjectData[] = [
  {
    id: "your-project",
    name: "Your Project",
    githubOwner: "owner",
    githubRepo: "repo",
  },
  // ...
];
```

### Adding Dock Briefs

Edit `/lib/mock-data.ts`:

```typescript
export const MOCK_BRIEFS: DockBrief[] = [
  {
    id: "brief-06",
    number: 6,
    title: "Your Brief Title",
    date: "2024-02-24",
    summary: "Brief summary...",
  },
  // ...
];
```

## Future Enhancements

### Database Integration
Replace in-memory store with PostgreSQL:
1. Set up Prisma or Drizzle ORM
2. Create `projects`, `scores`, `metrics` tables
3. Update `lib/aggregator.ts` to use database

### Scheduled Jobs
Set up cron jobs for data aggregation:
1. Deploy to Vercel/Railway/Fly.io
2. Add cron endpoint at `/api/cron/aggregate`
3. Configure platform-specific cron triggers
4. Call `runAggregationJob()` from endpoint

### Enhanced Access Control
Expand Dock Room gating:
1. Implement token balance checks via wagmi
2. Add on-chain credential verification
3. Support NFT ownership requirements
4. Create admin dashboard for allowlist management

## Design Constraints

**STRICT**: The following are FORBIDDEN:
- ❌ Colors other than `#0B0B0B` and `#F2F1ED`
- ❌ Gradients or glowing effects
- ❌ Glassmorphism or backdrop blur
- ❌ Colorful accent colors
- ❌ Web3 neon aesthetics
- ❌ Heavy animations or floating effects
- ❌ Startup-style landing page patterns

**REQUIRED**:
- ✅ Institutional, editorial tone
- ✅ Minimal, structural design
- ✅ Terminal-inspired UI for data
- ✅ Typography-focused layouts
- ✅ Thin borders and dividers
- ✅ Monospaced numbers for metrics
- ✅ Large whitespace and calm spacing

## Production Deployment

### Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Environment Variables (Production)

Ensure these are set in your production environment:
- `GITHUB_TOKEN`
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
- `NEXT_PUBLIC_BASE_URL` (for API routes)

## License

ISC
