# mathewgomas.io

Personal engineering portfolio for **Mathew Gomas**, hosted on GitHub Pages at [mathewgomas-alfred.github.io/mathewgomas.io](https://mathewgomas-alfred.github.io/mathewgomas.io/).

## Featured Systems

### QualityOps (`matrix-ready-build-system`)
* **Repository:** [github.com/mathewgomas/matrix-ready-build-system](https://github.com/mathewgomas/matrix-ready-build-system)
* **Live Application:** [matrix-frontend-w9l6.onrender.com](https://matrix-frontend-w9l6.onrender.com/login)
* **Architecture:** `pnpm` + Turborepo full-stack monorepo built with Next.js 16.5, React 19, Express 5, Fastify, Prisma 7, and PostgreSQL.
* **Capabilities:**
  * **Governance & RBAC Control Plane:** Tiered role-based access control (`FREE`, `PRO`, `ADMIN`), session revocation auditing, policy violation tracking, and compliance readiness analytics.
  * **Containerized Observability:** Fastify health-monitoring service streaming telemetry to PostgreSQL, Prometheus, and Grafana OSS dashboards.
  * **Automated Verification & Supply-Chain Hygiene:** Husky pre-commit/pre-push quality gates, ShellCheck, ESLint, Prettier, 123 Vitest unit/integration tests, and 21 Playwright role-governance E2E checks.

### Autonomous Code-Repair Tooling (`autogpt-agent`)
* Python multi-seed repair-memory evaluation harness featuring repository-graph context injection, state-model templates, call-signature guards, and deterministic verification.

## Site Structure & Deployment

```text
.
├── index.html                  # Portfolio landing page
├── .nojekyll                   # Disables Jekyll processing for static assets
├── .github/workflows/pages.yml # Automated GitHub Actions deployment to GitHub Pages
├── SECURITY.md                 # Security disclosure policy
└── package.json                # Node/Express/Mongoose legacy service & Mocha test suite
```

* **Deployment:** Pushes to `main` automatically trigger `.github/workflows/pages.yml`, staging `index.html` and `.nojekyll` into `_site` and publishing via `actions/deploy-pages@v4`.
* **Local Verification:**
  ```bash
  npm install
  npm test
  ```

## Contact & Profiles

* **Portfolio:** [https://mathewgomas-alfred.github.io/mathewgomas.io/](https://mathewgomas-alfred.github.io/mathewgomas.io/)
* **GitHub:** [@mathewgomas](https://github.com/mathewgomas) & [@mathewgomas-alfred](https://github.com/mathewgomas-alfred)
