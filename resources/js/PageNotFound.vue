<template>
  <div class="max-wrapper">
    <section class="max-wrapper not-found-section">

      <!-- LOGO WATERMARK -->
      <img src="/images/logo.png" alt="" class="logo-watermark" aria-hidden="true" />

      <v-container class="pa-0 ma-0" style="display: flex; flex-direction: column; align-items: center; margin: auto; position: relative; z-index: 1;">

        <!-- BRAND LOGO -->
        <div class="logo-wrap">
          <img src="/images/logo.png" alt="Company Logo" class="brand-logo-img" />
          <span class="logo-shine"></span>
        </div>

        <!-- ILLUSTRATION -->
        <div class="scene">

          <!-- floating accent icons -->
          <div class="accent-icon icon-search">
            <i class="fas fa-magnifying-glass"></i>
          </div>
          <div class="accent-icon icon-question">?</div>

          <svg class="scene-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="barGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stop-color="#16A34A" />
                <stop offset="100%" stop-color="#4ADE80" />
              </linearGradient>
              <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#F97316" />
                <stop offset="100%" stop-color="#FBBF24" />
              </linearGradient>
              <linearGradient id="lineGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#16A34A" />
                <stop offset="100%" stop-color="#F97316" />
              </linearGradient>
            </defs>

            <!-- HEXAGON BADGE -->
            <path
              class="hexagon"
              d="M350,200 L275,70.1 L125,70.1 L50,200 L125,329.9 L275,329.9 Z"
              fill="#EAF7EF"
              stroke="#16A34A"
              stroke-width="4"
            />

            <!-- CARD C: trend line (bottom-left, tilted) -->
            <g class="card card-c">
              <rect x="46" y="238" width="134" height="92" rx="14" fill="#FFFFFF" stroke="#E5E7EB" />
              <circle cx="62" cy="254" r="3.5" fill="#F97316" />
              <circle cx="74" cy="254" r="3.5" fill="#F59E0B" />
              <path
                class="trend-line"
                d="M60,306 L88,286 L108,298 L130,266 L156,254"
                fill="none"
                stroke="url(#lineGradient)"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <circle class="trend-dot" cx="60"  cy="306" r="3.5" fill="#16A34A" />
              <circle class="trend-dot" cx="88"  cy="286" r="3.5" fill="#22C55E" />
              <circle class="trend-dot" cx="108" cy="298" r="3.5" fill="#F59E0B" />
              <circle class="trend-dot" cx="130" cy="266" r="3.5" fill="#FB923C" />
              <circle class="trend-dot" cx="156" cy="254" r="4"   fill="#F97316" />
              <rect x="60" y="315" width="60" height="4" rx="2" fill="#E5E7EB" />
            </g>

            <!-- CARD B: donut / progress ring (top-right, tilted) -->
            <g class="card card-b">
              <rect x="242" y="68" width="112" height="112" rx="14" fill="#FFFFFF" stroke="#E5E7EB" />
              <circle cx="298" cy="120" r="30" fill="none" stroke="#F3F4F6" stroke-width="10" />
              <circle
                class="ring-progress"
                cx="298" cy="120" r="30" fill="none"
                stroke="url(#ringGradient)" stroke-width="10"
                stroke-linecap="round"
                transform="rotate(-90 298 120)"
              />
              <text x="298" y="125" text-anchor="middle" class="ring-text">76%</text>
              <rect x="272" y="158" width="52" height="4" rx="2" fill="#E5E7EB" />
            </g>

            <!-- ground shadow -->
            <ellipse cx="200" cy="340" rx="95" ry="10" fill="#111827" opacity="0.05" />

            <!-- CARD A: bar chart (main, centered) -->
            <g class="card card-a">
              <rect x="110" y="150" width="180" height="132" rx="16" fill="#FFFFFF" stroke="#E5E7EB" />
              <circle cx="130" cy="170" r="4" fill="#F97316" />
              <circle cx="144" cy="170" r="4" fill="#F59E0B" />
              <circle cx="158" cy="170" r="4" fill="#16A34A" />

              <rect class="bar bar1" x="128" y="222" width="16" height="34" rx="3" fill="#DCFCE7" />
              <rect class="bar bar2" x="152" y="204" width="16" height="52" rx="3" fill="#BBF7D0" />
              <rect class="bar bar3" x="176" y="188" width="16" height="68" rx="3" fill="url(#barGradient)" />
              <rect class="bar bar4" x="200" y="196" width="16" height="60" rx="3" fill="#FED7AA" />
              <rect class="bar bar5" x="224" y="212" width="16" height="44" rx="3" fill="#F97316" />

              <rect x="128" y="266" width="70" height="4" rx="2" fill="#E5E7EB" />
              <rect x="204" y="266" width="40" height="4" rx="2" fill="#E5E7EB" />
            </g>
          </svg>
        </div>

        <h1 class="not-found-title mb-2">Page not found</h1>
        <div class="mt-2 mb-8 text-center text-24 text-xs-18 not-found-sub">
          The page you're looking for doesn't exist or may have been moved.
        </div>

        <div class="d-flex ga-3 justify-center flex-wrap not-found-actions">
          <router-link to="/" class="home-btn">
            <i class="fas fa-house mr-2"></i> Go to Homepage
          </router-link>
          <button class="back-btn" @click="goBack">
            <i class="fas fa-arrow-left mr-2"></i> Go Back
          </button>
        </div>

      </v-container>
    </section>
  </div>
