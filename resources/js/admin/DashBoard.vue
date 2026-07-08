<template>
  <div class="home-page">    

    <!-- KEY METRICS -->
    <div class="section-label mb-3">KEY METRICS — THIS MONTH</div>
    <v-row dense>
      <v-col v-for="metric in keyMetrics" :key="metric.key" cols="12" sm="6" md="3">
        <v-card class="metric-card pa-4" variant="elevated" rounded="lg">
          <div class="d-flex align-start ga-3">
            <div class="metric-icon-wrap" :style="{ background: metric.iconBg }">
              <img :src="`images/icons/${metric.icon}.svg`" width="20" height="20" :alt="metric.label" />
            </div>
            <div class="flex-grow-1">
              <div class="metric-label text-uppercase">{{ metric.label }}</div>
              <div class="metric-value">{{ metric.value }}</div>
              <div class="metric-sub" :class="metric.subClass">{{ metric.sub }}</div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- REPORT SHORTCUTS -->
    <div class="section-label mt-6 mb-3">REPORT SHORTCUTS</div>
    <v-row dense>
      <v-col v-for="report in reportShortcuts" :key="report.key" cols="12" sm="6" md="3">
        <v-card class="shortcut-card pa-3" variant="elevated" rounded="lg" hover>
          <div class="d-flex align-center ga-3">
            <div class="shortcut-icon-wrap" :style="{ background: report.iconBg }">
              <img :src="`images/icons/${report.icon}.svg`" width="18" height="18" :alt="report.label" />
            </div>
            <div class="flex-grow-1">
              <div class="shortcut-title">{{ report.label }}</div>
              <div class="shortcut-sub">{{ report.sub }}</div>
            </div>
            <div class="shortcut-badge" v-if="report.count !== null">{{ report.count }}</div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- CNY TO TAKA + LBS TO KG CALCULATORS -->
    <div class="section-label mb-3 mt-6">CURRENCY & WEIGHT CALCULATORS</div>
    <v-row dense class="mb-3">
      <v-col cols="12">
        <v-card class="pa-3" variant="outlined" rounded="lg" style="border-color: #93C5FD; background-color: #ffffff;">
          <v-row>
            <v-col cols="12" md="6" style="background-color: #f5f3ff;">
              <div class="d-flex align-center ga-2 mb-3">
                <span class="section-label" style="margin:0; color:#1D4ED8">CHINESE YUAN → BANGLADESHI TAKA CALCULATOR</span>
                <img src="images/icons/exchange.svg" width="18" height="18" />
              </div>
              <div class="d-flex align-center ga-3 flex-wrap">
                <div class="calc-field-wrap">
                  <span class="calc-currency-code">CNY</span>
                  <v-text-field v-model="cnyAmount" type="number" variant="outlined" density="compact" hide-details prefix="¥" style="width:160px" @update:model-value="calcFromCny"></v-text-field>
                </div>
                <v-btn icon variant="text" size="small" class="swap-btn" @click="swapCurrencies">
                  <img src="images/icons/refresh.svg" width="16" height="16" />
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
                <img src="images/icons/weight.svg" width="18" height="18" />
              </div>
              <div class="d-flex align-center ga-3 flex-wrap">
                <div class="calc-field-wrap">
                  <span class="calc-currency-code">LBS</span>
                  <v-text-field v-model="lbsAmount" type="number" variant="outlined" density="compact" hide-details suffix="lb" style="width:120px" @update:model-value="calcFromLbs"></v-text-field>
                </div>
                <v-btn icon variant="text" size="small" class="swap-btn" @click="swapWeight">
                  <img src="images/icons/refresh.svg" width="16" height="16" />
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

    <!-- SALES AND PURCHASE ANALYSIS -->
    <div class="section-label mt-6 mb-3">SALES AND PURCHASE ANALYSIS</div>
    <v-row dense>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Sales vs purchase vs expense</div>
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
          <div class="chart-title">Exchange rate impact</div>
          <div class="chart-sub mb-2">Monthly forex gain/loss (৳ thousands)</div>
          <div class="d-flex ga-4 mb-2">
            <span class="legend-dot" style="background:#16A34A"></span><span class="legend-text">Gain</span>
            <span class="legend-dot" style="background:#DC2626"></span><span class="legend-text">Loss</span>
          </div>
          <div class="exchange-chart-wrap">
            <div class="exchange-y">
              <span v-for="l in ['+50k','+40k','+30k','+20k','+10k','+0k','-10k','-20k']" :key="l" class="y-label">{{ l }}</span>
            </div>
            <div class="exchange-bars">
              <div class="ex-group" v-for="m in exchangeData" :key="m.month">
                <div class="ex-gain-bar" :style="{ height: m.gain+'px' }"></div>
                <div class="ex-loss-bar" :style="{ height: m.loss+'px' }"></div>
                <div class="bar-label">{{ m.month }}</div>
              </div>
            </div>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg" height="100%">
          <div class="chart-title">Financial summary</div>
          <div class="chart-sub mb-3">Period breakdown</div>
          <div class="d-flex ga-4 mb-4">
            <div><div class="fin-value text-primary">৳48.9L</div><div class="fin-label">Sales</div></div>
            <div><div class="fin-value" style="color:#16A34A">৳24.1L</div><div class="fin-label">Purchase</div></div>
            <div><div class="fin-value" style="color:#16A34A">৳8.4L</div><div class="fin-label">Profit</div></div>
          </div>
          <div class="fin-section-label mb-2">Revenue by channel</div>
          <div v-for="ch in revenueChannels" :key="ch.name" class="d-flex align-center ga-2 mb-2">
            <div class="channel-name">{{ ch.name }}</div>
            <div class="channel-bar-bg flex-grow-1"><div class="channel-bar" :style="{ width: ch.pct+'%', background: ch.color }"></div></div>
            <div class="channel-pct">{{ ch.pct }}%</div>
          </div>
          <div class="fin-section-label mt-3 mb-2">Payment method</div>
          <div v-for="pm in paymentMethods" :key="pm.name" class="d-flex align-center ga-2 mb-2">
            <div class="channel-name">{{ pm.name }}</div>
            <div class="channel-bar-bg flex-grow-1"><div class="channel-bar" :style="{ width: pm.pct+'%', background: pm.color }"></div></div>
            <div class="channel-pct">{{ pm.pct }}%</div>
          </div>
        </v-card>
      </v-col>

      <!-- TREEMAP — Stock by category -->
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Stock by category</div>
          <div class="chart-sub mb-3">Disk usage–style share view</div>
          <div class="treemap-wrap">
            <!-- Top row -->
            <div class="treemap-row" style="height:110px;">
              <div
                v-for="tile in treemapTop"
                :key="tile.label"
                class="treemap-tile"
                :style="{ background: tile.bg, flex: tile.flex, border: '2px solid '+tile.border }"
              >
                <span class="treemap-label" :style="{ color: tile.textColor }">{{ tile.label }} {{ tile.pct }}%</span>
              </div>
            </div>
            <!-- Bottom row -->
            <div class="treemap-row mt-1" style="height:80px;">
              <div
                v-for="tile in treemapBottom"
                :key="tile.label"
                class="treemap-tile"
                :style="{ background: tile.bg, flex: tile.flex, border: '2px solid '+tile.border }"
              >
                <span class="treemap-label" :style="{ color: tile.textColor }">{{ tile.label }} {{ tile.pct }}%</span>
              </div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- CHARTS ROW 2 -->
    <v-row dense class="mt-3">
      
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Expense breakdown</div>
          <div class="chart-sub mb-2">By category this period</div>
          <svg viewBox="0 0 200 130" class="donut-svg">
            <g transform="translate(100,70)">
              <circle cx="0" cy="0" r="50" fill="none" stroke="#e5e7eb" stroke-width="22"/>
              <circle cx="0" cy="0" r="50" fill="none" stroke="#DC2626" stroke-width="22" stroke-dasharray="119 196" stroke-dashoffset="0" transform="rotate(-90)"/>
              <circle cx="0" cy="0" r="50" fill="none" stroke="#F59E0B" stroke-width="22" stroke-dasharray="75 196" stroke-dashoffset="-119" transform="rotate(-90)"/>
              <circle cx="0" cy="0" r="50" fill="none" stroke="#7C3AED" stroke-width="22" stroke-dasharray="56 196" stroke-dashoffset="-194" transform="rotate(-90)"/>
              <circle cx="0" cy="0" r="50" fill="none" stroke="#10B981" stroke-width="22" stroke-dasharray="62 196" stroke-dashoffset="-250" transform="rotate(-90)"/>
            </g>
          </svg>
          <div class="d-flex flex-wrap ga-2 justify-center mt-1">
            <span class="donut-legend"><span class="legend-dot" style="background:#DC2626"></span> Salary 38%</span>
            <span class="donut-legend"><span class="legend-dot" style="background:#F59E0B"></span> Logistics 24%</span>
            <span class="donut-legend"><span class="legend-dot" style="background:#7C3AED"></span> Utilities 18%</span>
            <span class="donut-legend"><span class="legend-dot" style="background:#10B981"></span> Other 20%</span>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Order status</div>
          <div class="chart-sub mb-2">Distribution this period</div>
          <svg viewBox="0 0 200 130" class="donut-svg">
            <g transform="translate(100,70)">
              <circle cx="0" cy="0" r="50" fill="none" stroke="#10B981" stroke-width="22" stroke-dasharray="114 196" stroke-dashoffset="0" transform="rotate(-90)"/>
              <circle cx="0" cy="0" r="50" fill="none" stroke="#F59E0B" stroke-width="22" stroke-dasharray="47 196" stroke-dashoffset="-114" transform="rotate(-90)"/>
              <circle cx="0" cy="0" r="50" fill="none" stroke="#DC2626" stroke-width="22" stroke-dasharray="35 196" stroke-dashoffset="-161" transform="rotate(-90)"/>
            </g>
          </svg>
          <div class="d-flex flex-wrap ga-2 justify-center mt-1">
            <span class="donut-legend"><span class="legend-dot" style="background:#10B981"></span> Completed 58%</span>
            <span class="donut-legend"><span class="legend-dot" style="background:#F59E0B"></span> Pending 24%</span>
            <span class="donut-legend"><span class="legend-dot" style="background:#DC2626"></span> Cancelled 18%</span>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- CHARTS ROW 3 -->
    <v-row dense class="mt-3">
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Profit vs expense</div>
          <div class="chart-sub mb-2">Monthly comparison</div>
          <div class="d-flex ga-4 mb-2">
            <span class="legend-dot" style="background:#16A34A"></span><span class="legend-text">Profit</span>
            <span class="legend-dot" style="background:#DC2626; border-radius:0; height:2px; margin-top:6px"></span><span class="legend-text">Expense</span>
          </div>
          <svg viewBox="0 0 280 120" class="trend-svg">
            <line v-for="(y,i) in [10,30,50,70,90,110]" :key="i" x1="30" :y1="y" x2="280" :y2="y" stroke="#e5e7eb" stroke-width="0.8"/>
            <polyline points="38,85 80,60 130,18 170,80 215,25 265,8" fill="none" stroke="#16A34A" stroke-width="2" stroke-linejoin="round"/>
            <polyline points="38,100 80,75 130,108 170,40 215,32 265,28" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3" stroke-linejoin="round"/>
            <text v-for="(l,i) in ['120','110','100','90','80','70','60','50']" :key="l" x="25" :y="[0,15,30,45,60,75,90,105][i]" text-anchor="end" font-size="7" fill="#9ca3af">{{l}}</text>
            <text v-for="(l,i) in ['Jan','Feb','Mar','Apr','May','Jun']" :key="l" :x="38+i*45" y="120" text-anchor="middle" font-size="8" fill="#9ca3af">{{l}}</text>
          </svg>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Revenue trend</div>
          <div class="chart-sub mb-2">Monthly — Jan to Jun 2026</div>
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
    <!-- CHARTS ROW 4 — Area chart · Treemap · Sales Funnel         -->
    <!-- ═══════════════════════════════════════════════════════════ -->
    <div class="section-label mt-6 mb-3">ADVANCED ANALYTICS</div>
    <v-row dense class="mt-1">

      <!-- AREA CHART — Monthly purchase trend -->
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Monthly purchase trend</div>
          <div class="chart-sub mb-3">Purchase value — Jan to Jun 2026</div>
          <svg viewBox="0 0 260 140" class="area-svg">
            <defs>
              <linearGradient id="purchaseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stop-color="#10B981" stop-opacity="0.30"/>
                <stop offset="100%" stop-color="#10B981" stop-opacity="0.03"/>
              </linearGradient>
            </defs>
            <!-- Grid lines -->
            <line v-for="(y,i) in areaGridY" :key="'ag'+i" x1="32" :y1="y" x2="255" :y2="y" stroke="#E5E7EB" stroke-width="0.8"/>
            <!-- Y labels -->
            <text v-for="(l,i) in ['600','500','400','300','200','100']" :key="'ay'+i"
              x="28" :y="areaGridY[i]+3" text-anchor="end" font-size="7.5" fill="#9CA3AF">{{ l }}</text>
            <!-- X labels -->
            <text v-for="(l,i) in ['Jan','Feb','Mar','Apr','May','Jun']" :key="'ax'+i"
              :x="areaDots[i].x" y="136" text-anchor="middle" font-size="7.5" fill="#9CA3AF">{{ l }}</text>
            <!-- Area fill -->
            <path :d="areaFill" fill="url(#purchaseGrad)"/>
            <!-- Line -->
            <polyline :points="areaLinePoints" fill="none" stroke="#10B981" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
            <!-- Dots -->
            <circle v-for="d in areaDots" :key="'ad'+d.x" :cx="d.x" :cy="d.y" r="3.5" fill="#fff" stroke="#10B981" stroke-width="2"/>
            <!-- Value labels above dots -->
            <text v-for="d in areaDots" :key="'av'+d.x" :x="d.x" :y="d.y-7" text-anchor="middle" font-size="7" fill="#10B981" font-weight="600">{{ d.val }}</text>
          </svg>
          <div class="d-flex ga-4 mt-1">
            <span class="legend-dot" style="background:#10B981"></span>
            <span class="legend-text">Purchase ৳ (thousands)</span>
          </div>
        </v-card>
      </v-col>      

      <!-- FUNNEL CHART — Sales pipeline -->
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Sales pipeline funnel</div>
          <div class="chart-sub mb-3">Lead conversion stages</div>
          <div class="funnel-wrap">
            <div
              v-for="(stage, i) in funnelStages"
              :key="stage.label"
              class="funnel-row"
              :style="{
                width: stage.widthPct + '%',
                background: stage.color,
                marginLeft: ((100 - stage.widthPct) / 2) + '%',
              }"
            >
              <span class="funnel-label">{{ stage.label }} — {{ stage.value.toLocaleString() }}</span>
            </div>
          </div>
          <div class="d-flex justify-space-between mt-3 px-1">
            <span class="funnel-foot-label">Conversion</span>
            <span class="funnel-foot-val">{{ funnelConversion }}%</span>
          </div>
        </v-card>
      </v-col>

    </v-row>

    <!-- STOCK & TOP PRODUCTS -->
    <v-row dense class="mt-3">
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Stock by warehouse</div>
          <div class="chart-sub mb-3">Current value (Lakh ৳)</div>
          <div v-for="wh in warehouseStock" :key="wh.name" class="mb-3">
            <div class="d-flex justify-space-between mb-1"><span class="bar-name">{{ wh.name }}</span></div>
            <div class="h-bar-bg"><div class="h-bar" :style="{ width: wh.pct+'%', background: wh.color }"></div></div>
          </div>
          <div class="d-flex ga-3 mt-2">
            <span v-for="wh in warehouseStock" :key="wh.name" class="wh-legend">
              <span class="legend-dot" :style="{ background: wh.color }"></span> {{ wh.name }} {{ wh.val }}
            </span>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="chart-title">Top 5 products by sales</div>
          <div class="chart-sub mb-3">Units sold this period</div>
          <div v-for="p in topProducts" :key="p.name" class="mb-3">
            <div class="d-flex justify-space-between mb-1"><span class="bar-name">{{ p.name }}</span></div>
            <div class="h-bar-bg"><div class="h-bar" :style="{ width: p.pct+'%', background: '#2563EB' }"></div></div>
          </div>
          <div class="d-flex justify-space-between mt-1">
            <span class="y-label">0</span><span class="y-label">200</span><span class="y-label">400</span>
            <span class="y-label">600</span><span class="y-label">800</span><span class="y-label">1,000</span>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- RECENT ORDERS -->
    <div class="section-label mt-6 mb-3">RECENT ORDERS</div>
    <v-row dense>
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
          <div class="d-flex justify-space-between align-center mb-1">
            <div><div class="chart-title">Recent purchase orders</div><div class="chart-sub">Latest transactions</div></div>
            <a class="view-all-link">View all</a>
          </div>
          <table class="data-table mt-2">
            <thead><tr><th>PO ID</th><th>SUPPLIER</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
            <tbody>
              <tr v-for="o in purchaseOrders" :key="o.id">
                <td class="order-id">{{ o.id }}</td>
                <td><div class="d-flex align-center ga-2"><div class="avatar-chip" :style="{ background: o.avatarBg }">{{ o.initials }}</div><span>{{ o.supplier }}</span></div></td>
                <td>{{ o.date }}</td><td>{{ o.amount }}</td>
                <td><span class="status-badge" :class="'status-'+o.statusClass">{{ o.status }}</span></td>
              </tr>
            </tbody>
          </table>
        </v-card>
      </v-col>
    </v-row>

    <!-- VOUCHERS, MEMOS, PAYMENTS AND EXPENSES -->
    <div class="section-label mt-6 mb-3">VOUCHERS, MEMOS, PAYMENTS AND EXPENSES</div>
    <v-row dense>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div><div class="chart-title">Vouchers issued</div><div class="chart-sub">This period</div></div>
            <a class="view-all-link">View all</a>
          </div>
          <table class="data-table mt-2">
            <thead><tr><th>NO</th><th>PARTY</th><th>TYPE</th><th>AMOUNT</th></tr></thead>
            <tbody>
              <tr v-for="v in vouchers" :key="v.no">
                <td>{{ v.no }}</td><td>{{ v.party }}</td>
                <td><span class="type-badge" :class="'type-'+v.typeClass">{{ v.type }}</span></td>
                <td>{{ v.amount }}</td>
              </tr>
            </tbody>
          </table>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div><div class="chart-title">Cash memos</div><div class="chart-sub">Issued today</div></div>
            <a class="view-all-link">View all</a>
          </div>
          <table class="data-table mt-2">
            <thead><tr><th>NO</th><th>CUSTOMER</th><th>ITEMS</th><th>AMOUNT</th></tr></thead>
            <tbody>
              <tr v-for="m in cashMemos" :key="m.no">
                <td>{{ m.no }}</td><td>{{ m.customer }}</td><td>{{ m.items }}</td><td>{{ m.amount }}</td>
              </tr>
            </tbody>
          </table>
        </v-card>
      </v-col>
    </v-row>
    <v-row dense class="mt-3">
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div><div class="chart-title">Recent expenses</div><div class="chart-sub">All categories</div></div>
            <a class="view-all-link">View all</a>
          </div>
          <table class="data-table mt-2">
            <thead><tr><th>EXP ID</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th></tr></thead>
            <tbody>
              <tr v-for="e in recentExpenses" :key="e.id">
                <td class="exp-id">{{ e.id }}</td><td>{{ e.category }}</td><td>{{ e.date }}</td><td>{{ e.amount }}</td>
              </tr>
            </tbody>
          </table>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div><div class="chart-title">Exchange transactions</div><div class="chart-sub">Forex activity this period</div></div>
            <a class="view-all-link">View all</a>
          </div>
          <table class="data-table mt-2">
            <thead><tr><th>REF</th><th>CURRENCY</th><th>RATE</th><th>AMOUNT</th><th>TYPE</th></tr></thead>
            <tbody>
              <tr v-for="fx in fxTransactions" :key="fx.ref">
                <td>{{ fx.ref }}</td><td>{{ fx.currency }}</td><td>{{ fx.rate }}</td><td>{{ fx.amount }}</td>
                <td><span class="status-badge" :class="fx.type==='Gain'?'status-done':'status-cancelled'">{{ fx.type }}</span></td>
              </tr>
            </tbody>
          </table>
        </v-card>
      </v-col>
    </v-row>

    <!-- INVENTORY, CUSTOMERS AND LEDGER -->
    <div class="section-label mt-6 mb-3">INVENTORY, CUSTOMERS AND LEDGER</div>
    <v-row dense>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div><div class="chart-title">Low stock items</div><div class="chart-sub">Below reorder level</div></div>
            <a class="view-all-link">View all</a>
          </div>
          <table class="data-table mt-2">
            <thead><tr><th>ITEM</th><th>WH</th><th>STOCK</th><th>REORDER AT</th></tr></thead>
            <tbody>
              <tr v-for="s in lowStock" :key="s.item">
                <td>{{ s.item }}</td><td>{{ s.wh }}</td>
                <td><span :class="s.stockClass">{{ s.stock }}</span></td><td>{{ s.reorder }}</td>
              </tr>
            </tbody>
          </table>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div><div class="chart-title">Top customers</div><div class="chart-sub">By purchase value</div></div>
            <a class="view-all-link">View all</a>
          </div>
          <table class="data-table mt-2">
            <thead><tr><th>#</th><th>CUSTOMER</th><th>ORDERS</th><th>SPENT</th></tr></thead>
            <tbody>
              <tr v-for="(c,i) in topCustomers" :key="c.name">
                <td>{{ i+1 }}</td>
                <td><div class="d-flex align-center ga-2"><div class="avatar-chip" :style="{ background: c.avatarBg }">{{ c.initials }}</div><span>{{ c.name }}</span></div></td>
                <td>{{ c.orders }}</td><td>{{ c.spent }}</td>
              </tr>
            </tbody>
          </table>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card class="pa-4" variant="elevated" rounded="lg">
          <div class="d-flex justify-space-between align-center mb-1">
            <div><div class="chart-title">Party ledger summary</div><div class="chart-sub">Outstanding balances</div></div>
            <a class="view-all-link" style="color:#16A34A">Full ledger</a>
          </div>
          <table class="data-table mt-2">
            <thead><tr><th>PARTY</th><th>TYPE</th><th>DEBIT</th><th>BALANCE</th></tr></thead>
            <tbody>
              <tr v-for="l in ledger" :key="l.party">
                <td>{{ l.party }}</td>
                <td><span class="type-badge" :class="l.typeClass==='cust'?'type-receipt':'type-journal'">{{ l.type }}</span></td>
                <td>{{ l.debit }}</td><td class="text-error">{{ l.balance }}</td>
              </tr>
            </tbody>
          </table>
        </v-card>
      </v-col>
    </v-row>

  </div>
