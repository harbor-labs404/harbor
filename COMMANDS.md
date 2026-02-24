# Harbor - Quick Command Reference

## Development Commands

### Start Development Server
```bash
cd /workspace/harbor
npm run dev
```
Server runs at: **http://localhost:3000**

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Lint Code
```bash
npm run lint
```

### Install Dependencies
```bash
npm install
```

### Clean Build
```bash
rm -rf .next node_modules package-lock.json
npm install
npm run dev
```

---

## Testing Commands

### Test Homepage
```bash
curl http://localhost:3000
```

### Test API Endpoint
```bash
curl http://localhost:3000/api/pulse
```

### Test API with Pretty Output
```bash
curl http://localhost:3000/api/pulse | jq
```

### Check Specific Data
```bash
# Check builder activity
curl -s http://localhost:3000/api/pulse | jq '.builderActivity'

# Check ecosystem metrics
curl -s http://localhost:3000/api/pulse | jq '.ecosystemMetrics'

# Check structural scores
curl -s http://localhost:3000/api/pulse | jq '.structuralScores'
```

---

## GitHub API Testing

### Test GitHub Data Fetch (Node)
```bash
cd /workspace/harbor
node -e "
const { getRepoData, calculateActivityScore } = require('./lib/github.ts');
(async () => {
  const data = await getRepoData('vercel', 'next.js');
  const score = calculateActivityScore(data);
  console.log({ data, score });
})();
"
```

---

## File Management

### View Project Structure
```bash
tree -L 2 -I 'node_modules|.next'
```

### Count Lines of Code
```bash
find . -name "*.ts" -o -name "*.tsx" | xargs wc -l
```

### List All Components
```bash
ls -la components/
```

### List All Library Files
```bash
ls -la lib/
```

---

## Configuration Commands

### Create Environment File
```bash
cp .env.example .env.local
```

### Edit Environment Variables
```bash
nano .env.local
```

### View Current Config
```bash
cat .env.local
```

---

## Customization Commands

### Edit Projects List
```bash
nano lib/mock-data.ts
# Update MOCK_PROJECTS array
```

### Edit Allowlist
```bash
nano lib/allowlist.ts
# Update ALLOWLIST_ADDRESSES array
```

### Edit Dock Briefs
```bash
nano lib/mock-data.ts
# Update MOCK_BRIEFS array
```

---

## Git Commands

### Initialize Repository
```bash
git init
git add .
git commit -m "Initial commit - Harbor coordination desk"
```

### Check Status
```bash
git status
```

### View Changes
```bash
git diff
```

---

## Deployment Commands

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Deploy to Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up
```

---

## Docker Commands (Optional)

### Create Dockerfile
```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Build Docker Image
```bash
docker build -t harbor .
```

### Run Docker Container
```bash
docker run -p 3000:3000 \
  -e GITHUB_TOKEN=your_token \
  -e NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_id \
  harbor
```

---

## Database Setup (Future)

### Install Prisma
```bash
npm install @prisma/client
npm install -D prisma
```

### Initialize Prisma
```bash
npx prisma init
```

### Create Migration
```bash
npx prisma migrate dev --name init
```

### Generate Client
```bash
npx prisma generate
```

---

## Debugging Commands

### View Dev Server Logs
```bash
tail -f /tmp/harbor-dev.log
```

### Check for TypeScript Errors
```bash
npx tsc --noEmit
```

### Check for Build Errors
```bash
npm run build 2>&1 | tee build.log
```

### View Next.js Cache
```bash
ls -la .next/cache/
```

---

## Performance Testing

### Test Page Load Time
```bash
time curl -o /dev/null -s http://localhost:3000
```

### Test API Response Time
```bash
time curl -o /dev/null -s http://localhost:3000/api/pulse
```

### Check Bundle Size
```bash
npm run build
ls -lh .next/static/chunks/
```

---

## Maintenance Commands

### Update Dependencies
```bash
npm update
```

### Audit Security
```bash
npm audit
npm audit fix
```

### Clean Cache
```bash
rm -rf .next
npm run dev
```

### Check for Outdated Packages
```bash
npm outdated
```

---

## Monitoring Commands

### Watch for File Changes
```bash
watch -n 2 'ls -lt app/ components/ lib/ | head -20'
```

