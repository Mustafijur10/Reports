<template>
  <div class="sales-dashboard">

    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- GREETING HEADER + DATE RANGE                                -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <div class="d-flex justify-space-between align-center flex-wrap ga-3 mb-4">
      <div class="greeting-text">👋 Hi Admin, here's what's happening with your store today.</div>
      <v-card variant="outlined" rounded="lg" class="date-range-chip d-flex align-center px-3 py-2 ga-2">
        <img src="/images/icons/calendar.svg" width="16" height="16" />
        <span>{{ dateRangeLabel }}</span>
        <span class="refresh-badge ml-1">
          <img src="/images/icons/refresh-white.svg" width="14" height="14" />
        </span>
      </v-card>
    </div>

    <!-- WEEKLY OVERVIEW -->
    <div class="section-label mb-3">WEEKLY OVERVIEW</div>
    <v-row dense class="mb-2">
      <v-col cols="12" md="4">
        <v-card class="pa-4 h-100 d-flex justify-space-between align-start" variant="elevated" rounded="lg">
          <div>
            <div class="weekly-earning-label">Weekly Earning</div>
            <div class="weekly-earning-value">৳{{ weeklyEarning.toLocaleString() }}</div>
            <div class="metric-sub text-success mb-2">↑ {{ weeklyEarningChangePct }}% increase vs last week</div>
            <svg viewBox="0 0 200 50" class="mini-trend-svg">
              <polyline :points="weeklyTrendPoints" fill="none" stroke="#2563EB" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
            </svg>
          </div>
          <img src="/images/icons/weekly-earning.svg" width="70" height="63" class="weekly-earning-icon" />
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card class="pa-4 h-100 accent-card" variant="flat" rounded="lg" style="background:#F97316;">
          <div class="d-flex justify-space-between align-start mb-2">
            <img src="/images/icons/sales-growth.svg" width="34" height="34" />
            <img src="/images/icons/refresh-white.svg" width="16" height="16" />
          </div>
          <div class="accent-label">TOTAL SALES</div>
          <div class="accent-value">{{ totalSalesCount.toLocaleString() }}</div>
          <div class="accent-sub">No of total sales</div>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card class="pa-4 h-100 accent-card" variant="flat" rounded="lg" style="background:#1E3A5F;">
          <div class="d-flex justify-space-between align-start mb-2">
            <img src="/images/icons/purchase-bag.svg" width="34" height="34" />
            <img src="/images/icons/refresh-white.svg" width="16" height="16" />
          </div>
          <div class="accent-label">PURCHASE</div>
          <div class="accent-value">{{ totalPurchaseCount.toLocaleString() }}</div>
          <div class="accent-sub">No of total purchase</div>
        </v-card>
      </v-col>
    </v-row>

    <v-row dense class="mb-4">
      <v-col v-for="stat in headerStatChips" :key="stat.key" cols="6" sm="3">
        <v-card class="pa-3 chip-card" variant="flat" rounded="lg" :style="{ background: stat.bg, color: stat.textColor }">
          <div class="chip-value">{{ stat.value }}</div>
          <div class="chip-label">{{ stat.label }}</div>
          <img :src="`/images/icons/${stat.icon}.svg`" width="30" height="30" class="chip-icon" />
        </v-card>
      </v-col>
    </v-row>

    <!-- ENTITY OVERVIEW -->
    <v-row dense class="mb-4">
      <v-col v-for="ov in entityOverview" :key="ov.key" cols="6" sm="3">
        <v-card
          class="pa-3 entity-card d-flex align-center ga-3"
          variant="flat"
          rounded="lg"
          :style="{ background: ov.bgTint, border: '1px solid '+ov.borderColor }"
        >
          <div class="entity-icon-box" :style="{ background: ov.color }">
            <img :src="`/images/icons/${ov.icon}.svg`" width="20" height="20" />
          </div>
          <div>
            <div class="entity-label">{{ ov.label }}</div>
            <div class="entity-value" :style="{ color: ov.color }">{{ ov.value }}</div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- CURRENCY & WEIGHT CALCULATORS (unchanged from home page)    -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <div class="section-label mb-3">CURRENCY & WEIGHT CALCULATORS</div>
    <v-row dense class="mb-3">
      <v-col cols="12">
        <v-card class="pa-3" variant="outlined" rounded="lg" style="border-color: #93C5FD; background-color: #ffffff;">
          <v-row>
            <v-col cols="12" md="6" style="background-color: #f5f3ff;">
              <div class="d-flex align-center ga-2 mb-3">
                <span class="section-label" style="margin:0; color:#1D4ED8">CHINESE YUAN → BANGLADESHI TAKA CALCULATOR</span>
                <img src="/images/icons/exchange.svg" width="18" height="18" />
              </div>
              <div class="d-flex align-center ga-3 flex-wrap">
                <div class="calc-field-wrap">
                  <span class="calc-currency-code">CNY</span>
                  <v-text-field v-model="cnyAmount" type="number" variant="outlined" density="compact" hide-details prefix="¥" style="width:160px" @update:model-value="calcFromCny"></v-text-field>
                </div>
                <v-btn icon variant="text" size="small" class="swap-btn" @click="swapCurrencies">
                  <img src="/images/icons/refresh.svg" width="16" height="16" />
                </v-btn>
                <div class="calc-field-wrap">
                  <span class="calc-currency-code">BDT</span>
                  <v-text-field v-model="takaAmount" type="text" variant="outlined" density="compact" hide-details prefix="৳" style="width:160px" class="taka-field" @update:model-value="calcFromTaka"></v-text-field>
                </div>
              </div>
              <div class="d-flex ga-4 mt-4 flex-wrap">
                <div class="rate-card" style="background-color: #fff7ed;"><div class="rate-label">Today's rate</div><div class="rate-val">৳18.11 / ¥1</div></div>
                <div class="rate-card" style="background-color: #f0fdf4;"><div class="rate-label">30-day average</div><div class="rate-val">৳18.13 / ¥1</div></div>
                <div class="rate-card" style="background-color: #eff6ff;"><div class="rate-label">30-day range</div><div class="rate-val">৳18.06 – ৳18.19</div></div>
              </div>
            </v-col>
            <v-col cols="12" md="6" style="background-color: #f0fdf4;">
              <div class="d-flex align-center ga-2 mb-3">
                <span class="section-label" style="margin:0; color:#16A34A">LBS → KG CONVERTER</span>
                <img src="/images/icons/weight.svg" width="18" height="18" />
              </div>
              <div class="d-flex align-center ga-3 flex-wrap">
                <div class="calc-field-wrap">
                  <span class="calc-currency-code">LBS</span>
                  <v-text-field v-model="lbsAmount" type="number" variant="outlined" density="compact" hide-details suffix="lb" style="width:120px" @update:model-value="calcFromLbs"></v-text-field>
                </div>
                <v-btn icon variant="text" size="small" class="swap-btn" @click="swapWeight">
                  <img src="/images/icons/refresh.svg" width="16" height="16" />
                </v-btn>
                <div class="calc-field-wrap">
                  <span class="calc-currency-code">KG</span>
                  <v-text-field v-model="kgAmount" type="number" variant="outlined" density="compact" hide-details suffix="kg" style="width:120px" @update:model-value="calcFromKg"></v-text-field>
                </div>
              </div>
              <div class="d-flex ga-3 mt-4 flex-wrap">
                <div class="rate-card" style="background-color: #fff7ed;"><div class="rate-label">1 lb =</div><div class="rate-val">0.4536 kg</div></div>
                <div class="rate-card" style="background-color: #eff6ff;"><div class="rate-label">1 kg =</div><div class="rate-val">2.2046 lbs</div></div>
              </div>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- STOCK BY CATEGORY (TREEMAP) + TOP 5 PRODUCTS                -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <v-row dense class="mb-3">
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Stock by category</div>
          <div class="chart-sub mb-3">Current inventory share</div>
          <div class="treemap-wrap">
            <div class="treemap-row" style="height:110px;">
              <div v-for="tile in treemapTop" :key="tile.label" class="treemap-tile"
                :style="{ background: tile.bg, flex: tile.flex, border: '2px solid '+tile.border }">
                <span class="treemap-label" :style="{ color: tile.textColor }">{{ tile.label }} {{ tile.pct }}%</span>
              </div>
            </div>
            <div class="treemap-row mt-1" style="height:80px;">
              <div v-for="tile in treemapBottom" :key="tile.label" class="treemap-tile"
                :style="{ background: tile.bg, flex: tile.flex, border: '2px solid '+tile.border }">
                <span class="treemap-label" :style="{ color: tile.textColor }">{{ tile.label }} {{ tile.pct }}%</span>
              </div>
            </div>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Top 5 products by sales</div>
          <div class="chart-sub mb-3">Units sold this period</div>
          <div v-for="p in topProducts" :key="p.name" class="mb-3">
            <div class="d-flex justify-space-between mb-1">
              <span class="bar-name">{{ p.name }}</span>
              <span class="bar-name">{{ p.pct }}%</span>
            </div>
            <div class="h-bar-bg"><div class="h-bar" :style="{ width: p.pct+'%', background: '#2563EB' }"></div></div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- SALES AND PURCHASE ANALYSIS                                 -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <div class="section-label mt-2 mb-3">SALES AND PURCHASE ANALYSIS</div>
    <v-row dense>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Purchase & sales</div>
          <div class="chart-sub mb-3">Monthly — Jan to Jun 2026</div>
          <div class="d-flex align-center ga-4 mb-3">
            <span class="legend-dot" style="background:#2563EB"></span><span class="legend-text">Sales</span>
            <span class="legend-dot" style="background:#16A34A"></span><span class="legend-text">Purchase</span>
            <span class="legend-dot" style="background:#DC2626"></span><span class="legend-text">Expense</span>
          </div>
          <div class="chart-bar-wrap">
            <div class="chart-y-axis">
              <span v-for="v in [600,500,400,300,200,100,0]" :key="v" class="y-label">{{ v }}</span>
            </div>
            <div class="chart-bars">
              <div class="bar-group" v-for="m in barData" :key="m.month">
                <div class="bar" :style="{ height: (m.sales/6)+'px', background:'#2563EB' }"></div>
                <div class="bar" :style="{ height: (m.purchase/6)+'px', background:'#16A34A' }"></div>
                <div class="bar" :style="{ height: (m.expense/6)+'px', background:'#DC2626' }"></div>
                <div class="bar-label">{{ m.month }}</div>
              </div>
            </div>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Sales analytics</div>
          <div class="chart-sub mb-2">Revenue trend Jan–Jun 2026</div>
          <svg viewBox="0 0 260 120" class="trend-svg">
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#2563EB" stop-opacity="0.15"/>
                <stop offset="100%" stop-color="#2563EB" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <line v-for="(y,i) in [10,35,60,85,110]" :key="i" x1="30" :y1="y" x2="260" :y2="y" stroke="#e5e7eb" stroke-width="0.8"/>
            <path :d="trendArea" fill="url(#areaGrad)"/>
            <polyline :points="trendPoints" fill="none" stroke="#2563EB" stroke-width="2" stroke-linejoin="round"/>
            <circle v-for="p in trendDots" :key="p.x" :cx="p.x" :cy="p.y" r="3" fill="#2563EB"/>
            <text v-for="(l,i) in ['550','500','450','400','350','300']" :key="l" x="25" :y="[10,30,50,70,90,110][i]" text-anchor="end" font-size="8" fill="#9ca3af">{{l}}</text>
            <text v-for="(l,i) in ['Jan','Feb','Mar','Apr','May','Jun']" :key="l" :x="38+i*44" y="120" text-anchor="middle" font-size="8" fill="#9ca3af">{{l}}</text>
          </svg>
        </v-card>
      </v-col>
    </v-row>

    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- WAREHOUSE STOCK + RECENT SALES ORDERS / PAYMENT METHODS     -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <v-row dense class="mt-3">
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div><div class="chart-title">Recent sales orders</div><div class="chart-sub">Latest transactions</div></div>
            <a class="view-all-link">View all</a>
          </div>
          <table class="data-table mt-2">
            <thead><tr><th>ORDER ID</th><th>CUSTOMER</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
            <tbody>
              <tr v-for="o in salesOrders" :key="o.id">
                <td class="order-id">{{ o.id }}</td>
                <td><div class="d-flex align-center ga-2"><div class="avatar-chip" :style="{ background: o.avatarBg }">{{ o.initials }}</div><span>{{ o.customer }}</span></div></td>
                <td>{{ o.date }}</td><td>{{ o.amount }}</td>
                <td><span class="status-badge" :class="'status-'+o.statusClass">{{ o.status }}</span></td>
              </tr>
            </tbody>
          </table>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Top 5 products by sales</div>
          <div class="chart-sub mb-3">Units sold this period</div>
          <div v-for="p in topProducts" :key="'tp2-'+p.name" class="mb-2">
            <div class="d-flex justify-space-between mb-1"><span class="bar-name">{{ p.name }}</span><span class="bar-name">{{ p.pct }}%</span></div>
            <div class="h-bar-bg"><div class="h-bar" :style="{ width: p.pct+'%', background: '#2563EB' }"></div></div>
          </div>
          <div class="fin-section-label mt-3 mb-2">Payment methods</div>
          <div v-for="pm in paymentMethods" :key="pm.name" class="d-flex align-center ga-2 mb-2">
            <div class="channel-name">{{ pm.name }}</div>
            <div class="channel-bar-bg flex-grow-1"><div class="channel-bar" :style="{ width: pm.pct+'%', background: pm.color }"></div></div>
            <div class="channel-pct">{{ pm.pct }}%</div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- CLIENT ACTIVITY AND USER ACTIONS                            -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <div class="section-label mt-6 mb-3">CLIENT ACTIVITY AND USER ACTIONS</div>
    <v-row dense>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div class="chart-title">Client activity feed</div>
            <span class="live-badge">Live</span>
          </div>
          <div class="chart-sub mb-3">Real-time customer actions</div>
          <div v-for="a in clientActivityFeed" :key="a.id" class="activity-row d-flex align-start ga-3 mb-3">
            <div class="avatar-chip" :style="{ background: a.avatarBg }">{{ a.initials }}</div>
            <div class="flex-grow-1">
              <div class="activity-name">{{ a.name }}</div>
              <div class="activity-desc">{{ a.description }}</div>
              <span v-if="a.tag" class="type-badge" :class="'type-'+a.tagClass">{{ a.tag }}</span>
            </div>
            <div class="activity-time">{{ a.time }}</div>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div><div class="chart-title">Active clients</div><div class="chart-sub">Current session status</div></div>
            <a class="view-all-link">View all</a>
          </div>
          <div v-for="c in activeClients" :key="c.name" class="activity-row d-flex align-center ga-3 mb-3">
            <div class="avatar-chip" :style="{ background: c.avatarBg }">{{ c.initials }}</div>
            <div class="flex-grow-1">
              <div class="activity-name">{{ c.name }}</div>
              <div class="activity-desc">Last: {{ c.lastSeen }} · {{ c.orders }} orders</div>
            </div>
            <div class="d-flex align-center ga-1">
              <span class="status-dot" :class="'dot-'+c.statusClass"></span>
              <span class="status-text">{{ c.status }}</span>
            </div>
          </div>

          <div class="fin-section-label mt-3 mb-2">User actions today</div>
          <div class="d-flex ga-3 flex-wrap">
            <div class="mini-stat-card">
              <div class="mini-stat-value">{{ userActionsToday.ordersPlaced }}</div>
              <div class="mini-stat-label">ORDERS PLACED</div>
              <div class="mini-stat-sub text-success">↑ {{ userActionsToday.ordersPlacedChange }}%</div>
            </div>
            <div class="mini-stat-card">
              <div class="mini-stat-value">{{ userActionsToday.returnsRaised }}</div>
              <div class="mini-stat-label">RETURNS RAISED</div>
              <div class="mini-stat-sub text-error">↑ {{ userActionsToday.returnsRaisedChange }}</div>
            </div>
            <div class="mini-stat-card">
              <div class="mini-stat-value">৳{{ userActionsToday.paymentsRecv }}</div>
              <div class="mini-stat-label">PAYMENTS RECV.</div>
              <div class="mini-stat-sub text-success">↑ {{ userActionsToday.paymentsRecvChange }}%</div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- ADDITIONAL SALES INSIGHTS                                   -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <div class="section-label mt-6 mb-3">ADDITIONAL SALES INSIGHTS</div>
    <v-row dense>
      <v-col cols="12" md="4">
        <v-card class="pa-4 h-100" variant="elevated" rounded="lg">
          <div class="chart-title">Sales target progress</div>
          <div class="chart-sub mb-3">Monthly goal tracking</div>
          <div class="text-center mb-2">
            <div class="target-pct">{{ salesTarget.pct }}%</div>
            <div class="target-pct-sub">of monthly target reached</div>
          </div>
          <div class="h-bar-bg mb-3"><div class="h-bar" :style="{ width: salesTarget.pct+'%', background:'#2563EB' }"></div></div>
          <div class="d-flex justify-space-between mb-3">
            <div><div class="target-label">Achieved</div><div class="target-value">৳{{ salesTarget.achieved }}</div></div>
            <div class="text-right"><div class="target-label">Target</div><div class="target-value">৳{{ salesTarget.target }}</div></div>
          </div>
          <div class="target-remaining-box">
            ⓘ ৳{{ salesTarget.remaining }} remaining — {{ salesTarget.daysLeft }} days left in period
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="pa-4 h-100" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div><div class="chart-title">Overdue invoices</div><div class="chart-sub">Requires action</div></div>
            <a class="view-all-link">Collect</a>
          </div>
          <div v-for="inv in overdueInvoices" :key="inv.id" class="d-flex justify-space-between align-center mb-3 mt-3">
            <div>
              <div class="overdue-name">{{ inv.party }}</div>
              <div class="overdue-sub">{{ inv.id }} · {{ inv.daysOverdue }} days overdue</div>
            </div>
            <div class="overdue-amount" :class="inv.daysOverdue >= 10 ? 'text-error' : 'text-warning'">৳{{ inv.amount }}</div>
          </div>
          <v-divider class="my-2"></v-divider>
          <div class="d-flex justify-space-between">
            <span class="chart-sub">Total overdue</span>
            <span class="overdue-amount text-error">৳{{ totalOverdue }}</span>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="pa-4 h-100" variant="elevated" rounded="lg">
          <div class="chart-title">New vs returning customers</div>
          <div class="chart-sub mb-3">This period</div>
          <svg viewBox="0 0 200 130" class="donut-svg">
            <g transform="translate(100,65)">
              <circle cx="0" cy="0" r="50" fill="none" stroke="#16A34A" stroke-width="22" :stroke-dasharray="newVsReturning.returningPct*3.1416+' 314.16'" stroke-dashoffset="0" transform="rotate(-90)"/>
              <circle cx="0" cy="0" r="50" fill="none" stroke="#2563EB" stroke-width="22" :stroke-dasharray="newVsReturning.newPct*3.1416+' 314.16'" :stroke-dashoffset="-(newVsReturning.returningPct*3.1416)" transform="rotate(-90)"/>
            </g>
          </svg>
          <div class="d-flex flex-wrap ga-2 justify-center mt-1 mb-3">
            <span class="donut-legend"><span class="legend-dot" style="background:#2563EB"></span> New {{ newVsReturning.newPct }}%</span>
            <span class="donut-legend"><span class="legend-dot" style="background:#16A34A"></span> Returning {{ newVsReturning.returningPct }}%</span>
          </div>
          <div class="d-flex ga-4">
            <div><div class="target-value">{{ newVsReturning.newCount }}</div><div class="target-label">NEW THIS MONTH</div><div class="mini-stat-sub text-success">↑ {{ newVsReturning.newChangePct }}%</div></div>
            <div><div class="target-value">{{ newVsReturning.returningCount }}</div><div class="target-label">RETURNING</div><div class="mini-stat-sub text-success">↑ {{ newVsReturning.returningChangePct }}%</div></div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- ═══════════════════════════════════════════════════════════ -->
    <!-- SALES ANALYTICS TREND + SALES BY COUNTRIES                  -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <div class="section-label mt-6 mb-3">SALES ANALYTICS</div>
    <v-row dense>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div>
              <div class="chart-title">Sales analytics</div>
              <div class="chart-sub">Monthly revenue trend</div>
            </div>
            <v-select v-model="analyticsYear" :items="['2026','2025','2024']" variant="outlined" density="compact" hide-details style="width:100px"></v-select>
          </div>
          <div class="d-flex ga-4 mt-3 mb-2">
            <span class="legend-dot" style="background:#F97316"></span><span class="legend-text">Revenue</span>
          </div>
          <svg viewBox="0 0 320 150" class="area-svg">
            <defs>
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#F97316" stop-opacity="0.28"/>
                <stop offset="100%" stop-color="#F97316" stop-opacity="0.02"/>
              </linearGradient>
            </defs>
            <line v-for="(y,i) in yearGridY" :key="'yg'+i" x1="34" :y1="y" x2="315" :y2="y" stroke="#E5E7EB" stroke-width="0.8"/>
            <text v-for="(l,i) in ['55K','50K','45K','40K','35K','30K','25K','20K']" :key="'yl'+i" x="30" :y="yearGridY[i]+3" text-anchor="end" font-size="7.5" fill="#9CA3AF">{{ l }}</text>
            <text v-for="(l,i) in yearMonthLabels" :key="'yx'+i" :x="yearDots[i].x" y="146" text-anchor="middle" font-size="7.5" fill="#9CA3AF">{{ l }}</text>
            <path :d="yearAreaFill" fill="url(#revenueGrad)"/>
            <polyline :points="yearLinePoints" fill="none" stroke="#F97316" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
            <circle v-for="d in yearDots" :key="'yd'+d.x" :cx="d.x" :cy="d.y" r="3.2" fill="#fff" stroke="#F97316" stroke-width="2"/>
          </svg>
          <div class="metric-sub text-success mt-1">↑ {{ yearRevenueChangePct }}% increase vs last week</div>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div><div class="chart-title">Sales by countries</div><div class="chart-sub">Geographic distribution</div></div>
            <v-select v-model="countriesRange" :items="['This week','This month','This year']" variant="outlined" density="compact" hide-details style="width:130px"></v-select>
          </div>
          <div class="country-map-wrap mt-3">
            <img src="/images/world-map.svg" class="country-map-bg" alt="World map" />
            <span v-for="c in salesByCountries" :key="c.name" class="country-dot" :style="{ left: c.mapX+'%', top: c.mapY+'%', background: c.color }"></span>
          </div>
          <div class="d-flex flex-wrap ga-3 mt-3">
            <span v-for="c in salesByCountries" :key="'leg-'+c.name" class="donut-legend">
              <span class="legend-dot" :style="{ background: c.color }"></span> {{ c.name }} {{ c.pct }}%
            </span>
          </div>
          <div class="metric-sub text-success mt-2">↑ {{ countriesChangePct }}% increase vs last week</div>
        </v-card>
      </v-col>
    </v-row>

  </div>
