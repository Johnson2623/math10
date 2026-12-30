/* ==========================================================================
   高中自然核心概念互動圖解（物理 6 單元 ＋ 化學 6 單元 ＝ 12 單元離線 SVG 模擬）
   Pure client-side SVG generator with interactive parameter sliders, live formulas,
   GSAT / AST exam traps, and 1-click "Send to Gemini" bridge.
   ========================================================================== */
(function () {
  'use strict';

  const deg2rad = (d) => (d * Math.PI) / 180;
  const fmt = (n, digits = 2) => {
    if (!Number.isFinite(n)) return '—';
    return Number(n.toFixed(digits)).toString();
  };

  const SH_SCIENCE_UNITS = [
    // ======================== 物理 6 單元 ========================
    {
      id: 'phy_incline',
      subject: 'physics',
      subjectLabel: '物理・力學',
      grade: 11,
      title: '斜面受力分解與摩擦力',
      summary: '重力 mg 分解為沿斜面下滑分力 mg sinθ 與垂直斜面分力 mg cosθ；正向力 N = mg cosθ，動摩擦力 f_k = μ_k N',
      misconception: '正向力 N 等於 mg cosθ，絕不是 mg！若下滑分力 mg sinθ ≤ 最大靜摩擦力 μ_s N，木塊保持靜止，此時靜摩擦力等於 mg sinθ 而非 μ_s N！',
      params: [
        { key: 'p1', label: '斜面傾角 θ（度）', min: 15, max: 60, step: 1, def: 37, unit: '°' },
        { key: 'p2', label: '摩擦係數 μ（×0.01）', min: 0, max: 80, step: 5, def: 25, unit: '%' },
      ],
      render(p1, p2) {
        const theta = p1;
        const mu = p2 / 100;
        const g = 10;
        const m = 5;
        const rad = deg2rad(theta);
        const mg = m * g;
        const fDown = mg * Math.sin(rad);
        const N = mg * Math.cos(rad);
        const fMax = mu * N;
        const sliding = fDown > fMax + 1e-6;
        const fActual = sliding ? fMax : fDown;
        const acc = sliding ? (fDown - fMax) / m : 0;

        // Triangle geometry
        const baseX = 70;
        const baseY = 235;
        const slopeLen = 300;
        const topX = baseX + slopeLen * Math.cos(rad);
        const topY = baseY - slopeLen * Math.sin(rad);

        // Block center at 55% up slope
        const midX = baseX + slopeLen * 0.55 * Math.cos(rad);
        const midY = baseY - slopeLen * 0.55 * Math.sin(rad);
        const nx = -Math.sin(rad);
        const ny = -Math.cos(rad);
        const bx = midX + nx * 18;
        const by = midY + ny * 18;

        const scale = 1.65;
        const mgEndY = by + mg * scale;
        const nEndX = bx + nx * N * scale;
        const nEndY = by + ny * N * scale;
        const downX = bx - Math.cos(rad) * fDown * scale;
        const downY = by + Math.sin(rad) * fDown * scale;
        const fricX = bx + Math.cos(rad) * fActual * scale;
        const fricY = by - Math.sin(rad) * fActual * scale;

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 270" role="img" aria-label="斜面受力分解互動圖">
          <defs>
            <marker id="arrB" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#2563eb"/></marker>
            <marker id="arrO" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#ea580c"/></marker>
            <marker id="arrG" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#16a34a"/></marker>
            <marker id="arrR" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#dc2626"/></marker>
          </defs>
          <rect x="0" y="0" width="560" height="270" rx="12" fill="#f8fafc"/>
          <polygon points="${baseX},${baseY} ${topX.toFixed(1)},${baseY} ${topX.toFixed(1)},${topY.toFixed(1)}" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
          <line x1="40" y1="${baseY}" x2="410" y2="${baseY}" stroke="#475569" stroke-width="2.5"/>
          <text x="${baseX + 34}" y="${baseY - 10}" font-size="13" font-weight="700" fill="#334155">θ = ${theta}°</text>
          <g transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${-theta})">
            <rect x="-24" y="-16" width="48" height="32" rx="5" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
            <text x="0" y="5" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">5 kg</text>
          </g>
          <line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${Math.min(258, mgEndY).toFixed(1)}" stroke="#2563eb" stroke-width="3" marker-end="url(#arrB)"/>
          <text x="${(bx + 8).toFixed(1)}" y="${Math.min(254, mgEndY - 4).toFixed(1)}" font-size="12" font-weight="700" fill="#1d4ed8">mg = 50N</text>
          <line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${nEndX.toFixed(1)}" y2="${nEndY.toFixed(1)}" stroke="#16a34a" stroke-width="3" marker-end="url(#arrG)"/>
          <text x="${(nEndX - 16).toFixed(1)}" y="${Math.max(18, nEndY - 6).toFixed(1)}" font-size="12" font-weight="700" fill="#15803d">N = ${fmt(N, 1)}N</text>
          <line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${downX.toFixed(1)}" y2="${downY.toFixed(1)}" stroke="#ea580c" stroke-width="3" marker-end="url(#arrO)"/>
          <text x="${(downX - 58).toFixed(1)}" y="${(downY + 14).toFixed(1)}" font-size="12" font-weight="700" fill="#c2410c">mg sinθ=${fmt(fDown, 1)}N</text>
          ${fActual > 0.2 ? `<line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${fricX.toFixed(1)}" y2="${fricY.toFixed(1)}" stroke="#dc2626" stroke-width="3" marker-end="url(#arrR)"/>
          <text x="${(fricX + 6).toFixed(1)}" y="${(fricY - 4).toFixed(1)}" font-size="12" font-weight="700" fill="#b91c1c">f=${fmt(fActual, 1)}N</text>` : ''}
          <rect x="392" y="16" width="154" height="140" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="404" y="38" font-size="13" font-weight="700" fill="#0f172a">即時受力分析 (m=5kg)</text>
          <text x="404" y="60" font-size="12" fill="#1d4ed8">mg = 50 N (g=10)</text>
          <text x="404" y="80" font-size="12" fill="#c2410c">下滑力 = ${fmt(fDown, 1)} N</text>
          <text x="404" y="100" font-size="12" fill="#15803d">正向力 N = ${fmt(N, 1)} N</text>
          <text x="404" y="120" font-size="12" fill="#b91c1c">最大摩擦 = ${fmt(fMax, 1)} N</text>
          <text x="404" y="143" font-size="13" font-weight="700" fill="${sliding ? '#dc2626' : '#16a34a'}">${sliding ? `加速下滑 a=${fmt(acc, 2)} m/s²` : '靜止不動 (a = 0)'}</text>
        </svg>`;

        return {
          svg,
          readout: `θ=${theta}°、μ=${fmt(mu, 2)}｜mg sinθ = ${fmt(fDown, 1)} N，N = ${fmt(N, 1)} N，f = ${fmt(fActual, 1)} N → ${sliding ? `加速下滑 a = ${fmt(acc, 2)} m/s²` : '合力為 0（靜止）'}`,
        };
      },
    },
    {
      id: 'phy_projectile',
      subject: 'physics',
      subjectLabel: '物理・運動學',
      grade: 11,
      title: '斜向拋射運動軌跡與射程',
      summary: '水平等速 vₓ = v₀ cosθ、鉛直等加速度 vᵧ = v₀ sinθ - gt；水平射程 R = v₀² sin(2θ)/g，45° 時射程最大',
      misconception: '到達最高點時「速度不是 0」！鉛直速度 vᵧ = 0，但水平速度 vₓ = v₀ cosθ 仍存在，且全程加速度恆為向下 g！',
      params: [
        { key: 'p1', label: '初速 v₀（m/s）', min: 10, max: 35, step: 1, def: 20, unit: ' m/s' },
        { key: 'p2', label: '拋射仰角 θ（度）', min: 15, max: 75, step: 5, def: 45, unit: '°' },
      ],
      render(p1, p2) {
        const v0 = p1;
        const theta = p2;
        const g = 10;
        const rad = deg2rad(theta);
        const vx = v0 * Math.cos(rad);
        const vy = v0 * Math.sin(rad);
        const T = (2 * vy) / g;
        const H = (vy * vy) / (2 * g);
        const R = (v0 * v0 * Math.sin(2 * rad)) / g;

        const ox = 48;
        const oy = 228;
        const maxRangeScale = 125;
        const scaleX = 330 / maxRangeScale;
        const scaleY = 175 / 65;

        const pts = [];
        for (let i = 0; i <= 32; i++) {
          const t = (T * i) / 32;
          const x = vx * t;
          const y = vy * t - 0.5 * g * t * t;
          pts.push(`${(ox + x * scaleX).toFixed(1)},${(oy - y * scaleY).toFixed(1)}`);
        }
        const apexX = ox + (R / 2) * scaleX;
        const apexY = oy - H * scaleY;
        const landX = ox + R * scaleX;

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 270" role="img" aria-label="斜向拋射軌跡圖">
          <rect x="0" y="0" width="560" height="270" rx="12" fill="#f8fafc"/>
          <line x1="36" y1="${oy}" x2="395" y2="${oy}" stroke="#475569" stroke-width="2"/>
          <line x1="${ox}" y1="24" x2="${ox}" y2="${oy + 10}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>
          <polyline points="${pts.join(' ')}" fill="none" stroke="#2563eb" stroke-width="3.2"/>
          <circle cx="${ox}" cy="${oy}" r="5" fill="#0f172a"/>
          <circle cx="${apexX.toFixed(1)}" cy="${apexY.toFixed(1)}" r="5.5" fill="#ea580c"/>
          <line x1="${apexX.toFixed(1)}" y1="${apexY.toFixed(1)}" x2="${(apexX + 36).toFixed(1)}" y2="${apexY.toFixed(1)}" stroke="#16a34a" stroke-width="2.5"/>
          <text x="${(apexX + 6).toFixed(1)}" y="${Math.max(18, apexY - 10).toFixed(1)}" font-size="11.5" font-weight="700" fill="#c2410c">最高點 H=${fmt(H, 1)}m (v=vₓ≠0)</text>
          <circle cx="${landX.toFixed(1)}" cy="${oy}" r="5" fill="#16a34a"/>
          <text x="${Math.min(345, landX - 24).toFixed(1)}" y="${oy + 18}" font-size="12" font-weight="700" fill="#15803d">R = ${fmt(R, 1)} m</text>
          <rect x="404" y="18" width="142" height="156" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="415" y="40" font-size="13" font-weight="700" fill="#0f172a">拋射數據 (g=10)</text>
          <text x="415" y="63" font-size="12" fill="#2563eb">vₓ = ${fmt(vx, 1)} m/s</text>
          <text x="415" y="84" font-size="12" fill="#ea580c">vᵧ₀ = ${fmt(vy, 1)} m/s</text>
          <text x="415" y="106" font-size="12" fill="#334155">滯空 T = ${fmt(T, 2)} s</text>
          <text x="415" y="128" font-size="12" fill="#c2410c">最大高 H = ${fmt(H, 1)} m</text>
          <text x="415" y="150" font-size="12.5" font-weight="700" fill="#15803d">射程 R = ${fmt(R, 1)} m</text>
        </svg>`;

        return {
          svg,
          readout: `v₀=${v0} m/s、θ=${theta}°｜滯空 T=${fmt(T, 2)}s，最大高度 H=${fmt(H, 1)}m，水平射程 R=${fmt(R, 1)}m（互餘角 θ 與 90°-θ 射程相同！）`,
        };
      },
    },
    {
      id: 'phy_shm',
      subject: 'physics',
      subjectLabel: '物理・振動',
      grade: 11,
      title: '簡諧運動（SHM）與參考圓投影',
      summary: 'x = A cos(ωt)、v = -Aω sin(ωt)、a = -ω²x；回復力與加速度恆指向平衡點且與位移成正比',
      misconception: '平衡點 (x = 0) 時「速率最大、加速度為 0」；兩端點 (x = ±A) 時「速度為 0、加速度量值最大」！',
      params: [
        { key: 'p1', label: '相位角 φ = ωt（度）', min: 0, max: 360, step: 15, def: 60, unit: '°' },
        { key: 'p2', label: '振幅 A（cm）', min: 4, max: 12, step: 1, def: 8, unit: ' cm' },
      ],
      render(p1, p2) {
        const deg = p1;
        const A = p2;
        const omega = 2; // rad/s
        const rad = deg2rad(deg);
        const xVal = A * Math.cos(rad);
        const vVal = -A * omega * Math.sin(rad);
        const aVal = -omega * omega * xVal;

        const cx = 115;
        const cy = 128;
        const r = 42 + (A - 4) * 4.5;
        const px = cx + r * Math.cos(rad);
        const py = cy - r * Math.sin(rad);

        // Cosine wave right side
        const wx0 = 235;
        const wy0 = 128;
        const wLen = 295;
        const wavePts = [];
        for (let i = 0; i <= 48; i++) {
          const ang = (i / 48) * Math.PI * 2;
          wavePts.push(`${(wx0 + (i / 48) * wLen).toFixed(1)},${(wy0 - r * Math.cos(ang)).toFixed(1)}`);
        }
        const curWX = wx0 + (deg / 360) * wLen;
        const curWY = wy0 - r * Math.cos(rad);

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 270" role="img" aria-label="簡諧運動與參考圓圖">
          <rect x="0" y="0" width="560" height="270" rx="12" fill="#f8fafc"/>
          <circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
          <line x1="${cx - r - 12}" y1="${cy}" x2="${cx + r + 12}" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>
          <line x1="${cx}" y1="${cy - r - 12}" x2="${cx}" y2="${cy + r + 12}" stroke="#94a3b8" stroke-width="1.5"/>
          <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#2563eb" stroke-width="2.5"/>
          <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${cy}" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="4 3"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5.5" fill="#2563eb"/>
          <circle cx="${px.toFixed(1)}" cy="${cy}" r="6" fill="#ea580c"/>
          <text x="${cx}" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">參考圓投影 (x = A cosφ)</text>
          <line x1="${wx0}" y1="${wy0}" x2="${wx0 + wLen + 10}" y2="${wy0}" stroke="#64748b" stroke-width="1.6"/>
          <polyline points="${wavePts.join(' ')}" fill="none" stroke="#16a34a" stroke-width="2.6"/>
          <circle cx="${curWX.toFixed(1)}" cy="${curWY.toFixed(1)}" r="6" fill="#dc2626"/>
          <text x="${wx0}" y="28" font-size="12.5" font-weight="700" fill="#15803d">位移-時間波形 x(t) = ${A} cos(2t)</text>
          <text x="${wx0}" y="246" font-size="12.5" font-weight="700" fill="#0f172a">x=${fmt(xVal, 1)} cm ｜ v=${fmt(vVal, 1)} cm/s ｜ a=${fmt(aVal, 1)} cm/s²</text>
        </svg>`;

        return {
          svg,
          readout: `ω=2 rad/s、A=${A} cm、φ=${deg}°｜位移 x=${fmt(xVal, 1)}、速度 v=${fmt(vVal, 1)}、加速度 a=-ω²x=${fmt(aVal, 1)}`,
        };
      },
    },
    {
      id: 'phy_circuit',
      subject: 'physics',
      subjectLabel: '物理・電學',
      grade: 12,
      title: '並聯電路、歐姆定律與電功率',
      summary: '並聯電阻各支路電壓相同 V，等效電阻 1/R_eq = 1/R₁ + 1/R₂（越並越小！）；支路電流 Iᵢ = V/Rᵢ，電功率 P = IV = V²/R',
      misconception: '並聯越多電阻，總電阻反而「變小」、總電流「變大」；電阻越小的支路分到越多電流、消耗功率越大（P = V²/R）！',
      params: [
        { key: 'p1', label: '電阻 R₁（Ω）', min: 2, max: 12, step: 1, def: 4, unit: ' Ω' },
        { key: 'p2', label: '電阻 R₂（Ω）', min: 2, max: 12, step: 1, def: 6, unit: ' Ω' },
      ],
      render(p1, p2) {
        const V = 12;
        const R1 = p1;
        const R2 = p2;
        const Req = (R1 * R2) / (R1 + R2);
        const I1 = V / R1;
        const I2 = V / R2;
        const Itot = I1 + I2;
        const P1 = V * I1;
        const P2 = V * I2;

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 270" role="img" aria-label="並聯電路與歐姆定律圖">
          <rect x="0" y="0" width="560" height="270" rx="12" fill="#f8fafc"/>
          <path d="M75,65 L75,210 L355,210 L355,65 Z" fill="none" stroke="#334155" stroke-width="2.5"/>
          <line x1="175" y1="65" x2="175" y2="210" stroke="#2563eb" stroke-width="2.5"/>
          <line x1="285" y1="65" x2="285" y2="210" stroke="#ea580c" stroke-width="2.5"/>
          <rect x="44" y="114" width="62" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="75" y="141" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">12 V</text>
          <rect x="145" y="114" width="60" height="44" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="175" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">R₁=${R1}Ω</text>
          <text x="175" y="151" text-anchor="middle" font-size="11" fill="#1d4ed8">I₁=${fmt(I1, 2)}A</text>
          <rect x="255" y="114" width="60" height="44" rx="7" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
          <text x="285" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">R₂=${R2}Ω</text>
          <text x="285" y="151" text-anchor="middle" font-size="11" fill="#c2410c">I₂=${fmt(I2, 2)}A</text>
          <text x="125" y="54" font-size="12.5" font-weight="700" fill="#16a34a">總電流 I = ${fmt(Itot, 2)} A →</text>
          <rect x="385" y="24" width="160" height="190" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="398" y="48" font-size="13" font-weight="700" fill="#0f172a">並聯電路計算</text>
          <text x="398" y="74" font-size="12" fill="#334155">等效 R_eq = ${fmt(Req, 2)} Ω</text>
          <text x="398" y="96" font-size="12" fill="#15803d">總電流 I = ${fmt(Itot, 2)} A</text>
          <text x="398" y="122" font-size="12" fill="#1d4ed8">P₁ = ${fmt(P1, 1)} W</text>
          <text x="398" y="144" font-size="12" fill="#c2410c">P₂ = ${fmt(P2, 1)} W</text>
          <text x="398" y="172" font-size="12.5" font-weight="700" fill="#0f172a">總功率 = ${fmt(P1 + P2, 1)} W</text>
          <text x="398" y="196" font-size="11" fill="#64748b">提示：R 越小，功率越大</text>
        </svg>`;

        return {
          svg,
          readout: `V=12V、R₁=${R1}Ω ∥ R₂=${R2}Ω｜R_eq=${fmt(Req, 2)}Ω，I₁=${fmt(I1, 2)}A，I₂=${fmt(I2, 2)}A，總電流=${fmt(Itot, 2)}A，總功率=${fmt(P1 + P2, 1)}W`,
        };
      },
    },
    {
      id: 'phy_refraction',
      subject: 'physics',
      subjectLabel: '物理・光學',
      grade: 12,
      title: '司乃耳折射定律與全反射（TIR）',
      summary: 'n₁ sinθ₁ = n₂ sinθ₂；光由光密（n₁ 高）射向光疏（n₂ 低）且入射角大於臨界角 θ_c = arcsin(n₂/n₁) 時發生全反射',
      misconception: '入射角與折射角都是光線與「法線（垂直介面）」的夾角，不是與介面的夾角！且全反射只發生在「密→疏」（n₁ > n₂）！',
      params: [
        { key: 'p1', label: '入射角 θ₁（度）', min: 10, max: 75, step: 1, def: 40, unit: '°' },
        { key: 'p2', label: '介質1折射率 n₁（×0.1）', min: 12, max: 20, step: 1, def: 15, unit: '' },
      ],
      render(p1, p2) {
        const theta1 = p1;
        const n1 = p2 / 10;
        const n2 = 1.0; // Air
        const sinCrit = n2 / n1;
        const critDeg = (Math.asin(Math.min(1, sinCrit)) * 180) / Math.PI;
        const sin2 = (n1 * Math.sin(deg2rad(theta1))) / n2;
        const isTIR = sin2 > 1;
        const theta2 = isTIR ? null : (Math.asin(sin2) * 180) / Math.PI;

        const cx = 210;
        const cy = 138;
        const len = 112;
        const r1 = deg2rad(theta1);
        const ix = cx - len * Math.sin(r1);
        const iy = cy + len * Math.cos(r1);
        const rx = cx + len * Math.sin(r1);
        const ry = cy + len * Math.cos(r1);

        let outRay = '';
        if (!isTIR) {
          const r2 = deg2rad(theta2);
          const tx = cx + len * Math.sin(r2);
          const ty = cy - len * Math.cos(r2);
          outRay = `<line x1="${cx}" y1="${cy}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="#16a34a" stroke-width="3.2"/>
            <text x="${(tx + 6).toFixed(1)}" y="${Math.max(22, ty + 4).toFixed(1)}" font-size="12" font-weight="700" fill="#15803d">折射角 θ₂=${fmt(theta2, 1)}°</text>`;
        } else {
          outRay = `<text x="${cx + 16}" y="76" font-size="14" font-weight="700" fill="#dc2626">⚡ 發生全反射 (TIR)！</text>
            <text x="${cx + 16}" y="98" font-size="12" fill="#991b1b">θ₁ (${theta1}°) &gt; 臨界角 θ_c (${fmt(critDeg, 1)}°)</text>`;
        }

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 270" role="img" aria-label="光線折射與全反射互動圖">
          <rect x="0" y="0" width="560" height="${cy}" fill="#f8fafc"/>
          <rect x="0" y="${cy}" width="560" height="${270 - cy}" fill="#e0f2fe"/>
          <line x1="0" y1="${cy}" x2="560" y2="${cy}" stroke="#0284c7" stroke-width="2"/>
          <line x1="${cx}" y1="16" x2="${cx}" y2="254" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
          <text x="16" y="30" font-size="12" font-weight="700" fill="#475569">空氣 (光疏 n₂ = 1.0)</text>
          <text x="16" y="${cy + 22}" font-size="12" font-weight="700" fill="#0369a1">玻璃／水 (光密 n₁ = ${fmt(n1, 1)})</text>
          <line x1="${ix.toFixed(1)}" y1="${iy.toFixed(1)}" x2="${cx}" y2="${cy}" stroke="#2563eb" stroke-width="3.2"/>
          <line x1="${cx}" y1="${cy}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="${isTIR ? '#dc2626' : '#94a3b8'}" stroke-width="${isTIR ? 3.5 : 1.8}" stroke-dasharray="${isTIR ? '' : '4 3'}"/>
          ${outRay}
          <text x="${Math.max(14, ix - 46).toFixed(1)}" y="${Math.min(256, iy + 4).toFixed(1)}" font-size="12" font-weight="700" fill="#1d4ed8">入射 θ₁=${theta1}°</text>
          <rect x="392" y="18" width="154" height="104" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="404" y="42" font-size="12.5" font-weight="700" fill="#0f172a">司乃耳定律</text>
          <text x="404" y="64" font-size="12" fill="#334155">n₁ = ${fmt(n1, 1)} → n₂ = 1.0</text>
          <text x="404" y="86" font-size="12" fill="#dc2626">臨界角 θ_c = ${fmt(critDeg, 1)}°</text>
          <text x="404" y="108" font-size="12" font-weight="700" fill="${isTIR ? '#dc2626' : '#15803d'}">${isTIR ? '全反射（無折射）' : `折射 θ₂ = ${fmt(theta2, 1)}°`}</text>
        </svg>`;

        return {
          svg,
          readout: `n₁=${fmt(n1, 1)} → 空氣 n₂=1.0｜臨界角 θ_c = ${fmt(critDeg, 1)}°｜入射角 θ₁=${theta1}° → ${isTIR ? '超過臨界角，發生全反射！' : `折射角 θ₂ = ${fmt(theta2, 1)}°`}`,
        };
      },
    },
    {
      id: 'phy_wave',
      subject: 'physics',
      subjectLabel: '物理・波動光學',
      grade: 12,
      title: '楊氏雙狹縫干涉條紋間距',
      summary: '相鄰亮紋間距 Δy = Lλ / d（波長 λ 越長、螢幕距離 L 越遠，條紋越寬；狹縫間距 d 越大，條紋越密）',
      misconception: '把整個雙狹縫實驗浸入水中時，光頻率 f 不變但波長變短 λ\' = λ/n，因此干涉條紋間距 Δy 會「變窄（變密）」！',
      params: [
        { key: 'p1', label: '光波長 λ（nm）', min: 400, max: 700, step: 20, def: 540, unit: ' nm' },
        { key: 'p2', label: '狹縫間距 d（×0.1 mm）', min: 2, max: 10, step: 1, def: 4, unit: '' },
      ],
      render(p1, p2) {
        const lambdaNm = p1;
        const dMm = p2 * 0.1;
        const L = 1.0; // 1.0 m
        const dyMm = ((L * (lambdaNm * 1e-9)) / (dMm * 1e-3)) * 1e3; // mm

        // Wavelength to rough RGB color
        let color = '#22c55e';
        if (lambdaNm < 450) color = '#6366f1';
        else if (lambdaNm < 500) color = '#0ea5e9';
        else if (lambdaNm < 570) color = '#22c55e';
        else if (lambdaNm < 610) color = '#eab308';
        else color = '#ef4444';

        const spacingPx = Math.max(12, Math.min(48, dyMm * 16));
        const cy = 135;
        let fringes = '';
        for (let k = -5; k <= 5; k++) {
          const y = cy + k * spacingPx;
          if (y < 24 || y > 246) continue;
          const opacity = Math.max(0.25, 1 - Math.abs(k) * 0.13);
          fringes += `<rect x="332" y="${(y - spacingPx * 0.28).toFixed(1)}" width="32" height="${(spacingPx * 0.56).toFixed(1)}" rx="4" fill="${color}" fill-opacity="${opacity.toFixed(2)}"/>`;
        }
        const slitHalf = 10 + p2 * 2.2;

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 270" role="img" aria-label="雙狹縫干涉條紋模擬圖">
          <rect x="0" y="0" width="560" height="270" rx="12" fill="#0f172a"/>
          <line x1="115" y1="22" x2="115" y2="${cy - slitHalf - 6}" stroke="#cbd5e1" stroke-width="5"/>
          <line x1="115" y1="${cy - slitHalf + 6}" x2="115" y2="${cy + slitHalf - 6}" stroke="#cbd5e1" stroke-width="5"/>
          <line x1="115" y1="${cy + slitHalf + 6}" x2="115" y2="248" stroke="#cbd5e1" stroke-width="5"/>
          <line x1="35" y1="${cy}" x2="108" y2="${cy}" stroke="${color}" stroke-width="4"/>
          <line x1="118" y1="${cy - slitHalf}" x2="332" y2="${cy}" stroke="${color}" stroke-width="1.5" stroke-dasharray="4 3" stroke-opacity="0.7"/>
          <line x1="118" y1="${cy + slitHalf}" x2="332" y2="${cy}" stroke="${color}" stroke-width="1.5" stroke-dasharray="4 3" stroke-opacity="0.7"/>
          <line x1="118" y1="${cy - slitHalf}" x2="332" y2="${cy - spacingPx}" stroke="${color}" stroke-width="1.2" stroke-dasharray="3 3" stroke-opacity="0.5"/>
          <line x1="118" y1="${cy + slitHalf}" x2="332" y2="${cy - spacingPx}" stroke="${color}" stroke-width="1.2" stroke-dasharray="3 3" stroke-opacity="0.5"/>
          <rect x="330" y="20" width="36" height="230" rx="6" fill="#1e293b" stroke="#475569"/>
          ${fringes}
          <text x="58" y="42" font-size="12" font-weight="700" fill="#e2e8f0">雙狹縫 d=${fmt(dMm, 1)}mm</text>
          <text x="315" y="14" font-size="11.5" fill="#cbd5e1">螢幕 (L=1m)</text>
          <rect x="386" y="24" width="160" height="156" rx="10" fill="#1e293b" stroke="#475569"/>
          <text x="398" y="48" font-size="13" font-weight="700" fill="#f8fafc">干涉間距 Δy=Lλ/d</text>
          <text x="398" y="74" font-size="12" fill="${color}">波長 λ = ${lambdaNm} nm</text>
          <text x="398" y="96" font-size="12" fill="#cbd5e1">縫距 d = ${fmt(dMm, 1)} mm</text>
          <text x="398" y="118" font-size="12" fill="#cbd5e1">屏距 L = 1.0 m</text>
          <text x="398" y="146" font-size="14" font-weight="700" fill="#38bdf8">Δy = ${fmt(dyMm, 2)} mm</text>
          <text x="398" y="168" font-size="11" fill="#94a3b8">紅光最寬、紫光最密</text>
        </svg>`;

        return {
          svg,
          readout: `λ=${lambdaNm} nm、d=${fmt(dMm, 1)} mm、L=1.0 m｜亮紋間距 Δy = Lλ/d = ${fmt(dyMm, 2)} mm（λ 與 Δy 正比、d 與 Δy 反比）`,
        };
      },
    },

    // ======================== 化學 6 單元 ========================
    {
      id: 'chem_titration',
      subject: 'chemistry',
      subjectLabel: '化學・酸鹼',
      grade: 11,
      title: '酸鹼滴定 pH 曲線與當量點',
      summary: '強酸滴強鹼當量點 pH = 7；弱酸滴強鹼因共軛鹼水解，當量點 pH > 7（選酚酞），半當量點 pH = pKa 具緩衝能力',
      misconception: '滴定前在錐形瓶內加入蒸餾水稀釋，酸的莫耳數不變，達當量點所需的強鹼體積「完全不變」！',
      params: [
        { key: 'p1', label: '加入 0.1M NaOH 體積（mL）', min: 0, max: 50, step: 1, def: 25, unit: ' mL' },
        { key: 'p2', label: '酸種類（0=強酸HCl / 1=弱酸CH₃COOH）', min: 0, max: 1, step: 1, def: 1, unit: '' },
      ],
      render(p1, p2) {
        const vBase = p1;
        const isWeak = p2 === 1;
        const vEq = 25;
        const calcPH = (v) => {
          if (!isWeak) {
            if (v < vEq - 0.05) return -Math.log10((0.1 * (vEq - v)) / (25 + v));
            if (v > vEq + 0.05) return 14 + Math.log10((0.1 * (v - vEq)) / (25 + v));
            return 7.0;
          }
          // Weak acid pKa = 4.76
          if (v === 0) return 2.88;
          if (v < vEq - 0.05) return Math.min(7.8, 4.76 + Math.log10(v / (vEq - v)));
          if (Math.abs(v - vEq) <= 0.05) return 8.72;
          return 14 + Math.log10((0.1 * (v - vEq)) / (25 + v));
        };

        const ox = 56;
        const oy = 232;
        const w = 310;
        const h = 196;
        const pts = [];
        for (let v = 0; v <= 50; v += 1) {
          const ph = Math.max(0.5, Math.min(13.5, calcPH(v)));
          pts.push(`${(ox + (v / 50) * w).toFixed(1)},${(oy - (ph / 14) * h).toFixed(1)}`);
        }
        const curPH = calcPH(vBase);
        const curX = ox + (vBase / 50) * w;
        const curY = oy - (Math.max(0.5, Math.min(13.5, curPH)) / 14) * h;
        const eqY = oy - ((isWeak ? 8.72 : 7.0) / 14) * h;

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 270" role="img" aria-label="酸鹼滴定pH曲線">
          <rect x="0" y="0" width="560" height="270" rx="12" fill="#f8fafc"/>
          <line x1="${ox}" y1="26" x2="${ox}" y2="${oy}" stroke="#475569" stroke-width="2"/>
          <line x1="${ox}" y1="${oy}" x2="${ox + w + 12}" y2="${oy}" stroke="#475569" stroke-width="2"/>
          <line x1="${ox}" y1="${(oy - 0.5 * h).toFixed(1)}" x2="${ox + w}" y2="${(oy - 0.5 * h).toFixed(1)}" stroke="#cbd5e1" stroke-dasharray="4 4"/>
          <text x="16" y="${(oy - 0.5 * h + 4).toFixed(1)}" font-size="11" fill="#64748b">pH=7</text>
          <text x="16" y="34" font-size="11" fill="#64748b">pH=14</text>
          <text x="${ox + w / 2 - 42}" y="255" font-size="11.5" font-weight="700" fill="#334155">NaOH 體積 V (mL)</text>
          <polyline points="${pts.join(' ')}" fill="none" stroke="${isWeak ? '#7c3aed' : '#2563eb'}" stroke-width="3"/>
          <circle cx="${(ox + 0.5 * w).toFixed(1)}" cy="${eqY.toFixed(1)}" r="5" fill="#16a34a"/>
          <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="6.5" fill="#ea580c" stroke="#fff" stroke-width="2"/>
          <rect x="388" y="22" width="158" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="400" y="45" font-size="13" font-weight="700" fill="#0f172a">${isWeak ? '弱酸 CH₃COOH' : '強酸 HCl'}</text>
          <text x="400" y="68" font-size="12" fill="#334155">25mL 0.1M 酸液</text>
          <text x="400" y="92" font-size="12" fill="#ea580c">已滴 NaOH = ${vBase} mL</text>
          <text x="400" y="116" font-size="14" font-weight="700" fill="#1d4ed8">目前 pH = ${fmt(curPH, 2)}</text>
          <text x="400" y="142" font-size="12" fill="#15803d">當量點 pH = ${isWeak ? '8.72 (>7)' : '7.00'}</text>
          <text x="400" y="164" font-size="11.5" fill="#64748b">建議指示劑：${isWeak ? '酚酞 (8.2~10)' : '溴瑞香草酚藍/酚酞'}</text>
          <text x="400" y="186" font-size="11" fill="#7c3aed">${isWeak ? '12.5mL 為半當量緩衝區' : '當量點垂直跳躍劇烈'}</text>
        </svg>`;

        return {
          svg,
          readout: `${isWeak ? '弱酸 CH₃COOH' : '強酸 HCl'}（25mL 0.1M）＋ 0.1M NaOH ${vBase} mL｜目前 pH = ${fmt(curPH, 2)}｜當量點於 25mL（pH = ${isWeak ? '8.72，鹼性' : '7.00，中性'}）`,
        };
      },
    },
    {
      id: 'chem_equilibrium',
      subject: 'chemistry',
      subjectLabel: '化學・平衡',
      grade: 11,
      title: '勒沙特列原理與化學平衡移動',
      summary: '以哈伯法 N₂(g) + 3H₂(g) ⇌ 2NH₃(g) + 熱量（放熱、氣體係數 4→2）為例：加壓向右移、升溫向左移；只有溫度改變平衡常數 K',
      misconception: '加入催化劑只會「同等加快正逆反應速率、縮短達平衡時間」，絕不會改變平衡移動方向或平衡常數 K！',
      params: [
        { key: 'p1', label: '系統壓力 P（atm）', min: 1, max: 10, step: 1, def: 5, unit: ' atm' },
        { key: 'p2', label: '溫度 T（×100 K）', min: 3, max: 8, step: 1, def: 5, unit: '00 K' },
      ],
      render(p1, p2) {
        // Yield heuristic for exothermic 4->2 mol reaction
        const yieldPct = Math.max(12, Math.min(88, Math.round(52 + (p1 - 5) * 6 - (p2 - 5) * 10)));
        const reactantPct = 100 - yieldPct;
        const shiftDir = yieldPct > 55 ? '向右移動（利於生成 NH₃）' : yieldPct < 45 ? '向左移動（利於逆反應）' : '接近基準平衡';
        const shiftColor = yieldPct > 55 ? '#16a34a' : yieldPct < 45 ? '#dc2626' : '#2563eb';

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 270" role="img" aria-label="化學平衡移動模擬圖">
          <rect x="0" y="0" width="560" height="270" rx="12" fill="#f8fafc"/>
          <text x="280" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">N₂(g) + 3H₂(g) ⇌ 2NH₃(g) ＋ 熱量（ΔH &lt; 0）</text>
          <text x="280" y="56" text-anchor="middle" font-size="12" fill="#475569">氣體莫耳數：左 4 mol → 右 2 mol｜升壓向右、升溫向左（僅溫度改變 K）</text>
          <rect x="52" y="88" width="170" height="118" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="137" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">反應物 N₂ + 3H₂</text>
          <rect x="74" y="${(190 - reactantPct * 0.65).toFixed(1)}" width="126" height="${(reactantPct * 0.65).toFixed(1)}" rx="6" fill="#60a5fa"/>
          <text x="137" y="182" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">${reactantPct}%</text>
          <rect x="338" y="88" width="170" height="118" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
          <text x="423" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#14532d">產物 2NH₃</text>
          <rect x="360" y="${(190 - yieldPct * 0.65).toFixed(1)}" width="126" height="${(yieldPct * 0.65).toFixed(1)}" rx="6" fill="#4ade80"/>
          <text x="423" y="182" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">${yieldPct}%</text>
          <text x="280" y="148" text-anchor="middle" font-size="28" font-weight="700" fill="${shiftColor}">${yieldPct > 55 ? '⟹' : yieldPct < 45 ? '⟸' : '⇌'}</text>
          <text x="280" y="236" text-anchor="middle" font-size="14" font-weight="700" fill="${shiftColor}">P=${p1}atm、T=${p2}00K → ${shiftDir}</text>
        </svg>`;

        return {
          svg,
          readout: `哈伯法放熱反應（4 mol → 2 mol）｜壓力 ${p1} atm、溫度 ${p2}00 K → ${shiftDir}（產物比例約 ${yieldPct}%）`,
        };
      },
    },
    {
      id: 'chem_gas',
      subject: 'chemistry',
      subjectLabel: '化學・氣體',
      grade: 11,
      title: '理想氣體方程式 PV = nRT 與等溫線',
      summary: '定溫定莫耳數時 P 與 V 成反比（波以耳定律 PV = 定值）；升溫會讓整條雙曲線往右上方平移',
      misconception: '溫度 T 必須使用「絕對溫度 K（°C + 273）」！攝氏 20°C 變 40°C 並不是溫度變兩倍，絕不能直接代 °C！',
      params: [
        { key: 'p1', label: '體積 V（L）', min: 2, max: 12, step: 1, def: 4, unit: ' L' },
        { key: 'p2', label: '絕對溫度 T（K）', min: 200, max: 600, step: 50, def: 300, unit: ' K' },
      ],
      render(p1, p2) {
        const V = p1;
        const T = p2;
        const n = 1;
        const R = 0.082;
        const P = (n * R * T) / V;

        const ox = 56;
        const oy = 228;
        const w = 290;
        const h = 185;
        const pts = [];
        for (let v = 1.8; v <= 12; v += 0.4) {
          const pv = (n * R * T) / v;
          if (pv > 26) continue;
          pts.push(`${(ox + (v / 12) * w).toFixed(1)},${(oy - (pv / 26) * h).toFixed(1)}`);
        }
        const cx = ox + (V / 12) * w;
        const cy = oy - (Math.min(26, P) / 26) * h;
        const pistonY = 215 - (V / 12) * 140;

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 270" role="img" aria-label="理想氣體PV等溫線圖">
          <rect x="0" y="0" width="560" height="270" rx="12" fill="#f8fafc"/>
          <line x1="${ox}" y1="28" x2="${ox}" y2="${oy}" stroke="#475569" stroke-width="2"/>
          <line x1="${ox}" y1="${oy}" x2="${ox + w + 12}" y2="${oy}" stroke="#475569" stroke-width="2"/>
          <text x="16" y="38" font-size="11.5" font-weight="700" fill="#334155">P(atm)</text>
          <text x="${ox + w - 24}" y="250" font-size="11.5" font-weight="700" fill="#334155">V (L)</text>
          <polyline points="${pts.join(' ')}" fill="none" stroke="#2563eb" stroke-width="3"/>
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6.5" fill="#ea580c" stroke="#fff" stroke-width="2"/>
          <text x="${Math.min(260, cx + 10).toFixed(1)}" y="${Math.max(38, cy - 8).toFixed(1)}" font-size="12" font-weight="700" fill="#c2410c">P=${fmt(P, 2)} atm</text>
          <rect x="396" y="54" width="128" height="164" rx="8" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>
          <rect x="398" y="${pistonY.toFixed(1)}" width="124" height="${(216 - pistonY).toFixed(1)}" fill="#dbeafe"/>
          <rect x="396" y="${(pistonY - 12).toFixed(1)}" width="128" height="12" fill="#64748b"/>
          <text x="460" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">氣缸體積 V=${V} L</text>
          <text x="460" y="244" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">T=${T}K (${T - 273}°C)</text>
        </svg>`;

        return {
          svg,
          readout: `n=1 mol、R=0.082｜V=${V} L、T=${T} K（${T - 273}°C）→ 壓力 P = nRT/V = ${fmt(P, 2)} atm`,
        };
      },
    },
    {
      id: 'chem_rate',
      subject: 'chemistry',
      subjectLabel: '化學・動力學',
      grade: 12,
      title: '反應位能圖、活化能 Ea 與催化劑',
      summary: '催化劑提供「活化能 Ea 較低」的新反應途徑，同時降低正逆反應活化能，但不改變反應熱 ΔH = E_產物 - E_反應物',
      misconception: '加入催化劑「不會改變反應熱 ΔH」，也不會改變產率或平衡常數 K，只會加快正逆反應速率！',
      params: [
        { key: 'p1', label: '是否加入催化劑（0=無 / 1=有）', min: 0, max: 1, step: 1, def: 1, unit: '' },
        { key: 'p2', label: '無催化活化能 Ea（kJ）', min: 40, max: 100, step: 10, def: 70, unit: ' kJ' },
      ],
      render(p1, p2) {
        const hasCat = p1 === 1;
        const ea = p2;
        const eaCat = Math.round(ea * 0.58);
        const dH = -30;
        const yReact = 148;
        const yProd = 192;
        const yPeak = Math.max(30, yReact - ea * 1.15);
        const yPeakCat = Math.max(54, yReact - eaCat * 1.15);

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 270" role="img" aria-label="活化能與催化劑位能圖">
          <rect x="0" y="0" width="560" height="270" rx="12" fill="#f8fafc"/>
          <line x1="56" y1="22" x2="56" y2="232" stroke="#475569" stroke-width="2"/>
          <line x1="56" y1="232" x2="380" y2="232" stroke="#475569" stroke-width="2"/>
          <text x="14" y="34" font-size="11.5" font-weight="700" fill="#334155">位能</text>
          <text x="310" y="252" font-size="11.5" font-weight="700" fill="#334155">反應途徑</text>
          <path d="M72,${yReact} L130,${yReact} C175,${yReact} 185,${yPeak} 222,${yPeak} C260,${yPeak} 275,${yProd} 312,${yProd} L365,${yProd}" fill="none" stroke="#2563eb" stroke-width="3"/>
          ${hasCat ? `<path d="M130,${yReact} C175,${yReact} 188,${yPeakCat} 222,${yPeakCat} C256,${yPeakCat} 275,${yProd} 312,${yProd}" fill="none" stroke="#16a34a" stroke-width="3" stroke-dasharray="6 4"/>` : ''}
          <line x1="130" y1="${yReact}" x2="345" y2="${yReact}" stroke="#94a3b8" stroke-dasharray="4 3"/>
          <line x1="222" y1="${yReact}" x2="222" y2="${yPeak}" stroke="#2563eb" stroke-width="2"/>
          <text x="228" y="${((yReact + yPeak) / 2).toFixed(1)}" font-size="11.5" font-weight="700" fill="#1d4ed8">Ea=${ea}kJ</text>
          ${hasCat ? `<text x="160" y="${(yPeakCat - 8).toFixed(1)}" font-size="11.5" font-weight="700" fill="#15803d">催化 Ea'=${eaCat}kJ</text>` : ''}
          <line x1="336" y1="${yReact}" x2="336" y2="${yProd}" stroke="#ea580c" stroke-width="2.5"/>
          <text x="342" y="${((yReact + yProd) / 2 + 4).toFixed(1)}" font-size="11.5" font-weight="700" fill="#c2410c">ΔH=${dH}kJ</text>
          <rect x="394" y="24" width="152" height="162" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="406" y="48" font-size="13" font-weight="700" fill="#0f172a">能量分析</text>
          <text x="406" y="74" font-size="12" fill="#1d4ed8">原 Ea = ${ea} kJ</text>
          <text x="406" y="98" font-size="12" fill="#15803d">${hasCat ? `催化 Ea' = ${eaCat} kJ` : '未加催化劑'}</text>
          <text x="406" y="124" font-size="12" font-weight="700" fill="#c2410c">ΔH = ${dH} kJ (不變！)</text>
          <text x="406" y="150" font-size="11.5" fill="#475569">逆反應 Ea_逆 = ${ea - dH} kJ</text>
          <text x="406" y="172" font-size="11" fill="#15803d">${hasCat ? '活化能降低 → 反應變快' : '開啟催化劑看比較'}</text>
        </svg>`;

        return {
          svg,
          readout: `反應熱 ΔH = ${dH} kJ（放熱，催化前後不變！）｜原 Ea=${ea} kJ${hasCat ? ` → 催化劑降至 Ea'=${eaCat} kJ（正逆同降 ${ea - eaCat} kJ）` : ''}`,
        };
      },
    },
    {
      id: 'chem_redox',
      subject: 'chemistry',
      subjectLabel: '化學・電化學',
      grade: 12,
      title: '鋅銅電池（丹尼爾電池）與氧化還原',
      summary: '活性大（Zn）當陽極／負極發生氧化失電子；活性小（Cu）當陰極／正極發生還原得電子；電子由負極經外電路流向正極',
      misconception: '電子「絕不走鹽橋或溶液」！外電路走電子（Zn→Cu），內電路鹽橋走離子（陽離子往陰極／正極、陰離子往陽極／負極維持電中性）！',
      params: [
        { key: 'p1', label: '電池放電進度（%）', min: 10, max: 90, step: 10, def: 40, unit: '%' },
        { key: 'p2', label: '陽極金屬（0=Zn / 1=Mg）', min: 0, max: 1, step: 1, def: 0, unit: '' },
      ],
      render(p1, p2) {
        const isMg = p2 === 1;
        const anode = isMg ? 'Mg' : 'Zn';
        const e0 = isMg ? 2.71 : 1.10;
        const znW = Math.max(10, 24 - p1 * 0.14);
        const cuW = 20 + p1 * 0.14;
        const ex = 110 + (p1 / 100) * 235;

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 270" role="img" aria-label="鋅銅電池電化學互動圖">
          <rect x="0" y="0" width="560" height="270" rx="12" fill="#f8fafc"/>
          <rect x="64" y="106" width="120" height="128" rx="8" fill="#eff6ff" stroke="#334155" stroke-width="2"/>
          <rect x="276" y="106" width="120" height="128" rx="8" fill="#dbeafe" stroke="#334155" stroke-width="2"/>
          <path d="M158,150 L158,86 L302,86 L302,150" fill="none" stroke="#f59e0b" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="230" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">鹽橋 KNO₃ (NO₃⁻←｜→K⁺)</text>
          <rect x="${(106 - znW / 2).toFixed(1)}" y="84" width="${znW.toFixed(1)}" height="120" rx="3" fill="#94a3b8" stroke="#334155"/>
          <rect x="${(354 - cuW / 2).toFixed(1)}" y="84" width="${cuW.toFixed(1)}" height="120" rx="3" fill="#ea580c" stroke="#9a3412"/>
          <path d="M106,84 L106,36 L354,36 L354,84" fill="none" stroke="#2563eb" stroke-width="2.5"/>
          <circle cx="${ex.toFixed(1)}" cy="36" r="8" fill="#2563eb"/>
          <text x="${ex.toFixed(1)}" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">e⁻</text>
          <text x="230" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">外電路：電子 e⁻ 由陽極(−)流向陰極(+) →</text>
          <text x="124" y="252" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">陽極 ${anode} 變輕（氧化）</text>
          <text x="336" y="252" text-anchor="middle" font-size="12" font-weight="700" fill="#c2410c">陰極 Cu 變重（還原）</text>
          <rect x="412" y="24" width="136" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="424" y="48" font-size="12.5" font-weight="700" fill="#0f172a">${anode}-Cu 電池</text>
          <text x="424" y="72" font-size="12" fill="#1d4ed8">E° = +${fmt(e0, 2)} V</text>
          <text x="424" y="98" font-size="11.5" fill="#334155">陽極(−)：</text>
          <text x="424" y="114" font-size="11" fill="#475569">${anode} → ${anode}²⁺ + 2e⁻</text>
          <text x="424" y="140" font-size="11.5" fill="#c2410c">陰極(+)：</text>
          <text x="424" y="156" font-size="11" fill="#9a3412">Cu²⁺ + 2e⁻ → Cu</text>
          <text x="424" y="182" font-size="11" fill="#15803d">放電進度：${p1}%</text>
        </svg>`;

        return {
          svg,
          readout: `${anode}-Cu 電池標準電動勢 E° = +${fmt(e0, 2)} V｜陽極 ${anode} 氧化變輕、陰極 Cu 析出變重；外電路走 e⁻、鹽橋走離子！`,
        };
      },
    },
    {
      id: 'chem_orbital',
      subject: 'chemistry',
      subjectLabel: '化學・分子結構',
      grade: 12,
      title: 'VSEPR 分子形狀、鍵角與極性',
      summary: '價層電子對互斥理論（VSEPR）：孤對電子斥力＞鍵結電子對，因此鍵角 CH₄ (109.5°) > NH₃ (107°) > H₂O (104.5°)',
      misconception: '含「極性共價鍵」不代表整個分子有極性！如 CO₂（直線對稱）、BF₃（平面三角對稱）、CH₄（正四面體對稱）偶極矩抵銷皆為「非極性分子」！',
      params: [
        { key: 'p1', label: '選擇分子（0=CO₂, 1=BF₃, 2=CH₄, 3=NH₃, 4=H₂O）', min: 0, max: 4, step: 1, def: 4, unit: '' },
        { key: 'p2', label: '顯示孤對電子（0=隱藏 / 1=顯示）', min: 0, max: 1, step: 1, def: 1, unit: '' },
      ],
      render(p1, p2) {
        const mols = [
          { formula: 'CO₂', shape: '直線形', angle: '180°', lp: 0, polar: '非極性分子（對稱抵銷）', center: 'C', atoms: [[110, 135, 'O'], [290, 135, 'O']], lpPos: [] },
          { formula: 'BF₃', shape: '平面三角形', angle: '120°', lp: 0, polar: '非極性分子（對稱抵銷）', center: 'B', atoms: [[200, 56, 'F'], [130, 178, 'F'], [270, 178, 'F']], lpPos: [] },
          { formula: 'CH₄', shape: '正四面體', angle: '109.5°', lp: 0, polar: '非極性分子（對稱抵銷）', center: 'C', atoms: [[200, 56, 'H'], [125, 174, 'H'], [275, 174, 'H'], [200, 206, 'H']], lpPos: [] },
          { formula: 'NH₃', shape: '三角錐形', angle: '107°', lp: 1, polar: '極性分子（1對孤對壓縮鍵角）', center: 'N', atoms: [[126, 178, 'H'], [274, 178, 'H'], [200, 206, 'H']], lpPos: [[200, 82]] },
          { formula: 'H₂O', shape: '角形（彎曲）', angle: '104.5°', lp: 2, polar: '極性分子（2對孤對強排斥）', center: 'O', atoms: [[134, 186, 'H'], [266, 186, 'H']], lpPos: [[162, 86], [238, 86]] },
        ];
        const m = mols[p1] || mols[4];
        const cx = 200;
        const cy = 135;

        const bondsSvg = m.atoms
          .map(
            ([ax, ay, sym]) =>
              `<line x1="${cx}" y1="${cy}" x2="${ax}" y2="${ay}" stroke="#334155" stroke-width="4"/>
               <circle cx="${ax}" cy="${ay}" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
               <text x="${ax}" y="${ay + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">${sym}</text>`
          )
          .join('');

        const lpSvg =
          p2 === 1
            ? m.lpPos
                .map(
                  ([lx, ly]) =>
                    `<ellipse cx="${lx}" cy="${ly}" rx="18" ry="11" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" stroke-dasharray="3 2"/>
                     <circle cx="${lx - 5}" cy="${ly}" r="3" fill="#b45309"/>
                     <circle cx="${lx + 5}" cy="${ly}" r="3" fill="#b45309"/>`
                )
                .join('')
            : '';

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 270" role="img" aria-label="VSEPR分子形狀圖">
          <rect x="0" y="0" width="560" height="270" rx="12" fill="#f8fafc"/>
          ${bondsSvg}
          ${lpSvg}
          <circle cx="${cx}" cy="${cy}" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/>
          <text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="15" font-weight="700" fill="#991b1b">${m.center}</text>
          <text x="200" y="250" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">${m.formula}：${m.shape}（鍵角 ${m.angle}）</text>
          <rect x="372" y="26" width="174" height="170" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
          <text x="384" y="52" font-size="14" font-weight="700" fill="#0f172a">${m.formula} 結構重點</text>
          <text x="384" y="78" font-size="12" fill="#334155">幾何形狀：${m.shape}</text>
          <text x="384" y="102" font-size="12" fill="#1d4ed8">鍵角：${m.angle}</text>
          <text x="384" y="126" font-size="12" fill="#b45309">中心孤對電子：${m.lp} 對</text>
          <text x="384" y="152" font-size="12" font-weight="700" fill="${m.lp > 0 ? '#dc2626' : '#15803d'}">${m.lp > 0 ? '極性分子' : '非極性分子'}</text>
          <text x="384" y="176" font-size="11" fill="#64748b">斥力：孤-孤 &gt; 孤-鍵 &gt; 鍵-鍵</text>
        </svg>`;

        return {
          svg,
          readout: `${m.formula}（${m.shape}，鍵角 ${m.angle}，中心孤對電子 ${m.lp} 對）｜${m.polar}`,
        };
      },
    },
  ];

  window.SH_SCIENCE_WORDS = SH_SCIENCE_UNITS;
})();