### Monitor Process
```bash
ps aux | grep next
```

### Check Port Usage
```bash
lsof -i :3000
```

---

## Quick Fixes

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Lock File Issues
```bash
rm -rf .next/dev/lock
npm run dev
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
rm -rf .next
npx tsc --noEmit
npm run dev
```

---

## Data Management

### Export Current Ecosystem Data
```bash
curl -s http://localhost:3000/api/pulse > ecosystem-$(date +%Y%m%d).json
```

### View Historical Data (Future)
```bash
# Once database is set up
psql harbor -c "SELECT * FROM metrics ORDER BY created_at DESC LIMIT 10;"
```

---

## Environment Management

### Production Environment
```bash
export NODE_ENV=production
export GITHUB_TOKEN=your_token
export NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_id
npm run build
npm start
```

### Development Environment
```bash
export NODE_ENV=development
npm run dev
```

---

## Backup Commands

### Backup Configuration
```bash
tar -czf harbor-config-$(date +%Y%m%d).tar.gz \
  .env.local \
  lib/mock-data.ts \
  lib/allowlist.ts
```

### Restore Configuration
```bash
tar -xzf harbor-config-20240224.tar.gz
```

---

## Useful Aliases (Add to ~/.bashrc)

```bash
# Harbor aliases
alias hdev='cd /workspace/harbor && npm run dev'
alias hbuild='cd /workspace/harbor && npm run build'
alias hstart='cd /workspace/harbor && npm start'
alias hapi='curl -s http://localhost:3000/api/pulse | jq'
alias hlogs='tail -f /tmp/harbor-dev.log'
alias hclean='cd /workspace/harbor && rm -rf .next node_modules && npm install'
```

---

## Key URLs

- **Homepage**: http://localhost:3000
- **Dock Room**: http://localhost:3000/dock-room
- **API Endpoint**: http://localhost:3000/api/pulse

---

## Environment Variables

```bash
# Required for GitHub rate limits
GITHUB_TOKEN=ghp_your_token

# Required for wallet connection
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id

# Optional for production
NEXT_PUBLIC_BASE_URL=https://harbor.example.com
```

---

## File Locations

- **Projects**: `lib/mock-data.ts` (MOCK_PROJECTS)
- **Briefs**: `lib/mock-data.ts` (MOCK_BRIEFS)
- **Allowlist**: `lib/allowlist.ts` (ALLOWLIST_ADDRESSES)
- **API Route**: `app/api/pulse/route.ts`
- **Home Page**: `app/page.tsx`
- **Dock Room**: `app/dock-room/page.tsx`

---

## Component Imports

```typescript
// Layout
import { Section, SectionTitle } from "@/components/Section";
import { Divider } from "@/components/Divider";

// UI
import { Button } from "@/components/Button";
import { MetricCard } from "@/components/MetricCard";
import { ActivityTable } from "@/components/ActivityTable";
import { BriefsList } from "@/components/BriefsList";
import { EcosystemMap } from "@/components/EcosystemMap";

// Web3
import { WalletConnect } from "@/components/WalletConnect";
import { Web3Provider } from "@/components/Web3Provider";

// Data
import { getBuilderActivity } from "@/lib/github";
import { aggregateProjectData } from "@/lib/aggregator";
import { isAddressAllowed } from "@/lib/allowlist";
import { MOCK_PROJECTS, MOCK_BRIEFS } from "@/lib/mock-data";
```

---

## Quick Reference

### Add New Project
1. Edit `lib/mock-data.ts`
2. Add to `MOCK_PROJECTS` array
3. Restart dev server

### Add Wallet Address
1. Edit `lib/allowlist.ts`
2. Add to `ALLOWLIST_ADDRESSES` array
3. No restart needed (client-side check)

### Customize Colors
**DON'T!** Colors are strictly `#0B0B0B` and `#F2F1ED` only.

### Add New Component
1. Create in `components/` folder
2. Use TypeScript
3. Follow existing naming conventions
4. Export as named export

### Create New Page
1. Create in `app/` folder
2. Use `page.tsx` filename
3. Export default function
4. Add to navigation if needed

---

**This reference covers 95% of daily Harbor development tasks.**