</template>

<script setup>
document.title = 'Sales Dashboard';
</script>

<script>
export default {
  data() {
    return {
      // ── Header / greeting ────────────────────────
      dateRangeLabel: '27 Jun 2026 – 03 Jul 2026',
      weeklyEarning: 95000.45,
      weeklyEarningChangePct: 48,
      weeklyTrendRaw: [40, 55, 48, 60, 52, 68, 75, 70, 90],
      totalSalesCount: 10000,
      totalPurchaseCount: 800,

      headerStatChips: [
        { key:'purchaseDue', label:'PURCHASE DUE',  value:'৳3,07,144', bg:'#F97316', textColor:'#fff', icon:'basket-white' },
        { key:'salesDue',    label:'SALES DUE',     value:'৳4,385',    bg:'#2563EB', textColor:'#fff', icon:'invoice-white' },
        { key:'totalSaleAmt',label:'TOTAL SALE AMT',value:'৳3,85,656', bg:'#1E3A5F', textColor:'#fff', icon:'trending-up-white' },
        { key:'totalExpense',label:'TOTAL EXPENSE', value:'৳40,000',   bg:'#16A34A', textColor:'#fff', icon:'pie-chart-white' },
      ],

      entityOverview: [
        { key:'customers',   label:'Customers',        value:100, color:'#F97316', icon:'person-white',    bgTint:'#FFF3EA', borderColor:'#FED7AA' },
        { key:'suppliers',   label:'Suppliers',        value:110, color:'#2563EB', icon:'truck-white',     bgTint:'#EAF1FE', borderColor:'#BFDBFE' },
        { key:'purchaseInv', label:'Purchase Invoice',  value:150, color:'#1E3A5F', icon:'invoice-white',   bgTint:'#EAF0F6', borderColor:'#CBD5E1' },
        { key:'salesInv',    label:'Sales Invoice',     value:170, color:'#16A34A', icon:'invoice-white',   bgTint:'#EAF7EF', borderColor:'#BBF7D0' },
      ],

      // ── Currency calculator ──────────────────────
      cnyAmount:    1666,
      takaAmount:   '30,171',
      exchangeRate: 18.11,

      // ── Weight converter ─────────────────────────
      lbsAmount: '',
      kgAmount:  '',

      // ── Treemap ───────────────────────────────────
      treemapTop: [
        { label:'Food & Grains', pct:38, flex:2.2, bg:'#DBEAFE', border:'#BFDBFE', textColor:'#1E40AF' },
        { label:'Oils & Fats',   pct:22, flex:1.3, bg:'#EDE9FE', border:'#C4B5FD', textColor:'#5B21B6' },
      ],
      treemapBottom: [
        { label:'Spices',    pct:16, flex:1,   bg:'#D1FAE5', border:'#6EE7B7', textColor:'#065F46' },
        { label:'Packaged',  pct:14, flex:0.9, bg:'#FEE2E2', border:'#FCA5A5', textColor:'#991B1B' },
        { label:'Other',     pct:10, flex:0.6, bg:'#F3F4F6', border:'#D1D5DB', textColor:'#374151' },
      ],
      topProducts: [
        { name:'Rice 50kg',   pct:84 },
        { name:'Soybean oil', pct:78 },
        { name:'Sugar 1kg',   pct:62 },
        { name:'Lentil 1kg',  pct:46 },
        { name:'Salt pack',   pct:40 },
      ],

      // ── Bar / trend chart data ───────────────────
      barData: [
        { month:'Jan', sales:300, purchase:170, expense:50 },
        { month:'Feb', sales:375, purchase:215, expense:60 },
        { month:'Mar', sales:345, purchase:190, expense:40 },
        { month:'Apr', sales:420, purchase:255, expense:80 },
        { month:'May', sales:490, purchase:295, expense:90 },
        { month:'Jun', sales:510, purchase:300, expense:90 },
      ],
      paymentMethods: [
        { name:'Cash',          pct:55, color:'#F59E0B' },
        { name:'Bank transfer', pct:30, color:'#7C3AED' },
        { name:'Mobile banking',pct:15, color:'#EC4899' },
      ],
      warehouseStock: [
        { name:'WH-A', val:'৳32.1L', pct:92, color:'#2563EB' },
        { name:'WH-B', val:'৳28.4L', pct:80, color:'#16A34A' },
        { name:'WH-C', val:'৳17.9L', pct:52, color:'#F59E0B' },
      ],

      // ── Tables ────────────────────────────────────
      salesOrders: [
        { id:'#SO-4821', initials:'RH', customer:'Rahim H.',   date:'27 Jun', amount:'৳12,450', status:'Done',       statusClass:'done',       avatarBg:'#BFDBFE' },
        { id:'#SO-4820', initials:'NA', customer:'Nusrat A.',  date:'26 Jun', amount:'৳8,200',  status:'Processing', statusClass:'processing', avatarBg:'#BBF7D0' },
        { id:'#SO-4819', initials:'KI', customer:'Karim I.',   date:'25 Jun', amount:'৳31,000', status:'Done',       statusClass:'done',       avatarBg:'#FED7AA' },
        { id:'#SO-4818', initials:'SB', customer:'Sumaiya B.', date:'24 Jun', amount:'৳5,750',  status:'Pending',    statusClass:'pending',    avatarBg:'#FBCFE8' },
        { id:'#SO-4817', initials:'JA', customer:'Jahangir A.',date:'23 Jun', amount:'৳19,800', status:'Cancelled',  statusClass:'cancelled',  avatarBg:'#E9D5FF' },
      ],

      // ── Client activity feed ─────────────────────
      clientActivityFeed: [
        { id:1, initials:'KI', name:'Karim Islam',    description:'Placed order #SO-4821 — ৳12,450',            tag:'New order', tagClass:'receipt', time:'2 min ago',  avatarBg:'#BFDBFE' },
        { id:2, initials:'RH', name:'Rahim Hossen',   description:'Payment received for #SO-4810 — ৳44,300',     tag:null,         tagClass:'',        time:'18 min ago', avatarBg:'#BBF7D0' },
        { id:3, initials:'NA', name:'Nusrat Akter',   description:'Requested return on 2 items from #SO-4799',   tag:'Return',     tagClass:'payment', time:'34 min ago', avatarBg:'#FBCFE8' },
        { id:4, initials:'MR', name:'Musa Rahman',    description:'Viewed invoice #INV-2241 — pending payment',  tag:null,         tagClass:'',        time:'1 hr ago',   avatarBg:'#FED7AA' },
        { id:5, initials:'SB', name:'Sumaiya Begum',  description:'Updated shipping address for #SO-4818',       tag:null,         tagClass:'',        time:'2 hr ago',   avatarBg:'#E9D5FF' },
        { id:6, initials:'JA', name:'Jahangir Ahmed', description:'Cancelled order #SO-4817 — ৳19,800',          tag:'Cancelled',  tagClass:'payment', time:'3 hr ago',   avatarBg:'#FEF08A' },
      ],
      activeClients: [
        { initials:'KI', name:'Karim Islam',    lastSeen:'2 min ago',  orders:24, status:'Online',  statusClass:'online',  avatarBg:'#BFDBFE' },
        { initials:'RH', name:'Rahim Hossen',   lastSeen:'18 min ago', orders:22, status:'Online',  statusClass:'online',  avatarBg:'#BBF7D0' },
        { initials:'MR', name:'Musa Rahman',    lastSeen:'1 hr ago',   orders:18, status:'Away',    statusClass:'away',    avatarBg:'#FED7AA' },
        { initials:'SB', name:'Sumaiya Begum',  lastSeen:'2 hr ago',   orders:14, status:'Offline', statusClass:'offline', avatarBg:'#FBCFE8' },
        { initials:'JA', name:'Jahangir Ahmed', lastSeen:'3 hr ago',   orders:11, status:'Offline', statusClass:'offline', avatarBg:'#E9D5FF' },
      ],
      userActionsToday: {
        ordersPlaced: 47, ordersPlacedChange: 12,
        returnsRaised: 8, returnsRaisedChange: 3,
        paymentsRecv: '1.2L', paymentsRecvChange: 18,
      },

      // ── Sales target / overdue / new vs returning ─
      salesTarget: { achieved:'35.8L', target:'49L', remaining:'13.2L', daysLeft:4, pct:73 },
      overdueInvoices: [
        { id:'#INV-2238', party:'Karim Islam',   amount:'18,000', daysOverdue:14 },
        { id:'#INV-2235', party:'Nusrat Dairy',  amount:'7,200',  daysOverdue:8  },
        { id:'#INV-2230', party:'Musa Rahman',   amount:'4,500',  daysOverdue:5  },
        { id:'#INV-2229', party:'Delta Imports', amount:'9,100',  daysOverdue:3  },
      ],
      totalOverdue: '38,800',
      newVsReturning: {
        newPct:38, returningPct:62, newCount:38, returningCount:62,
        newChangePct:8, returningChangePct:4,
      },

      // ── Year revenue analytics + countries ───────
      analyticsYear: '2026',
      yearMonthLabels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep'],
      yearRevenueVals: [25000, 51000, 53000, 32000, 49500, 21500, 41500, 39000, 21000],
      yearRevenueChangePct: 48,
      countriesRange: 'This week',
      countriesChangePct: 48,
      salesByCountries: [
        { name:'Bangladesh', pct:38, color:'#2563EB', mapX:70, mapY:48 },
        { name:'India',      pct:22, color:'#16A34A', mapX:66, mapY:46 },
        { name:'China',      pct:18, color:'#F97316', mapX:75, mapY:34 },
        { name:'Others',     pct:22, color:'#7C3AED', mapX:85, mapY:62 },
      ],
    };
  },

  computed: {
    // ── Weekly earning mini trend ─────────────────
    weeklyTrendPoints() {
      const vals = this.weeklyTrendRaw;
      const min = Math.min(...vals), max = Math.max(...vals), range = max - min || 1;
      const step = 260 / (vals.length - 1);
      return vals.map((v, i) => `${i * step},${52 - ((v - min) / range) * 44}`).join(' ');
    },

    // ── Existing trend chart (sales analytics 6-month) ─
    trendPoints() {
      const vals = [300, 375, 345, 420, 490, 510];
      const min = 270, max = 560, range = max - min;
      return vals.map((v, i) => `${38 + i * 44},${110 - ((v - min) / range) * 100}`).join(' ');
    },
    trendArea() {
      const vals = [300, 375, 345, 420, 490, 510];
      const min = 270, max = 560, range = max - min;
      const pts = vals.map((v, i) => `${38 + i * 44},${110 - ((v - min) / range) * 100}`);
      return `M${pts[0]} ${pts.slice(1).map(p => 'L' + p).join(' ')} L${38 + 5 * 44},110 L38,110 Z`;
    },
    trendDots() {
      const vals = [300, 375, 345, 420, 490, 510];
      const min = 270, max = 560, range = max - min;
      return vals.map((v, i) => ({ x: 38 + i * 44, y: 110 - ((v - min) / range) * 100 }));
    },

    // ── Year revenue area chart (9-month) ─────────
    yearGridY() {
      return [12, 30, 48, 66, 84, 102, 120, 138];
    },
    yearDots() {
      const vals = this.yearRevenueVals;
      const min = 20000, max = 55000, range = max - min;
      const step = (315 - 34) / (vals.length - 1);
      return vals.map((v, i) => ({ x: 34 + i * step, y: 138 - ((v - min) / range) * 126 }));
    },
    yearLinePoints() {
      return this.yearDots.map(d => `${d.x},${d.y}`).join(' ');
    },
    yearAreaFill() {
      const d = this.yearDots;
      const first = d[0], last = d[d.length - 1];
      return `M${first.x},${first.y} ` + d.slice(1).map(p => `L${p.x},${p.y}`).join(' ') +
        ` L${last.x},142 L${first.x},142 Z`;
    },
  },

  methods: {
    // ── Currency ──────────────────────────────────
    calcFromCny(val) {
      const cny = parseFloat(val) || 0;
      this.takaAmount = Math.round(cny * this.exchangeRate).toLocaleString();
    },
    calcFromTaka(val) {
      const bdt = parseFloat(String(val).replace(/,/g, '')) || 0;
      this.cnyAmount = (bdt / this.exchangeRate).toFixed(2);
    },
    swapCurrencies() {
      const rawTaka = parseFloat(String(this.takaAmount).replace(/,/g, '')) || 0;
      const rawCny  = parseFloat(this.cnyAmount) || 0;
      this.cnyAmount  = (rawTaka / this.exchangeRate).toFixed(2);
      this.takaAmount = Math.round(rawCny * this.exchangeRate).toLocaleString();
    },

    // ── Weight ────────────────────────────────────
    calcFromLbs(val) {
      const lbs = parseFloat(val);
      this.kgAmount = isNaN(lbs) ? '' : parseFloat((lbs * 0.453592).toFixed(4));
    },
    calcFromKg(val) {
      const kg = parseFloat(val);
      this.lbsAmount = isNaN(kg) ? '' : parseFloat((kg * 2.20462).toFixed(4));
    },
    swapWeight() {
      const tmpLbs = this.lbsAmount;
      const tmpKg  = this.kgAmount;
      this.lbsAmount = tmpKg;
      this.kgAmount  = tmpLbs;
      if (this.lbsAmount !== '') this.calcFromLbs(this.lbsAmount);
    },
  },
};
</script>

