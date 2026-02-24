# Harbor Architecture

## System Overview

Harbor is a coordination and research desk built on Next.js 14 with production-grade architecture. The system integrates real-time GitHub data, aggregates ecosystem metrics, and provides access-gated advanced analytics.

## Core Layers

### 1. Data Layer (`/lib`)

#### GitHub Integration (`github.ts`)
- Fetches repository data via GitHub REST API
- Calculates activity scores based on:
  - Commit frequency (last 7 days)
  - Contributor count
  - Recency of last commit
- Returns structured `BuilderActivity` data
- Implements caching (5-minute revalidation)

**Activity Score Formula:**
```
Score = RecencyScore (0-40) + CommitScore (0-40) + ContributorScore (0-20)

RecencyScore:
- Same day: 40
- 1 day: 35
- 2-3 days: 30
- 4-7 days: 20
- 8-14 days: 10
- 15+ days: 5

CommitScore: min(40, commitCount7d * 4)
ContributorScore: min(20, contributorCount * 2)
```

#### Aggregation Engine (`aggregator.ts`)
Multi-dimensional scoring system for ecosystem health:

**Structural Score Components:**
1. **Consistency Score** (25% weight)
   - Regular commit patterns
   - Formula: `min(100, commitCount7d * 10 + 20)`

2. **Collaboration Score** (25% weight)
   - Contributor diversity
   - Formula: `min(100, contributorCount * 8 + 10)`

3. **Growth Score** (30% weight)
   - Activity level (uses GitHub activity score)

4. **Stability Score** (20% weight)
   - Consistent presence
   - 80 if commit within 7 days, 50 if older, 20 if no data

**Overall Score:**
```
overallScore = (consistency * 0.25) + (collaboration * 0.25) + 
               (growth * 0.3) + (stability * 0.2)
```

**Ecosystem Metrics:**
- Growth Velocity: Average growth score across projects
- Collaboration Density: Average collaboration score
- Stability Index: Average stability score

**Data Store:**
- In-memory Map (current)
- Prepared for PostgreSQL migration
- Methods: `set()`, `get()`, `getAll()`

**Job Structure:**
```typescript
runAggregationJob(projects) → {
  1. Fetch GitHub data for all projects
  2. Calculate structural scores
  3. Update data store
  4. Log metrics
}
```

#### Access Control (`allowlist.ts`)
- Address-based allowlist for Dock Room
- Prepared for expansion:
  - Token balance checks
  - On-chain credentials
  - NFT ownership

### 2. API Layer (`/app/api`)

#### `/api/pulse` (GET)
**Purpose:** Fetch real-time ecosystem data

**Data Flow:**
```
Request → getBuilderActivity(repos) → GitHub API
       → aggregateProjectData(projects) → Calculate scores
       → calculateEcosystemMetrics(scores) → Average metrics
       → Format & return JSON
```

**Response Schema:**
```json
{
  "builderActivity": [
    {
      "projectName": "string",
      "activityScore": "number (0-100)",
      "lastUpdate": "string (formatted date)",
      "momentum": "up|down|stable",
      "repoUrl": "string"
    }
  ],
  "ecosystemMetrics": {
    "growthVelocity": "number",
    "collaborationDensity": "number",
    "stabilityIndex": "number"
  },
  "structuralScores": [...],
  "timestamp": "ISO 8601 string"
}
```

**Caching:** 5-minute revalidation via `next: { revalidate: 300 }`

**Error Handling:** Returns fallback data on GitHub API failure

### 3. UI Layer (`/components`)

#### Design System
**Color Palette:**
- Background: `#0B0B0B`
- Text: `#F2F1ED`
- Border: `rgba(242, 241, 237, 0.08)`

**Typography:**
- Serif: Playfair Display (headlines)
- Sans: Inter (body text)
- Mono: JetBrains Mono (metrics)

#### Component Architecture

**Layout Components:**
- `Section`: Consistent vertical spacing (py-24)
- `SectionTitle`: Uppercase, tracked, muted text
- `Divider`: Thin 1px separator