</template>

<script setup>
document.title = 'Dashboard';
</script>

<script>
export default {
  data() {
    return {
      // ── Currency calculator ──────────────────────
      cnyAmount:    1666,
      takaAmount:   '30,171',
      exchangeRate: 18.11,

      // ── Weight converter ─────────────────────────
      lbsAmount: '',
      kgAmount:  '',

      // ── Key metrics ──────────────────────────────
      keyMetrics: [
        { key:'sales',    label:'TOTAL SALES',        value:'৳48,98,078', sub:'↑ 31% vs last period', subClass:'text-success', icon:'sales',     iconBg:'#DBEAFE' },
        { key:'purchase', label:'TOTAL PURCHASE',     value:'৳24,14,578', sub:'↑ 41% vs last period', subClass:'text-success', icon:'purchase',  iconBg:'#D1FAE5' },
        { key:'invoice',  label:'INVOICE DUE',        value:'৳12,40,500', sub:'⚠ 12 overdue',         subClass:'text-error',   icon:'invoice',   iconBg:'#FEE2E2' },
        { key:'profit',   label:'NET PROFIT',         value:'৳8,45,879',  sub:'↑ 35% vs last period', subClass:'text-success', icon:'profit',    iconBg:'#FEF3C7' },
        { key:'stock',    label:'STOCK VALUE',        value:'৳78,45,879', sub:'↑ 3 warehouses',       subClass:'text-success', icon:'warehouse', iconBg:'#EDE9FE' },
        { key:'expense',  label:'TOTAL EXPENSE',      value:'৳6,82,400',  sub:'↑ +8% vs last period', subClass:'text-error',   icon:'expense',   iconBg:'#FFE4E6' },
        { key:'exchange', label:'EXCHANGE GAIN/LOSS', value:'+৳42,300',   sub:'↑ Gain this period',   subClass:'text-success', icon:'exchange',  iconBg:'#CCFBF1' },
        { key:'returns',  label:'RETURNS',            value:'৳1,24,500',  sub:'↓ -20% improvement',   subClass:'text-error',   icon:'returns',   iconBg:'#FCE7F3' },
      ],

      // ── Report shortcuts ─────────────────────────
      reportShortcuts: [
        { key:'voucher',    label:'Voucher report',   sub:'Payment vouchers',  count:148, icon:'voucher',        iconBg:'#DBEAFE' },
        { key:'cash',       label:'Cash memo',        sub:'Retail receipts',   count:87,  icon:'cashmemo',       iconBg:'#D1FAE5' },
        { key:'sales',      label:'Sales report',     sub:'Revenue breakdown', count:32,  icon:'salesreport',    iconBg:'#FEF3C7' },
        { key:'purchase',   label:'Purchase report',  sub:'Supplier orders',   count:56,  icon:'purchasereport', iconBg:'#FCE7F3' },
        { key:'warehouse',  label:'Warehouse report', sub:'3 locations',       count:3,   icon:'warehouse',      iconBg:'#EDE9FE' },
        { key:'stock',      label:'Stock report',     sub:'Inventory levels',  count:14,  icon:'stock',          iconBg:'#FFEDD5' },
        { key:'expense',    label:'Expense report',   sub:'Cost breakdown',    count:22,  icon:'expense',        iconBg:'#FEE2E2' },
        { key:'exchange2',  label:'Exchange report',  sub:'Forex gain/loss',   count:8,   icon:'exchange',       iconBg:'#CCFBF1' },
        { key:'return',     label:'Return report',    sub:'Sales returns',     count:9,   icon:'returns',        iconBg:'#FFE4E6' },
        { key:'ledger',     label:'Ledger report',    sub:'Party-wise',        count:5,   icon:'ledger',         iconBg:'#FFFBEB' },
        { key:'payment',    label:'Payment report',   sub:'Due and cleared',   count:22,  icon:'payment',        iconBg:'#E0F2FE' },
        { key:'stockmov',   label:'Stock movement',   sub:'In/out history',    count:11,  icon:'stockmovement',  iconBg:'#F3E8FF' },
        { key:'invoice',    label:'Invoice report',   sub:'Billing summary',   count:41,  icon:'invoice',        iconBg:'#FFEDD5' },
        { key:'income',     label:'Income report',    sub:'Revenue sources',   count:18,  icon:'income',         iconBg:'#D1FAE5' },
        { key:'tax',        label:'Tax report',       sub:'Period tax summary', count:6,  icon:'tax',            iconBg:'#FEF9C3' },
        { key:'profitloss', label:'Profit & loss',    sub:'P&L statement',     count:30,  icon:'profitloss',     iconBg:'#DBEAFE' },
        { key:'annual',     label:'Annual report',    sub:'Year-end summary',  count:1,   icon:'annual',         iconBg:'#FEE2E2' },
        { key:'customer',   label:'Customer report',  sub:'Customer activity', count:29,  icon:'customer',       iconBg:'#DBEAFE' },
        { key:'supplier',   label:'Supplier report',  sub:'Supplier activity', count:17,  icon:'supplier',       iconBg:'#FFF7ED' },
        { key:'product',    label:'Product report',   sub:'Per-product sales', count:64,  icon:'product',        iconBg:'#D1FAE5' },
      ],

      // ── Bar chart data ───────────────────────────
      barData: [
        { month:'Jan', sales:300, purchase:170, expense:50 },
        { month:'Feb', sales:375, purchase:215, expense:60 },
        { month:'Mar', sales:345, purchase:190, expense:40 },
        { month:'Apr', sales:420, purchase:255, expense:80 },
        { month:'May', sales:490, purchase:295, expense:90 },
        { month:'Jun', sales:510, purchase:300, expense:90 },
      ],
      revenueChannels: [
        { name:'Direct',    pct:72, color:'#2563EB' },
        { name:'Wholesale', pct:48, color:'#16A34A' },
        { name:'Online',    pct:31, color:'#F59E0B' },
        { name:'Returns',   pct:11, color:'#DC2626' },
      ],
      paymentMethods: [
        { name:'Cash',   pct:55, color:'#F59E0B' },
        { name:'Bank',   pct:30, color:'#7C3AED' },
        { name:'Mobile', pct:15, color:'#EC4899' },
      ],
      exchangeData: [
        { month:'Jan', gain:40,  loss:20 },
        { month:'Feb', gain:65,  loss:0  },
        { month:'Mar', gain:0,   loss:30 },
        { month:'Apr', gain:90,  loss:20 },
        { month:'May', gain:80,  loss:0  },
        { month:'Jun', gain:120, loss:25 },
      ],
      warehouseStock: [
        { name:'WH-A', val:'৳32.1L', pct:92, color:'#2563EB' },
        { name:'WH-B', val:'৳28.4L', pct:80, color:'#16A34A' },
        { name:'WH-C', val:'৳17.9L', pct:52, color:'#F59E0B' },
      ],
      topProducts: [
        { name:'Rice 50kg',   pct:84 },
        { name:'Soybean oil', pct:78 },
        { name:'Sugar 1kg',   pct:62 },
        { name:'Lentil 1kg',  pct:46 },
        { name:'Salt pack',   pct:40 },
      ],

      // ── AREA CHART data ──────────────────────────
      areaPurchaseVals: [170, 215, 190, 255, 295, 300],

      // ── TREEMAP data ─────────────────────────────
      treemapTop: [
        { label:'Food & Grains', pct:38, flex:2.2, bg:'#DBEAFE', border:'#BFDBFE', textColor:'#1E40AF' },
        { label:'Oils & Fats',   pct:22, flex:1.3, bg:'#EDE9FE', border:'#C4B5FD', textColor:'#5B21B6' },
      ],
      treemapBottom: [
        { label:'Spices',    pct:16, flex:1,   bg:'#D1FAE5', border:'#6EE7B7', textColor:'#065F46' },
        { label:'Packaged',  pct:14, flex:0.9, bg:'#FEE2E2', border:'#FCA5A5', textColor:'#991B1B' },
        { label:'Other',     pct:10, flex:0.6, bg:'#F3F4F6', border:'#D1D5DB', textColor:'#374151' },
      ],

      // ── FUNNEL data ──────────────────────────────
      funnelStages: [
        { label:'Visitors',  value:1000, widthPct:100, color:'#93C5FD' },
        { label:'Leads',     value:600,  widthPct:84,  color:'#60A5FA' },
        { label:'Qualified', value:350,  widthPct:66,  color:'#3B82F6' },
        { label:'Proposal',  value:180,  widthPct:48,  color:'#2563EB' },
        { label:'Closed',    value:90,   widthPct:32,  color:'#1D4ED8' },
      ],

      // ── Tables ───────────────────────────────────
      salesOrders: [
        { id:'#SO-4821', initials:'RH', customer:'Rahim Hos...',   date:'27 Jun', amount:'৳12,450', status:'Done',       statusClass:'done',       avatarBg:'#BFDBFE' },
        { id:'#SO-4820', initials:'NA', customer:'Nusrat Akt...',  date:'26 Jun', amount:'৳8,200',  status:'Processing', statusClass:'processing', avatarBg:'#BBF7D0' },
        { id:'#SO-4819', initials:'KI', customer:'Karim Islam',    date:'25 Jun', amount:'৳31,000', status:'Done',       statusClass:'done',       avatarBg:'#FED7AA' },
        { id:'#SO-4818', initials:'SB', customer:'Sumaiya Be...',  date:'24 Jun', amount:'৳5,750',  status:'Pending',    statusClass:'pending',    avatarBg:'#FBCFE8' },
        { id:'#SO-4817', initials:'JA', customer:'Jahangir Ah...', date:'23 Jun', amount:'৳19,800', status:'Cancelled',  statusClass:'cancelled',  avatarBg:'#E9D5FF' },
        { id:'#SO-4816', initials:'MR', customer:'Musa Rahm...',   date:'22 Jun', amount:'৳44,300', status:'In transit', statusClass:'transit',    avatarBg:'#FEF08A' },
      ],
      purchaseOrders: [
        { id:'#PO-1142', initials:'MT', supplier:'Tamim Trad...', date:'27 Jun', amount:'৳44,200', status:'Received',   statusClass:'done',    avatarBg:'#BFDBFE' },
        { id:'#PO-1141', initials:'RB', supplier:'Rahim Brot...', date:'26 Jun', amount:'৳18,500', status:'Pending',    statusClass:'pending', avatarBg:'#BBF7D0' },
        { id:'#PO-1140', initials:'NS', supplier:'Nabil Supp...', date:'25 Jun', amount:'৳62,900', status:'In transit', statusClass:'transit', avatarBg:'#FED7AA' },
        { id:'#PO-1139', initials:'DI', supplier:'Delta Impo...', date:'24 Jun', amount:'৳9,100',  status:'Received',   statusClass:'done',    avatarBg:'#FBCFE8' },
        { id:'#PO-1138', initials:'SE', supplier:'Star Enterp...', date:'22 Jun', amount:'৳27,650', status:'Draft',     statusClass:'draft',   avatarBg:'#E9D5FF' },
        { id:'#PO-1137', initials:'AG', supplier:'Agro Globa...', date:'21 Jun', amount:'৳38,000', status:'Received',   statusClass:'done',    avatarBg:'#FEF08A' },
      ],
      vouchers: [
        { no:'#V-2241', party:'Rahim Hossen',  type:'Receipt', typeClass:'receipt', amount:'৳4,500'  },
        { no:'#V-2240', party:'Karim Traders', type:'Payment', typeClass:'payment', amount:'৳12,000' },
        { no:'#V-2239', party:'Nusrat Store',  type:'Receipt', typeClass:'receipt', amount:'৳2,800'  },
        { no:'#V-2238', party:'M/s Tamim',     type:'Journal', typeClass:'journal', amount:'৳9,150'  },
        { no:'#V-2237', party:'Delta Imports', type:'Payment', typeClass:'payment', amount:'৳6,300'  },
      ],
      cashMemos: [
        { no:'#CM-882', customer:'Walk-in',     items:3, amount:'৳1,200' },
        { no:'#CM-881', customer:'Sumaiya B.',  items:7, amount:'৳3,450' },
        { no:'#CM-880', customer:'Jahangir A.', items:2, amount:'৳7,800' },
        { no:'#CM-879', customer:'Walk-in',     items:1, amount:'৳950'   },
        { no:'#CM-878', customer:'Musa Rahman', items:5, amount:'৳4,100' },
      ],
      recentExpenses: [
        { id:'#EX-412', category:'Salary',    date:'27 Jun', amount:'৳1,20,000' },
        { id:'#EX-411', category:'Logistics', date:'26 Jun', amount:'৳34,500'   },
        { id:'#EX-410', category:'Utilities', date:'25 Jun', amount:'৳18,200'   },
        { id:'#EX-409', category:'Rent',      date:'24 Jun', amount:'৳45,000'   },
        { id:'#EX-408', category:'Packaging', date:'22 Jun', amount:'৳12,800'   },
      ],
      fxTransactions: [
        { ref:'#FX-88', currency:'USD → BDT', rate:'109.50', amount:'$2,000', type:'Gain' },
        { ref:'#FX-87', currency:'EUR → BDT', rate:'118.20', amount:'€1,500', type:'Gain' },
        { ref:'#FX-86', currency:'USD → BDT', rate:'108.80', amount:'$3,000', type:'Loss' },
        { ref:'#FX-85', currency:'GBP → BDT', rate:'138.40', amount:'£800',   type:'Gain' },
        { ref:'#FX-84', currency:'USD → BDT', rate:'109.10', amount:'$1,200', type:'Gain' },
      ],
      lowStock: [
        { item:'Rice 50kg',   wh:'W...', stock:'8 b...',  stockClass:'text-error font-weight-bold',   reorder:50  },
        { item:'Soybean oil', wh:'W...', stock:'14 ltrs', stockClass:'text-error font-weight-bold',   reorder:100 },
        { item:'Sugar 1kg',   wh:'W...', stock:'21 pcs',  stockClass:'text-warning font-weight-bold', reorder:50  },
        { item:'Salt pack',   wh:'W...', stock:'12 pcs',  stockClass:'text-warning font-weight-bold', reorder:30  },
        { item:'Lentil 1kg',  wh:'W...', stock:'6 b...',  stockClass:'text-error font-weight-bold',   reorder:40  },
        { item:'Potato 1kg',  wh:'W...', stock:'6 b...',  stockClass:'text-error font-weight-bold',   reorder:40  },
      ],
      topCustomers: [
        { initials:'KI', name:'Karim Isla...',  orders:24, spent:'৳89,645', avatarBg:'#BFDBFE' },
        { initials:'RH', name:'Rahim Ho...',    orders:22, spent:'৳76,985', avatarBg:'#BBF7D0' },
        { initials:'MR', name:'Musa Rah...',    orders:18, spent:'৳53,660', avatarBg:'#FEF08A' },
        { initials:'SB', name:'Sumaiya B...',   orders:14, spent:'৳45,690', avatarBg:'#FBCFE8' },
        { initials:'JA', name:'Jahangir...',    orders:11, spent:'৳35,698', avatarBg:'#E9D5FF' },
      ],
      ledger: [
        { party:'Karim',            type:'Customer', typeClass:'cust', debit:'৳18,000', balance:'৳18,400' },
        { party:'Tamim',            type:'Supplier', typeClass:'supp', debit:'৳44,300', balance:'৳12,000' },
        { party:'Agro Farm',        type:'Supplier', typeClass:'supp', debit:'৳38,500', balance:'৳9,500'  },
        { party:'Nusrat Dairy',     type:'Customer', typeClass:'cust', debit:'৳7,200',  balance:'৳1,800'  },
        { party:'Delta Innovation', type:'Supplier', typeClass:'supp', debit:'৳22,120', balance:'৳4,250'  },
      ],
    };
  },

  computed: {
    // ── Existing trend chart ──────────────────────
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

    // ── AREA CHART computed ───────────────────────
    areaGridY() {
      // 6 horizontal lines mapped to values 100–600
      return [12, 32, 52, 72, 92, 112];
    },
    areaDots() {
      const vals = this.areaPurchaseVals; // [170,215,190,255,295,300]
      const min = 100, max = 340, range = max - min;
      const labels = ['170k','215k','190k','255k','295k','300k'];
      return vals.map((v, i) => ({
        x: 38 + i * 43,
        y: 112 - ((v - min) / range) * 100,
        val: labels[i],
      }));
    },
    areaLinePoints() {
      return this.areaDots.map(d => `${d.x},${d.y}`).join(' ');
    },
    areaFill() {
      const d = this.areaDots;
      const last = d[d.length - 1];
      const first = d[0];
      return `M${first.x},${first.y} ` +
        d.slice(1).map(p => `L${p.x},${p.y}`).join(' ') +
        ` L${last.x},115 L${first.x},115 Z`;
    },

    // ── FUNNEL computed ───────────────────────────
    funnelConversion() {
      const first = this.funnelStages[0].value;
      const last  = this.funnelStages[this.funnelStages.length - 1].value;
      return ((last / first) * 100).toFixed(1);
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
/* ── Area chart ───────────────────────────────── */
.area-svg {
  width: 100%;
  display: block;
  overflow: visible;
}

/* ── Treemap ──────────────────────────────────── */
.treemap-wrap {
  width: 100%;
}
.treemap-row {
  display: flex;
  gap: 4px;
}
.treemap-tile {
  border-radius: 10px;
  display: flex;
  align-items: flex-end;
  padding: 10px 12px;
  min-width: 0;
  transition: opacity 0.15s;
  cursor: default;
}
.treemap-tile:hover { opacity: 0.85; }
.treemap-label {
  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1.2;
}

/* ── Funnel ───────────────────────────────────── */
.funnel-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0 4px;
}
.funnel-row {
  border-radius: 8px;
  padding: 10px 0;
  text-align: center;
  transition: opacity 0.15s;
  cursor: default;
}
.funnel-row:hover { opacity: 0.85; }
.funnel-label {
  font-size: 0.82rem;
  font-weight: 700;
  color: #1E3A5F;
}
.funnel-foot-label { font-size: 0.78rem; color: #6B7280; }
.funnel-foot-val   { font-size: 0.9rem;  font-weight: 700; color: #1D4ED8; }
</style>