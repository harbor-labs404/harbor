# Harbor Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- GitHub account (for API token)
- WalletConnect project ID (optional, for wallet features)

## Installation (5 minutes)

### 1. Clone/Navigate to Project
```bash
cd /workspace/harbor
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```bash
# Optional: Get from https://github.com/settings/tokens
GITHUB_TOKEN=ghp_your_token_here

# Optional: Get from https://cloud.walletconnect.com
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
```

**Note:** GitHub token is optional but recommended to avoid rate limits (60 requests/hour without token, 5000 with token).

### 4. Start Development Server
```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

## Project Structure (1 minute read)

```
harbor/
├── app/
│   ├── api/pulse/          # Ecosystem data API
│   ├── dock-room/          # Access-gated section
│   ├── page.tsx            # Home page
│   └── layout.tsx          # Root layout
├── components/             # Reusable UI components
├── lib/
│   ├── github.ts           # GitHub API integration
│   ├── aggregator.ts       # Scoring engine
│   ├── allowlist.ts        # Access control
│   └── mock-data.ts        # Sample data
└── public/                 # Static assets
```

## Key Features (2 minute read)

### 1. Live Ecosystem Pulse
- **Builder Activity Index**: Real-time GitHub activity tracking
- **Ecosystem Metrics**: Growth, collaboration, and stability scores
- **API Endpoint**: `/api/pulse`

### 2. GitHub Integration
Automatically fetches:
- Last commit timestamp
- Commit frequency (7 days)
- Contributor count
- Activity scores (0-100)

### 3. Dock Room (Access-Gated)
- Wallet connection required
- Allowlist-based access
- Advanced metrics and reports

### 4. Data Aggregation
Multi-factor scoring:
- Consistency (commit patterns)
- Collaboration (contributors)
- Growth (activity level)
- Stability (regularity)

## Customization (5 minutes)

### Add Your Projects

Edit `/lib/mock-data.ts`:

```typescript
export const MOCK_PROJECTS: ProjectData[] = [
  {
    id: "my-project",
    name: "My Project",
    githubOwner: "username",
    githubRepo: "repo-name",
  },
  // Add more projects...
];
```

### Configure Allowlist

Edit `/lib/allowlist.ts`:

```typescript
export const ALLOWLIST_ADDRESSES: string[] = [
  "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
  "0x1234567890123456789012345678901234567890",
  // Add wallet addresses for Dock Room access
];
```

### Add Dock Briefs

Edit `/lib/mock-data.ts`:

```typescript
export const MOCK_BRIEFS: DockBrief[] = [
  {
    id: "brief-01",
    number: 1,
    title: "Your Research Title",
    date: "2024-02-24",
    summary: "Two-line summary of your research...",
  },
  // Add more briefs...
];
```

## Testing API (2 minutes)

### Test Pulse Endpoint
```bash
curl http://localhost:3000/api/pulse | jq
```

### Expected Response
```json
{
  "builderActivity": [
    {
      "projectName": "next.js",
      "activityScore": 95,
      "lastUpdate": "Feb 24, 2024",
      "momentum": "up",
      "repoUrl": "https://github.com/vercel/next.js"
    }
  ],
  "ecosystemMetrics": {
    "growthVelocity": 78.5,
    "collaborationDensity": 82.3,
    "stabilityIndex": 91.2
  },
  "timestamp": "2024-02-24T..."
}
```

## Wallet Connection (2 minutes)

### Setup WalletConnect
1. Visit https://cloud.walletconnect.com
2. Create new project
3. Copy Project ID
4. Add to `.env.local`:
   ```
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_id_here
   ```
5. Restart dev server

### Test Connection
1. Navigate to http://localhost:3000/dock-room
2. Click "Connect Wallet"
3. Connect with MetaMask or WalletConnect
4. If address is in allowlist → see gated content
5. If not → see "Pending clearance"

## Common Issues

### Issue: GitHub API Rate Limit
**Error:** `API rate limit exceeded`

**Solution:** Add GitHub token to `.env.local`:
```bash
GITHUB_TOKEN=ghp_your_token_here
```

Get token: https://github.com/settings/tokens (needs `public_repo` scope)

### Issue: Wallet Connection Not Working
**Error:** `Invalid project ID`

**Solution:** 
1. Create project at https://cloud.walletconnect.com
2. Add project ID to `.env.local`
3. Restart server: `npm run dev`

### Issue: Build Fails
**Error:** Module not found

**Solution:**
```bash
rm -rf node_modules package-lock.json .next
npm install
npm run dev
```

### Issue: API Returns Fallback Data
**Symptom:** All activity scores are same, no real data

**Cause:** GitHub API error or rate limit

**Solution:**
1. Check GitHub token is valid
2. Verify repo names in `mock-data.ts` exist
3. Check terminal for API errors

## Production Deployment (5 minutes)

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
# vercel.com → Project → Settings → Environment Variables
```

### Option 2: Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway init
railway up

# Add environment variables in Railway dashboard
```

### Option 3: Traditional VPS
```bash
# Build production bundle
npm run build

# Start production server
npm start

# Or use PM2 for process management
npm i -g pm2
pm2 start npm --name "harbor" -- start
```

## Next Steps

### Enhance Data
- [ ] Add more projects to `mock-data.ts`
- [ ] Configure GitHub token for higher rate limits
- [ ] Customize ecosystem metrics thresholds

### Expand Access
- [ ] Add wallet addresses to allowlist
- [ ] Configure token-gating (requires contract address)
- [ ] Set up on-chain credentials

### Improve Content
- [ ] Write Dock Briefs
- [ ] Customize philosophy section
- [ ] Add project descriptions to ecosystem map

### Production Readiness
- [ ] Set up database (PostgreSQL)
- [ ] Implement cron jobs for data aggregation
- [ ] Add monitoring (Sentry, analytics)
- [ ] Configure CDN and caching
- [ ] Set up custom domain

## Resources

- **Next.js Docs**: https://nextjs.org/docs
- **TailwindCSS**: https://tailwindcss.com/docs
- **wagmi Docs**: https://wagmi.sh
- **GitHub API**: https://docs.github.com/en/rest
- **WalletConnect**: https://docs.walletconnect.com

## Support

For issues or questions:
1. Check `README.md` for detailed documentation
2. Review `ARCHITECTURE.md` for system design
3. Inspect browser console for errors
4. Check terminal output for API errors

## Development Workflow

### Daily Development
```bash
npm run dev          # Start dev server
npm run lint         # Check code quality
npm run build        # Test production build
```

### Code Organization
- Keep components small and focused
- Use TypeScript for type safety
- Follow existing naming conventions
- Maintain institutional design aesthetic

### Design Rules (STRICT)
- **Colors**: Only `#0B0B0B` and `#F2F1ED`
- **No gradients, glowing effects, or colorful accents**
- **Typography-focused layouts**
- **Minimal animations**
- **Terminal-inspired data displays**

## Performance Tips

### Optimize API Calls
- GitHub API caches for 5 minutes
- Use `revalidate` for server components
- Implement incremental static regeneration

### Reduce Bundle Size
- Keep dependencies minimal
- Use dynamic imports for heavy components
- Optimize fonts (already configured)

### Improve Load Times
- Preload critical fonts
- Optimize images (use `next/image`)
- Enable compression
- Use CDN for static assets

---

**Total Setup Time:** ~15 minutes
**Time to First Deployment:** ~25 minutes

You're ready to build! 🚀