</template>

<script>
export default {
  methods: {
    goBack() {
      this.$router.back();
    },
  },
}
</script>

<style scoped>
.max-wrapper {
  width: 100%;
  min-height: 100vh;
}

.not-found-section {
  position: relative;
  background: #F9FAFB;
  display: flex;
  align-items: center;
  overflow: hidden;
  font-family: 'Inter', 'Roboto', sans-serif;
}

/* --- Logo watermark --- */
.logo-watermark {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 900px;
  max-width: none;
  transform: translate(-50%, -50%);
  opacity: 0.045;
  pointer-events: none;
  user-select: none;
  z-index: 0;
}

/* --- Brand logo --- */
.logo-wrap {
  position: relative;
  display: inline-block;
  overflow: hidden;
  border-radius: 6px;
  animation: logoIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

.brand-logo-img {
  height: 46px;
  display: block;
}

.logo-shine {
  position: absolute;
  top: 0;
  left: -60%;
  width: 45%;
  height: 100%;
  background: linear-gradient(115deg, transparent 0%, rgba(255, 255, 255, 0.85) 50%, transparent 100%);
  animation: shineSweep 3.2s ease-in-out 0.6s infinite;
  pointer-events: none;
}

@keyframes logoIn {
  from { opacity: 0; transform: scale(0.9); }
  to   { opacity: 1; transform: scale(1); }
}

@keyframes shineSweep {
  0%   { left: -60%; }
  55%  { left: 130%; }
  100% { left: 130%; }
}

/* --- Scene --- */
.scene {
  position: relative;
  width: 300px;
  max-width: 50vw;
  animation: fadeUp 0.6s ease-out both;
}

.scene-svg { width: 100%; height: auto; display: block; }

.hexagon {
  animation: hexBreathe 5s ease-in-out infinite;
  transform-origin: 200px 200px;
}
@keyframes hexBreathe {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.015); }
}

/* --- Cards --- */
.card {
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
}

.card-a { animation: cardInFloat 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s forwards, floatA 4s ease-in-out 0.6s infinite; }
.card-b { animation: cardInFloatB 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s forwards, floatB 4.5s ease-in-out 0.8s infinite; }
.card-c { animation: cardInFloatC 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s forwards, floatC 5s ease-in-out 1s infinite; }

@keyframes cardInFloat {
  0%   { opacity: 0; transform: scale(0.9); }
  60%  { opacity: 1; transform: scale(1); }
  100% { opacity: 1; transform: translateY(-4px); }
}
@keyframes cardInFloatB {
  0%   { opacity: 0; transform: rotate(-6deg) scale(0.9); }
  60%  { opacity: 1; transform: rotate(-6deg) scale(1); }
  100% { opacity: 1; transform: rotate(-6deg) translateY(-5px); }
}
@keyframes cardInFloatC {
  0%   { opacity: 0; transform: rotate(5deg) scale(0.9); }
  60%  { opacity: 1; transform: rotate(5deg) scale(1); }
  100% { opacity: 1; transform: rotate(5deg) translateY(-5px); }
}

@keyframes floatA {
  0%, 100% { transform: translateY(-4px); }
  50%      { transform: translateY(2px); }
}
@keyframes floatB {
  0%, 100% { transform: rotate(-6deg) translateY(-5px); }
  50%      { transform: rotate(-6deg) translateY(1px); }
}
@keyframes floatC {
  0%, 100% { transform: rotate(5deg) translateY(-5px); }
  50%      { transform: rotate(5deg) translateY(1px); }
}