**Data Components:**
- `MetricCard`: Terminal-style metric display
  - Label (small, uppercase)
  - Value (monospace, large)
  - Optional unit
  
- `ActivityTable`: Sortable data table
  - Hover states
  - Monospaced numbers
  - Clickable project names
  - Momentum indicators (↑ ↓ —)

- `BriefsList`: Editorial list layout
  - Typography-focused
  - Thin dividers
  - Hover effects

**Interactive Components:**
- `EcosystemMap`: SVG network graph
  - Nodes: projects
  - Edges: relationships
  - Hover tooltips
  - Minimal motion

**Web3 Components:**
- `WalletConnect`: Wallet connection UI
  - Minimal styling
  - Address truncation
  - Connect/disconnect states

- `Web3Provider`: wagmi configuration
  - Chains: Mainnet, Base, Arbitrum
  - Connectors: Injected, WalletConnect
  - React Query integration

### 4. Page Layer (`/app`)

#### Home Page (`/page.tsx`)
**Server Component** - Fetches data at build/request time

**Sections:**
1. Hero
   - Large serif headline
   - Manifesto text
   - CTA buttons

2. Live Ecosystem Pulse
   - Builder Activity Index (table)
   - Ecosystem Metrics (3-column grid)
   - Real-time data from `/api/pulse`

3. Dock Briefs
   - Editorial research list
   - Mock data (prepared for CMS)

4. Ecosystem Map
   - Interactive network graph
   - Client-side interactivity

5. Philosophy
   - Centered text block
   - Large vertical spacing

6. Dock Room Access
   - CTA to gated section

#### Dock Room Page (`/dock-room/page.tsx`)
**Client Component** - Requires wallet connection

**Access Flow:**
```
Not Connected → "Access restricted."
Connected & Not Allowed → "Pending clearance."
Connected & Allowed → Full content
```

**Gated Content:**
- Advanced Ecosystem Metrics
- Structural Analysis (prose)
- Early Coordination Reports
- Access confirmation message

## Data Flow Diagrams

### Primary Flow (Home Page)
```
User visits / → Server component renders
            ↓
getPulseData() called
            ↓
Fetch /api/pulse (internal)
            ↓
getBuilderActivity() → GitHub API
            ↓
aggregateProjectData() → Scoring engine
            ↓
calculateEcosystemMetrics() → Averages
            ↓
Return JSON → Render components
            ↓
Client receives HTML with data
```

### Dock Room Flow
```
User visits /dock-room → Client component
            ↓
useAccount() hook → wagmi
            ↓
Not connected? → "Access restricted"
            ↓
Connected → Get address
            ↓
isAddressAllowed(address) → Check allowlist
            ↓
Not allowed? → "Pending clearance"
            ↓
Allowed → Render gated content
```

### GitHub Data Flow
```
API route calls getBuilderActivity(repos)
            ↓
For each repo:
  fetchGitHub('/commits?per_page=1') → Last commit
  fetchGitHub('/commits?since=7daysAgo') → Recent commits
  fetchGitHub('/contributors') → Contributor count
            ↓
calculateActivityScore() → Weighted score
            ↓
calculateMomentum() → Up/down/stable
            ↓
Return BuilderActivity[]
```

## Configuration

### Environment Variables
```bash
# GitHub API (optional but recommended for rate limits)
GITHUB_TOKEN=ghp_xxxxx

# WalletConnect (required for wallet connection)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=xxxxx

# Base URL (for API routes in production)
NEXT_PUBLIC_BASE_URL=https://harbor.example.com
```

### Next.js Config
```javascript
// next.config.js
reactStrictMode: true
// turbopack.root can be set to silence workspace warning
```

### TypeScript Config
```json
{
  "paths": {
    "@/*": ["./*"]  // Absolute imports
  },
  "jsx": "react-jsx",  // React automatic runtime
  "target": "ES2017"   // For top-level await
}
```

### TailwindCSS Config
```typescript
theme.extend.colors:
  harbor.bg: "#0B0B0B"
  harbor.text: "#F2F1ED"
  harbor.border: "rgba(242, 241, 237, 0.08)"

theme.extend.fontFamily:
  serif: ["var(--font-serif)"]
  sans: ["var(--font-sans)"]
  mono: ["var(--font-mono)"]
```

