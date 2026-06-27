<template>
  <div class="landing-page">

    <!-- HERO -->
    <section class="hero-section">
      <v-container>
        <v-row align="center">
          <v-col cols="12" md="6">
            <div class="eyebrow">ONE PLATFORM &middot; EVERY REPORT</div>
            <h1 class="hero-title">Every report your business needs, generated in one place.</h1>
            <p class="hero-sub">
              Sales, purchase, inventory, ledgers, tax, and full financial statements —
              pulled from the same data, always in sync. No more rebuilding spreadsheets every month.
            </p>
            <div class="d-flex ga-3 mb-5 flex-wrap">
              <VBtnPrimary size="large" elevation="3" @click="goTo('/signup')">
                Start free trial
              </VBtnPrimary>
              <VBtnTertiary size="large" elevation="0" @click="goTo('/demo')">
                View demo
              </VBtnTertiary>
            </div>
            <div class="d-flex ga-6 flex-wrap">
              <div class="trust-item" v-for="t in trustPoints" :key="t">
                <i class="fas fa-check trust-icon"></i>
                <span>{{ t }}</span>
              </div>
            </div>
          </v-col>

          <v-col cols="12" md="6">
            <div class="hero-card-stack">
              <v-card variant="tonal" color="secondary" class="stack-card stack-card-back" rounded="lg">
                <v-card-title class="preview-title">Balance sheet</v-card-title>
                <v-card-subtitle class="preview-sub">As of this period</v-card-subtitle>
                <v-card-text>
                  <div class="fake-line" style="width:88%"></div>
                  <div class="fake-line" style="width:64%"></div>
                  <div class="fake-line" style="width:74%"></div>
                </v-card-text>
              </v-card>

              <v-card variant="elevated" elevation="6" class="stack-card stack-card-front" rounded="lg">
                <v-card-title class="preview-title">Sales report</v-card-title>
                <v-card-subtitle class="preview-sub">Jun 21 &ndash; Jun 27, 2026</v-card-subtitle>
                <v-card-text>
                  <div class="mini-bars">
                    <div class="mini-bar" v-for="(h, i) in [55,30,70,42,90,60]" :key="i"
                         :style="{ height: h + '%' }" :class="{ 'mini-bar-light': i % 2 === 1 }"></div>
                  </div>
                  <div class="mono-stat">৳48,98,078</div>
                </v-card-text>
              </v-card>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- CATEGORY STRIP -->
    <section class="category-strip">
      <v-container>
        <div class="d-flex justify-center ga-8 flex-wrap">
          <span class="category-tag" v-for="c in categories" :key="c">{{ c }}</span>
        </div>
      </v-container>
    </section>

    <!-- HOW IT WORKS -->
    <section class="section-block">
      <v-container>
        <div class="eyebrow">HOW IT WORKS</div>
        <h2 class="section-title">One ledger. Ten steps. Fully connected.</h2>
        <p class="section-sub">
          Every report on this page traces back to the same pipeline &mdash;
          purchase to balance sheet, nothing re-entered twice.
        </p>

        <div class="flow-rail">
          <template v-for="(step, i) in flowSteps" :key="step.label">
            <div class="flow-step">
              <div class="flow-dot" :class="{ 'flow-dot-final': i === flowSteps.length - 1 }">{{ i + 1 }}</div>
              <div class="flow-label">{{ step.label }}</div>
            </div>
            <div v-if="i < flowSteps.length - 1" class="flow-connector"></div>
          </template>
        </div>
      </v-container>
    </section>

    <!-- FEATURE REPORTS -->
    <section class="section-block section-block-alt">
      <v-container>
        <div class="eyebrow">FEATURE REPORTS</div>
        <h2 class="section-title">Pick a report. It's already built.</h2>

        <v-row class="mt-2">
          <v-col cols="12" sm="6" md="4" v-for="report in featuredReports" :key="report.title">
            <v-card :variant="report.tonal ? 'tonal' : 'elevated'" :color="report.tonal ? 'secondary' : undefined"
                    rounded="lg" class="report-card">
              <div class="report-thumb" :class="report.thumbClass">
                <i :class="['fas', report.icon]"></i>
              </div>
              <v-card-title class="report-title">{{ report.title }}</v-card-title>
              <v-card-subtitle class="report-sub">{{ report.subtitle }}</v-card-subtitle>
              <v-card-actions>
                <VBtnPrimary block size="small" @click="goTo(report.path)">View report</VBtnPrimary>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>

        <div class="text-center mt-4">
          <VBtnTertiary @click="goTo('/reports')">View all 14 reports</VBtnTertiary>
        </div>
      </v-container>
    </section>

    <!-- CALLOUT PANEL -->
    <section class="callout-section">
      <v-container>
        <v-card class="callout-card" rounded="lg" elevation="4">
          <v-card-title class="callout-eyebrow">BUILT FOR FINANCE TEAMS</v-card-title>
          <v-card-subtitle class="callout-title">Stop rebuilding the same spreadsheet every month.</v-card-subtitle>
          <v-card-text class="callout-text">
            Connect your sales, purchase, and bank data once. Every report on this page updates
            itself &mdash; across every store, every currency, every month.
          </v-card-text>
          <v-card-actions>
            <VBtnSecondary @click="goTo('/contact')">Talk to sales</VBtnSecondary>
          </v-card-actions>
        </v-card>
      </v-container>
    </section>

    <!-- WHY TEAMS SWITCH -->
    <section class="section-block">
      <v-container>
        <div class="eyebrow text-center">WHY TEAMS SWITCH</div>
        <h2 class="section-title text-center mb-6">Built around three problems, not just a chart library</h2>

        <v-row>
          <v-col cols="12" md="4" class="text-center" v-for="reason in reasons" :key="reason.title">
            <div class="reason-icon-wrap">
              <i :class="['fas', reason.icon]"></i>
            </div>
            <div class="reason-title">{{ reason.title }}</div>
            <div class="reason-text">{{ reason.text }}</div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- STAT STRIP -->
    <section class="stat-strip">
      <v-container>
        <v-row>
          <v-col cols="6" sm="3" class="text-center" v-for="stat in stats" :key="stat.label">
            <div class="stat-value">{{ stat.value }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- PRICING -->
    <section class="section-block">
      <v-container>
        <div class="eyebrow text-center">SIMPLE PRICING</div>
        <v-row class="mt-4">
          <v-col cols="12" md="4" v-for="plan in plans" :key="plan.name">
            <v-card :variant="plan.featured ? 'outlined' : 'outlined'"
                    :class="{ 'plan-card-featured': plan.featured }"
                    rounded="lg" class="plan-card text-center">
              <div v-if="plan.featured" class="plan-badge">MOST POPULAR</div>
              <v-card-title class="plan-name">{{ plan.name }}</v-card-title>
              <v-card-text>
                <div class="plan-price">
                  {{ plan.price }}
                  <span v-if="plan.period" class="plan-period">{{ plan.period }}</span>
                </div>
                <div class="plan-desc">{{ plan.desc }}</div>
              </v-card-text>
              <v-card-actions>
                <component :is="plan.featured ? 'VBtnPrimary' : 'VBtnTertiary'" block @click="goTo('/signup')">
                  {{ plan.cta }}
                </component>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- FOOTER -->
    <footer class="landing-footer">
      <v-container class="d-flex justify-space-between align-center flex-wrap ga-2">
        <span>&copy; 2026 Ledgerline</span>
        <div class="d-flex ga-5">
          <a href="/" class="footer-link">Home</a>
          <a href="/about" class="footer-link">About</a>
          <a href="/contact" class="footer-link">Contact</a>
        </div>
      </v-container>
    </footer>

  </div>
</template>

<script setup>
document.title = 'Ledgerline — Every report, one platform';
</script>

<script>
export default {
  data() {
    return {
      loading: false,

      trustPoints: ['No card required', 'Setup in a day', 'Multi-store ready'],

      categories: ['SALES', 'PURCHASE', 'INVENTORY', 'LEDGER', 'TAX', 'FOREX', 'PAYABLES', 'RECEIVABLES'],

      flowSteps: [
        { label: 'Purchase' },
        { label: 'Inventory' },
        { label: 'Sales' },
        { label: 'Receivables' },
        { label: 'Cash book' },
        { label: 'Balance sheet' },
      ],

      featuredReports: [
        { title: 'Sales report', subtitle: 'Revenue breakdown by store and SKU', icon: 'fa-chart-column', thumbClass: 'thumb-blue', tonal: false, path: '/reports/sales' },
        { title: 'Inventory report', subtitle: 'Stock on hand across all warehouses', icon: 'fa-boxes-stacked', thumbClass: 'thumb-grey', tonal: true, path: '/reports/inventory' },
        { title: 'Income statement', subtitle: 'Revenue, costs, and net profit', icon: 'fa-file-invoice', thumbClass: 'thumb-blue', tonal: false, path: '/reports/income-statement' },
        { title: 'Exchange report', subtitle: 'Forex gain and loss by currency', icon: 'fa-arrows-rotate', thumbClass: 'thumb-blue', tonal: false, path: '/reports/exchange' },
        { title: 'Ledger report', subtitle: 'Party-wise debit and credit history', icon: 'fa-book', thumbClass: 'thumb-grey', tonal: true, path: '/reports/ledger' },
        { title: 'Order status report', subtitle: 'Completed, pending and cancelled mix', icon: 'fa-chart-pie', thumbClass: 'thumb-blue', tonal: false, path: '/reports/order-status' },
      ],

      reasons: [
        { icon: 'fa-rotate', title: 'Always reconciled', text: 'Sales, payables, and cash books update from the same entry — no end-of-month matching.' },
        { icon: 'fa-store', title: 'Multi-store native', text: 'Filter every report by store, warehouse, or all locations combined.' },
        { icon: 'fa-file-export', title: 'Export anywhere', text: 'PDF, Excel, or print — every report, one click, formatted and ready to share.' },
      ],

      stats: [
        { value: '14', label: 'report types' },
        { value: '10', label: 'workflow steps' },
        { value: '4', label: 'financial statements' },
        { value: '1', label: 'connected ledger' },
      ],

      plans: [
        { name: 'Starter', price: '৳1,500', period: '/mo', desc: '1 store · core reports', cta: 'Get started', featured: false },
        { name: 'Growth', price: '৳4,500', period: '/mo', desc: 'Up to 5 stores · all 14 reports', cta: 'Start free trial', featured: true },
        { name: 'Enterprise', price: 'Custom', period: '', desc: 'Unlimited stores · priority support', cta: 'Talk to sales', featured: false },
      ],
    };
  },

  methods: {
    goTo(path) {
      this.$router?.push?.(path);
    },
  },
};
</script>

<style scoped>
.landing-page {
  font-family: 'Inter', 'Roboto', sans-serif;
  background: #F9FAFB;
  color: #111827;
}

.eyebrow {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #29ABE2;
  margin-bottom: 8px;
}

/* HERO */
.hero-section { background: #fff; padding: 56px 0 48px; }
.hero-title {
  font-size: 2rem; font-weight: 800; color: #2E3A6E;
  line-height: 1.2; letter-spacing: -0.01em; margin-bottom: 14px;
}
.hero-sub { font-size: 0.95rem; color: #6B7280; line-height: 1.6; max-width: 460px; margin-bottom: 20px; }
.trust-item { display: flex; align-items: center; gap: 6px; font-size: 0.78rem; color: #6B7280; }
.trust-icon { color: #29ABE2; font-size: 0.78rem; }

.hero-card-stack { position: relative; min-height: 260px; padding-top: 14px; }
.stack-card { position: absolute; width: 100%; }
.stack-card-back { top: 0; left: 24px; right: -24px; width: calc(100% - 0px); z-index: 1; }
.stack-card-front { top: 56px; left: 0; right: 24px; z-index: 2; }
.preview-title { color: #2E3A6E !important; font-size: 0.95rem !important; font-weight: 700 !important; }
.preview-sub { color: #8B92A8 !important; font-size: 0.72rem !important; }
.fake-line { height: 6px; background: #fff; border-radius: 3px; margin-bottom: 6px; }
.mini-bars { display: flex; align-items: flex-end; gap: 5px; height: 46px; margin-bottom: 10px; }
.mini-bar { width: 14%; background: #29ABE2; border-radius: 2px; }
.mini-bar-light { background: #E8EAF0; }
.mono-stat { font-family: 'JetBrains Mono', monospace; font-size: 1.05rem; font-weight: 700; color: #2E3A6E; }

/* CATEGORY STRIP */
.category-strip { background: #2E3A6E; padding: 14px 0; }
.category-tag {
  font-family: 'JetBrains Mono', monospace; font-size: 0.68rem;
  letter-spacing: 0.08em; color: #9FB8E8; font-weight: 600;
}

/* SECTION BLOCKS */
.section-block { padding: 48px 0; background: #F9FAFB; }
.section-block-alt { background: #F4F5F9; }
.section-title { font-size: 1.4rem; font-weight: 800; color: #1F2937; margin-bottom: 8px; }
.section-sub { font-size: 0.85rem; color: #6B7280; max-width: 540px; margin-bottom: 28px; }

/* FLOW RAIL */
.flow-rail { display: flex; align-items: center; overflow-x: auto; padding-bottom: 8px; }
.flow-step { display: flex; flex-direction: column; align-items: center; min-width: 96px; flex-shrink: 0; }
.flow-dot {
  width: 30px; height: 30px; border-radius: 50%; background: #29ABE2; color: #fff;
  display: flex; align-items: center; justify-content: center; font-size: 0.8rem; font-weight: 700;
}
.flow-dot-final { background: #2E3A6E; }
.flow-label { font-size: 0.72rem; color: #6B7280; margin-top: 8px; text-align: center; }
.flow-connector { height: 2px; background: #D1D5DB; flex: 1; min-width: 24px; }

/* REPORT CARDS */
.report-card { height: 100%; }
.report-thumb {
  height: 80px; margin: 16px 16px 0; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
}
.thumb-blue { background: #E8EAF0; }
.thumb-grey { background: #fff; }
.report-thumb i { font-size: 1.6rem; color: #29ABE2; }
.report-title { font-size: 0.95rem !important; font-weight: 700 !important; color: #1F2937 !important; }
.report-sub { font-size: 0.78rem !important; color: #8B92A8 !important; }

/* CALLOUT */
.callout-section { background: #F97316; padding: 40px 0; }
.callout-card { max-width: 640px; }
.callout-eyebrow { color: #F97316 !important; font-size: 0.72rem !important; font-weight: 700 !important; letter-spacing: 0.05em; }
.callout-title { color: #1F2937 !important; font-size: 1.1rem !important; font-weight: 800 !important; opacity: 1 !important; }
.callout-text { font-size: 0.85rem; color: #6B7280; line-height: 1.6; }

/* WHY TEAMS SWITCH */
.reason-icon-wrap {
  width: 48px; height: 48px; border-radius: 12px; background: #E6F1FB;
  display: flex; align-items: center; justify-content: center; margin: 0 auto 12px;
}
.reason-icon-wrap i { font-size: 1.2rem; color: #185FA5; }
.reason-title { font-size: 0.95rem; font-weight: 700; color: #1F2937; margin-bottom: 6px; }
.reason-text { font-size: 0.8rem; color: #8B92A8; line-height: 1.6; max-width: 280px; margin: 0 auto; }

/* STAT STRIP */
.stat-strip { background: #fff; padding: 32px 0; border-top: 1px solid #E5E7EB; border-bottom: 1px solid #E5E7EB; }
.stat-value { font-family: 'JetBrains Mono', monospace; font-size: 1.6rem; font-weight: 700; color: #2E3A6E; }
.stat-label { font-size: 0.78rem; color: #8B92A8; }

/* PRICING */
.plan-card { padding: 8px 0 16px; position: relative; height: 100%; }
.plan-card-featured { border: 2px solid #29ABE2 !important; }
.plan-badge {
  position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
  background: #29ABE2; color: #fff; font-size: 0.65rem; font-weight: 700;
  letter-spacing: 0.03em; padding: 3px 12px; border-radius: 999px;
}
.plan-name { font-size: 0.95rem !important; font-weight: 700 !important; justify-content: center; }
.plan-price { font-family: 'JetBrains Mono', monospace; font-size: 1.5rem; font-weight: 700; color: #2E3A6E; }
.plan-period { font-size: 0.78rem; color: #8B92A8; font-weight: 500; }
.plan-desc { font-size: 0.78rem; color: #8B92A8; margin-top: 4px; }
.plan-card .v-card-actions { padding: 0 16px 16px; }

/* FOOTER */
.landing-footer { background: #F4F5F9; padding: 18px 0; font-size: 0.78rem; color: #8B92A8; }
.footer-link { color: #8B92A8; text-decoration: none; }
.footer-link:hover { color: #2E3A6E; }
</style>