/* --- Bar chart (card A) --- */
.bar {
  transform-box: fill-box;
  transform-origin: bottom;
  transform: scaleY(0);
  animation: growBar 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
.bar1 { animation-delay: 0.5s; }
.bar2 { animation-delay: 0.6s; }
.bar3 { animation-delay: 0.7s; }
.bar4 { animation-delay: 0.8s; }
.bar5 { animation-delay: 0.9s; }

@keyframes growBar {
  to { transform: scaleY(1); }
}

/* --- Progress ring (card B) --- */
.ring-progress {
  stroke-dasharray: 188.5;
  stroke-dashoffset: 188.5;
  animation: fillRing 1s ease-out 0.7s forwards;
}
@keyframes fillRing {
  to { stroke-dashoffset: 45; }
}

.ring-text {
  font-size: 15px;
  font-weight: 700;
  fill: #1E3A5F;
  opacity: 0;
  animation: fadeIn 0.4s ease-out 1.4s forwards;
}
@keyframes fadeIn {
  to { opacity: 1; }
}

/* --- Trend line (card C) --- */
.trend-line {
  stroke-dasharray: 140;
  stroke-dashoffset: 140;
  animation: drawTrend 0.9s ease-out 0.8s forwards;
}
@keyframes drawTrend {
  to { stroke-dashoffset: 0; }
}

.trend-dot {
  opacity: 0;
  animation: dotIn 0.25s ease-out forwards;
}
.trend-dot:nth-of-type(1) { animation-delay: 0.85s; }
.trend-dot:nth-of-type(2) { animation-delay: 0.98s; }
.trend-dot:nth-of-type(3) { animation-delay: 1.11s; }
.trend-dot:nth-of-type(4) { animation-delay: 1.24s; }
.trend-dot:nth-of-type(5) { animation-delay: 1.37s; }
@keyframes dotIn {
  to { opacity: 1; }
}

/* --- Floating accent icons --- */
.accent-icon {
  position: absolute;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #fff;
  border: 1px solid #E5E7EB;
  box-shadow: 0 4px 10px rgba(17, 24, 39, 0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  font-weight: 800;
  animation: iconFloat 3s ease-in-out infinite;
}
.icon-search   { top: 6%;  left: 2%;  color: #16A34A; animation-delay: 0s; }
.icon-question { bottom: 4%; right: 4%; color: #F97316; font-size: 1rem; animation-delay: 0.5s; }

@keyframes iconFloat {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-8px); }
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* --- Text --- */
.not-found-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
  text-align: center;
  animation: fadeUp 0.6s ease-out 0.1s both;
}

.not-found-sub {
  font-size: 0.92rem !important;
  color: #6B7280;
  line-height: 1.6;
  max-width: 440px;
  animation: fadeUp 0.6s ease-out 0.2s both;
}

.not-found-actions {
  animation: fadeUp 0.6s ease-out 0.3s both;
}

/* --- Buttons --- */
.home-btn {
  display: inline-flex;
  align-items: center;
  background: #F97316;
  color: #fff !important;
  font-weight: 600;
  height: 44px;
  text-decoration: none;
  padding: 0 22px;
  border-radius: 8px;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}
.home-btn:hover {
  background: #EA580C;
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(249, 115, 22, 0.28);
}

.back-btn {
  display: inline-flex;
  align-items: center;
  background: #fff;
  border: 1px solid #E5E7EB;
  color: #1E3A5F;
  font-weight: 600;
  height: 44px;
  padding: 0 22px;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}
.back-btn:hover {
  background: #F3F4F6;
  transform: translateY(-2px);
  box-shadow: 0 6px 14px rgba(17, 24, 39, 0.08);
}

@media (prefers-reduced-motion: reduce) {
  .scene, .hexagon, .card, .card-a, .card-b, .card-c,
  .bar, .ring-progress, .ring-text, .trend-line, .trend-dot, .accent-icon,
  .logo-wrap, .logo-shine,
  .not-found-title, .not-found-sub, .not-found-actions {
    animation: none !important;
    opacity: 1 !important;
  }
  .bar { transform: scaleY(1); }
  .ring-progress { stroke-dashoffset: 45; }
  .trend-line { stroke-dashoffset: 0; }
  .logo-shine { display: none; }
}
</style>