## Production Considerations

### Caching Strategy
- API routes: 5-minute revalidation
- Server components: Default Next.js caching
- Static assets: Automatic optimization

### Performance
- Server components minimize client JS
- Font optimization via `next/font`
- Automatic code splitting
- Image optimization (if images added)

### Security
- Environment variables for secrets
- CORS configuration needed for production API
- Rate limiting recommended for `/api/pulse`
- Allowlist validation on server side

### Monitoring
Ready for integration:
- Vercel Analytics
- Sentry error tracking
- GitHub API rate limit monitoring
- Custom logging in aggregation job

### Scaling Points
1. **Database Migration**
   - Replace in-memory store with PostgreSQL
   - Add Prisma/Drizzle ORM
   - Create tables: projects, scores, metrics, historical_data

2. **Cron Jobs**
   - Create `/api/cron/aggregate` endpoint
   - Use Vercel Cron or external scheduler
   - Call `runAggregationJob()` every 15 minutes
   - Store results in database

3. **Enhanced Caching**
   - Redis for hot data
   - CDN for static content
   - Edge caching for API routes

4. **Real-time Updates**
   - WebSocket connection for live data
   - Server-Sent Events for push updates
   - Polling optimization

## Future Enhancements

### Phase 1: Database Integration
- [ ] Set up PostgreSQL
- [ ] Create schema (projects, scores, metrics)
- [ ] Migrate data store to database
- [ ] Add historical data tracking
- [ ] Create admin API for data management

### Phase 2: Advanced Analytics
- [ ] Time-series charting (minimal line graphs)
- [ ] Historical trend analysis
- [ ] Anomaly detection
- [ ] Predictive scoring

### Phase 3: Enhanced Access Control
- [ ] Token balance gating
- [ ] On-chain credential verification
- [ ] NFT ownership checks
- [ ] Dynamic allowlist from smart contract

### Phase 4: Content Management
- [ ] CMS integration for Dock Briefs
- [ ] Rich text editor
- [ ] Media management
- [ ] Publishing workflow

### Phase 5: Collaboration Features
- [ ] User profiles (on-chain identity)
- [ ] Comments on briefs
- [ ] Private coordination channels
- [ ] Notification system

## Testing Strategy

### Unit Tests
- `lib/github.ts`: Mock GitHub API responses
- `lib/aggregator.ts`: Test scoring formulas
- `lib/allowlist.ts`: Test address validation

### Integration Tests
- `/api/pulse`: Test full data flow
- Component rendering with mock data
- Wallet connection flow

### E2E Tests
- Home page load and data display
- Dock Room access flow
- Navigation and interactions

## Deployment

### Recommended Platforms
1. **Vercel** (Primary)
   - Native Next.js support
   - Edge functions
   - Built-in cron
   - Analytics

2. **Railway** (Alternative)
   - PostgreSQL included
   - Easy environment management
   - Git-based deployments

3. **Fly.io** (Alternative)
   - Full VM control
   - Multi-region
   - PostgreSQL add-on

### Build Process
```bash
npm run build  # Creates optimized production build
npm start      # Starts production server
```

### Environment Setup
1. Set environment variables in platform dashboard
2. Configure custom domain
3. Set up SSL/TLS
4. Configure CDN (if needed)

### Post-Deploy
1. Verify `/api/pulse` returns data
2. Test wallet connection
3. Check GitHub API rate limits
4. Monitor error logs
5. Set up uptime monitoring

## Maintenance

### Regular Tasks
- Monitor GitHub API rate limits
- Update dependencies monthly
- Review and update allowlist
- Analyze ecosystem metrics trends
- Update Dock Briefs content

### Monitoring Metrics
- API response times
- GitHub API quota usage
- Error rates
- User engagement (Dock Room access)
- Build success rate

### Backup Strategy
- Database backups (when implemented)
- Environment variable documentation
- Allowlist version control
- Historical metrics export
