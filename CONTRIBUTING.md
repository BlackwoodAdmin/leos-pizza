# Contributing Guidelines

## Welcome!

Thanks for your interest in contributing to Leo's Pizza platform. This guide covers development setup, coding standards, and the contribution workflow.

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 12+
- Git
- Code editor (VSCode recommended)

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/leo-pizza.git
   cd leo-pizza
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   # Edit .env with your local database URL
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Access the app**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:3000
   - Admin: http://localhost:5173/#/admin

## Project Structure

```
leo-pizza/
├── public/              # Static assets
├── src/                 # Frontend (HTML, CSS, JS)
├── server/              # Backend (TypeScript)
├── package.json         # Dependencies & scripts
├── vite.config.ts       # Frontend build config
├── tsconfig.json        # TypeScript config
└── ecosystem.config.cjs # PM2 config
```

## Coding Standards

### JavaScript/TypeScript

- Use **const** by default, **let** for reassignment, avoid **var**
- Use **async/await** instead of .then() chains
- Use meaningful variable names (avoid single-letter names except in loops)
- Add JSDoc comments for complex functions
- Keep functions under 50 lines

```typescript
/**
 * Fetch menu items from API
 * @returns {Promise<MenuItem[]>} Array of menu items
 */
async function getMenuItems() {
  const response = await fetch('/api/menu');
  if (!response.ok) throw new Error('Failed to fetch menu');
  return response.json();
}
```

### CSS

- Use semantic class names
- Follow BEM naming convention for modifiers
- Group related properties
- Use CSS variables for colors, spacing

```css
.order-card {
  padding: 1rem;
  border-radius: 8px;
  background-color: var(--bg-white);
}

.order-card--pending {
  border-left: 4px solid var(--color-warning);
}
```

### HTML

- Use semantic HTML5 elements (nav, section, article, etc.)
- Include alt text for images
- Use data attributes for JS hooks
- Keep nesting under 4 levels deep

```html
<article class="menu-item" data-item-id="42">
  <img src="pizza.webp" alt="Margherita Pizza">
  <h2>Margherita Pizza</h2>
  <p>Classic tomato, mozzarella, basil</p>
  <button class="btn-primary" onclick="addToCart(42)">Add to Cart</button>
</article>
```

## Git Workflow

### Branching

Use descriptive branch names:

```
feature/add-payment-processing
fix/cart-not-persisting
docs/update-api-docs
refactor/simplify-auth
test/add-checkout-tests
```

### Commits

Write clear, concise commit messages:

```
✨ feat: Add order tracking page
🐛 fix: Correct cart total calculation
📚 docs: Update README with setup steps
♻️  refactor: Simplify menu filtering logic
🧪 test: Add tests for order validation
```

Prefix guide:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `refactor:` Code improvement without behavior change
- `test:` Add or update tests
- `chore:` Dependencies, config, tooling
- `perf:` Performance improvement

### Pull Requests

1. **Create feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes and commit**
   ```bash
   git add .
   git commit -m "feat: describe your changes"
   ```

3. **Push to remote**
   ```bash
   git push origin feature/your-feature-name
   ```

4. **Open Pull Request**
   - Write descriptive title: "Add order tracking feature"
   - Describe changes in detail
   - Link related issues: "Fixes #42"
   - Include screenshots/GIFs for UI changes

5. **Code Review**
   - Address reviewer feedback
   - Request re-review when changes are made

6. **Merge**
   - Use "Squash and merge" for feature branches
   - Use "Create a merge commit" for release branches

## Testing

### Manual Testing

Before committing, test:

1. **Frontend**
   ```bash
   npm run dev
   # Visit all pages in browser
   # Test on mobile
   # Check console for errors
   ```

2. **Backend**
   ```bash
   # Test API endpoints with curl or Postman
   curl http://localhost:3000/api/menu
   ```

3. **Database**
   ```bash
   # Test database queries
   psql $DATABASE_URL -c "SELECT COUNT(*) FROM menu_items;"
   ```

### Automated Tests (Future)

When testing infrastructure is set up:

```bash
# Run unit tests
npm run test

# Run integration tests
npm run test:integration

# Run E2E tests
npm run test:e2e

# Check coverage
npm run test:coverage
```

## Code Review Checklist

When reviewing PRs, check:

- [ ] Code follows style guidelines
- [ ] Changes don't break existing functionality
- [ ] Database queries use parameterized statements (no SQL injection)
- [ ] No hardcoded credentials or secrets
- [ ] Meaningful variable names
- [ ] Comments explain why, not what
- [ ] Tests are added/updated
- [ ] Documentation is updated
- [ ] Commit messages are clear
- [ ] No console.log() left in code (use server logs)

## Common Tasks

### Adding a New API Endpoint

1. **Create route handler in `server/routes/api.ts`**
   ```typescript
   router.get('/some-data', async (req, res) => {
     try {
       const data = await getSomeData();
       res.json({ success: true, data });
     } catch (error) {
       res.status(500).json({ success: false, error: error.message });
     }
   });
   ```