<style scoped>
/* ── Header ────────────────────────────────────── */
.greeting-text { font-size: 1.05rem; font-weight: 600; color: #1E3A5F; }
.date-range-chip { font-size: 0.85rem; color: #374151; cursor: pointer; }
.refresh-badge { display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; background: #16A34A; border-radius: 8px; }

.weekly-earning-label { font-size: 0.85rem; font-weight: 700; color: #F97316; }
.weekly-earning-value { font-size: 1.6rem; font-weight: 800; color: #111827; margin: 4px 0; }
.mini-trend-svg { width: 100%; height: 50px; display: block; max-width: 200px; }
.weekly-earning-icon { flex-shrink: 0; align-self: center; }

.accent-card { color: #fff; }
.accent-label { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.04em; opacity: 0.85; }
.accent-value { font-size: 1.9rem; font-weight: 800; margin: 6px 0 2px; }
.accent-sub { font-size: 0.75rem; opacity: 0.8; }

.chip-card { position: relative; overflow: hidden; padding-right: 44px !important; }
.chip-value { font-size: 1.15rem; font-weight: 800; margin-bottom: 4px; }
.chip-label { font-size: 0.68rem; font-weight: 700; letter-spacing: 0.03em; opacity: 0.85; text-transform: uppercase; }
.chip-icon { position: absolute; top: 50%; right: 12px; transform: translateY(-50%); opacity: 0.9; }

.entity-card { transition: box-shadow 0.15s; }
.entity-icon-box { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.entity-value { font-size: 1.3rem; font-weight: 800; }
.entity-label { font-size: 0.8rem; color: #6B7280; margin-bottom: 2px; }

/* ── Treemap (shared) ─────────────────────────── */
.treemap-wrap { width: 100%; }
.treemap-row { display: flex; gap: 4px; }
.treemap-tile { border-radius: 10px; display: flex; align-items: flex-end; padding: 10px 12px; min-width: 0; transition: opacity 0.15s; cursor: default; }
.treemap-tile:hover { opacity: 0.85; }
.treemap-label { font-size: 0.8rem; font-weight: 700; line-height: 1.2; }

/* ── Client activity ──────────────────────────── */
.live-badge { background: #D1FAE5; color: #16A34A; font-size: 0.7rem; font-weight: 700; padding: 2px 10px; border-radius: 999px; }
.activity-row { border-bottom: 1px solid #F3F4F6; padding-bottom: 10px; }
.activity-row:last-child { border-bottom: none; }
.activity-name { font-size: 0.88rem; font-weight: 700; color: #1E3A5F; }
.activity-desc { font-size: 0.8rem; color: #6B7280; margin-top: 1px; }
.activity-time { font-size: 0.72rem; color: #9CA3AF; white-space: nowrap; }

.status-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
.dot-online { background: #16A34A; }
.dot-away { background: #F59E0B; }
.dot-offline { background: #D1D5DB; }
.status-text { font-size: 0.78rem; color: #6B7280; }

.mini-stat-card { background: #F9FAFB; border-radius: 10px; padding: 12px 16px; flex: 1; min-width: 110px; }
.mini-stat-value { font-size: 1.3rem; font-weight: 800; color: #111827; }
.mini-stat-label { font-size: 0.65rem; font-weight: 700; color: #6B7280; letter-spacing: 0.03em; }
.mini-stat-sub { font-size: 0.72rem; font-weight: 600; margin-top: 2px; }

/* ── Sales target ──────────────────────────────── */
.target-pct { font-size: 2.1rem; font-weight: 800; color: #2563EB; }
.target-pct-sub { font-size: 0.8rem; color: #6B7280; }
.target-label { font-size: 0.75rem; color: #6B7280; }
.target-value { font-size: 1rem; font-weight: 700; color: #111827; }
.target-remaining-box { background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 8px; padding: 10px 12px; font-size: 0.8rem; color: #92400E; }

/* ── Overdue invoices ──────────────────────────── */
.overdue-name { font-size: 0.88rem; font-weight: 700; color: #1E3A5F; }
.overdue-sub { font-size: 0.75rem; color: #9CA3AF; }
.overdue-amount { font-size: 0.95rem; font-weight: 700; }

/* ── Sales by countries map ───────────────────── */
.country-map-wrap { position: relative; width: 100%; height: 200px; background: #F3F4F6; border-radius: 10px; overflow: hidden; }
.country-map-bg { width: 100%; height: 100%; object-fit: contain; opacity: 0.9; }
.country-dot { position: absolute; width: 10px; height: 10px; border-radius: 50%; transform: translate(-50%, -50%); box-shadow: 0 0 0 4px rgba(0,0,0,0.05); }

/* ── Shared component styles (from home dashboard) ─ */
.h-bar-bg { background: #F3F4F6; border-radius: 6px; height: 8px; overflow: hidden; }
.h-bar { height: 100%; border-radius: 6px; }
.channel-bar-bg { background: #F3F4F6; border-radius: 6px; height: 8px; overflow: hidden; }
.channel-bar { height: 100%; border-radius: 6px; }
.legend-dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
.legend-text { font-size: 0.8rem; color: #6B7280; }
.donut-legend { font-size: 0.78rem; color: #374151; display: inline-flex; align-items: center; gap: 5px; }
.area-svg, .trend-svg { width: 100%; display: block; overflow: visible; }
</style>