2. **Add database query in `server/db.ts`**
   ```typescript
   export async function getSomeData() {
     const result = await pool.query('SELECT * FROM some_table');
     return result.rows;
   }
   ```

3. **Add frontend API client in `src/js/api.js`**
   ```javascript
   export async function getSomeData() {
     const response = await fetch('/api/some-data');
     return response.json();
   }
   ```

4. **Update documentation in `API.md`**

5. **Test with curl**
   ```bash
   curl http://localhost:3000/api/some-data
   ```

### Adding a New Page

1. **Create HTML section in `src/index.html`**
   ```html
   <section id="page-new-page" class="hidden">
     <!-- Page content -->
   </section>
   ```

2. **Add route handler in `src/js/main.js`**
   ```javascript
   const routes = {
     ...existing routes,
     '/new-page': renderNewPage,
   };
   
   function renderNewPage() {
     // Show page, hide others
     document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
     document.getElementById('page-new-page').classList.remove('hidden');
   }
   ```

3. **Style in `src/css/styles.css`**

### Updating the Database Schema

1. **Create migration in `server/migrations/`** (future)
   ```typescript
   export async function up(pool) {
     await pool.query('ALTER TABLE menu_items ADD COLUMN ...');
   }
   ```

2. **Update `server/db.ts` initialization**

3. **Update `DATABASE.md` with new schema**

4. **Test locally**
   ```bash
   npm run db:migrate
   ```

## Deployment

### Testing in Production-Like Environment

1. **Build the app**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

3. **Test at http://localhost:3000**

### Deploying Changes

1. **Push to main branch**
   ```bash
   git push origin main
   ```

2. **Deploy via WebStack.CEO dashboard**
   - Click "Deploy" button
   - Platform auto-runs build and restart
   - Check logs for errors

3. **Verify at production URL**
   https://pizza.cloud.webstack.ceo

## Troubleshooting Development

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### Database Connection Error

```bash
# Check DATABASE_URL is set
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL -c "SELECT NOW();"

# Verify .env file exists
cat .env
```

### Build Errors

```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build

# Check TypeScript errors
npx tsc --noEmit
```

### Hot Reload Not Working

```bash
# Stop dev server (Ctrl+C)
# Restart
npm run dev

# If still broken, clear vite cache
rm -rf .vite
npm run dev
```

## Documentation

Update docs when adding features:

- `README.md` — High-level overview, setup
- `ARCHITECTURE.md` — System design, data flow
- `API.md` — API endpoint reference
- `DATABASE.md` — Database schema, queries
- `ADMIN.md` — Admin panel guide
- `CONTRIBUTING.md` — This file

## Style Guide

### Colors

```css
--color-primary: #FF6B35    /* Orange */
--color-secondary: #004E89  /* Blue */
--color-success: #27AE60    /* Green */
--color-warning: #F39C12    /* Yellow */
--color-error: #E74C3C      /* Red */
--color-text: #2C3E50       /* Dark gray */
--color-light: #ECF0F1      /* Light gray */
--color-white: #FFFFFF
```

### Spacing Scale

```css
0rem  = 0px
0.25rem = 4px
0.5rem  = 8px
0.75rem = 12px
1rem    = 16px
1.5rem  = 24px
2rem    = 32px
3rem    = 48px
4rem    = 64px
```

### Typography

- **Headings:** Bold, 24px-32px, dark color
- **Body:** Regular, 16px, medium gray
- **Small text:** Regular, 14px, light gray
- **Monospace:** Code blocks, `monospace` font

## Performance Guidelines

- Keep bundle size under 500KB (gzipped)
- API responses under 100ms median
- Page load under 2 seconds
- 60 FPS animations (use CSS when possible)
- Lazy load images below the fold
- Minify CSS/JS in production

## Accessibility Guidelines

- Use semantic HTML (nav, section, article, etc.)
- Color contrast ratio minimum 4.5:1 for text
- Include alt text for all images
- Support keyboard navigation (Tab, Enter, Escape)
- Test with screen readers (NVDA, JAWS)
- Aim for WCAG 2.1 AA compliance

## Security Best Practices

- Never commit `.env` or secrets
- Use parameterized queries (prevent SQL injection)
- Validate all user inputs on backend
- Sanitize HTML to prevent XSS
- Use HTTPS only (configured by platform)
- Implement CSRF tokens for state-changing requests
- Keep dependencies updated: `npm audit`
- Never log sensitive data (passwords, tokens)

## Getting Help

- **Questions about code?** Leave a comment in the PR
- **Bug reports?** Open an issue with reproduction steps
- **Feature ideas?** Discuss in issues before implementing
- **Setup problems?** Check this guide's [Troubleshooting](#troubleshooting-development) section

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (Private - All rights reserved to Leo's Pizza Place).

---

**Last Updated:** 2026-03-18  
**Maintainer:** WebStackCEO Builder
