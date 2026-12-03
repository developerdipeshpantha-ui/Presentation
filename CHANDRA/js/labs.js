// ============================================================================
// 20 Interactive Visual Math Labs (One per CDC Grade 9 Chapter)
// ============================================================================

window.MATH_LABS = {
  // 1. SETS: Interactive Venn Diagram Explorer
  sets: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Set Operation</label>
          <div class="lab-btn-group" id="sets-op-btns">
            <button class="lab-btn active" data-op="union">A ∪ B</button>
            <button class="lab-btn" data-op="inter">A ∩ B</button>
            <button class="lab-btn" data-op="diffAB">A - B</button>
            <button class="lab-btn" data-op="diffBA">B - A</button>
            <button class="lab-btn" data-op="comp">(A ∪ B)'</button>
          </div>
        </div>
        <div class="control-row">
          <label>n(A only) <span id="v-aonly">15</span></label>
          <input type="range" id="s-aonly" min="0" max="40" value="15" />
        </div>
        <div class="control-row">
          <label>n(A ∩ B) <span id="v-both">10</span></label>
          <input type="range" id="s-both" min="0" max="30" value="10" />
        </div>
        <div class="control-row">
          <label>n(B only) <span id="v-bonly">12</span></label>
          <input type="range" id="s-bonly" min="0" max="40" value="12" />
        </div>
        <div class="control-row">
          <label>n(Outside / Neither) <span id="v-out">8</span></label>
          <input type="range" id="s-out" min="0" max="30" value="8" />
        </div>
      </div>
      <div class="lab-visual">
        <svg id="sets-svg" viewBox="0 0 360 220" width="360" height="220">
          <rect id="venn-u" x="10" y="10" width="340" height="200" rx="14" fill="#e2e8f0" stroke="#64748b" stroke-width="2" />
          <defs>
            <clipPath id="clipA"><circle cx="140" cy="115" r="68"/></clipPath>
            <clipPath id="clipB"><circle cx="220" cy="115" r="68"/></clipPath>
          </defs>
          <circle id="venn-a" cx="140" cy="115" r="68" fill="#4f46e5" fill-opacity="0.35" stroke="#4f46e5" stroke-width="2.5" />
          <circle id="venn-b" cx="220" cy="115" r="68" fill="#0ea5e9" fill-opacity="0.35" stroke="#0284c7" stroke-width="2.5" />
          <circle id="venn-inter" cx="220" cy="115" r="68" clip-path="url(#clipA)" fill="#f59e0b" fill-opacity="0" />
          <text x="24" y="32" font-size="14" font-weight="800" fill="#334155">U</text>
          <text x="95" y="75" font-size="14" font-weight="800" fill="#1e1b4b">A</text>
          <text x="255" y="75" font-size="14" font-weight="800" fill="#0c4a6e">B</text>
          <text id="lbl-aonly" x="105" y="120" font-size="16" font-weight="800" fill="#0f172a" text-anchor="middle">15</text>
          <text id="lbl-both" x="180" y="120" font-size="16" font-weight="800" fill="#0f172a" text-anchor="middle">10</text>
          <text id="lbl-bonly" x="255" y="120" font-size="16" font-weight="800" fill="#0f172a" text-anchor="middle">12</text>
          <text id="lbl-out" x="315" y="192" font-size="15" font-weight="800" fill="#334155" text-anchor="middle">8</text>
        </svg>
        <div class="lab-readout" id="sets-readout"></div>
      </div>
    `;

    let op = "union";
    const update = () => {
      const aOnly = +container.querySelector("#s-aonly").value;
      const both = +container.querySelector("#s-both").value;
      const bOnly = +container.querySelector("#s-bonly").value;
      const out = +container.querySelector("#s-out").value;

      container.querySelector("#v-aonly").textContent = aOnly;
      container.querySelector("#v-both").textContent = both;
      container.querySelector("#v-bonly").textContent = bOnly;
      container.querySelector("#v-out").textContent = out;
      container.querySelector("#lbl-aonly").textContent = aOnly;
      container.querySelector("#lbl-both").textContent = both;
      container.querySelector("#lbl-bonly").textContent = bOnly;
      container.querySelector("#lbl-out").textContent = out;

      const u = container.querySelector("#venn-u");
      const a = container.querySelector("#venn-a");
      const b = container.querySelector("#venn-b");
      const inter = container.querySelector("#venn-inter");

      u.setAttribute("fill", "#e2e8f0");
      a.setAttribute("fill", "#4f46e5");
      b.setAttribute("fill", "#0ea5e9");
      inter.setAttribute("fill-opacity", "0");

      let resLabel = "";
      let resVal = 0;
      if (op === "union") {
        a.setAttribute("fill-opacity", "0.55");
        b.setAttribute("fill-opacity", "0.55");
        resLabel = "n(A ∪ B)";
        resVal = aOnly + both + bOnly;
      } else if (op === "inter") {
        a.setAttribute("fill-opacity", "0.1");
        b.setAttribute("fill-opacity", "0.1");
        inter.setAttribute("fill", "#f59e0b");
        inter.setAttribute("fill-opacity", "0.75");
        resLabel = "n(A ∩ B)";
        resVal = both;
      } else if (op === "diffAB") {
        a.setAttribute("fill-opacity", "0.65");
        b.setAttribute("fill-opacity", "0.08");
        inter.setAttribute("fill", "#e2e8f0");
        inter.setAttribute("fill-opacity", "0.85");
        resLabel = "n(A - B)";
        resVal = aOnly;
      } else if (op === "diffBA") {
        a.setAttribute("fill-opacity", "0.08");
        b.setAttribute("fill-opacity", "0.65");
        inter.setAttribute("fill", "#e2e8f0");
        inter.setAttribute("fill-opacity", "0.85");
        resLabel = "n(B - A)";
        resVal = bOnly;
      } else {
        u.setAttribute("fill", "#a7f3d0");
        a.setAttribute("fill", "#ffffff");
        a.setAttribute("fill-opacity", "0.9");
        b.setAttribute("fill", "#ffffff");
        b.setAttribute("fill-opacity", "0.9");
        resLabel = "n(A ∪ B)'";
        resVal = out;
      }

      const nU = aOnly + both + bOnly + out;
      container.querySelector("#sets-readout").innerHTML =
        `n(U) = ${nU} | n(A) = ${aOnly + both} | n(B) = ${bOnly + both}<br/><strong>${resLabel} = ${resVal}</strong>`;
    };

    container.querySelectorAll("#sets-op-btns .lab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll("#sets-op-btns .lab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        op = btn.dataset.op;
        update();
      });
    });
    container.querySelectorAll("input[type=range]").forEach((r) => r.addEventListener("input", update));
    update();
  },

  // 2. TAX: Discount + 13% VAT Live Bill
  tax: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Marked Price (MP) <span id="v-mp">Rs. 2000</span></label>
          <input type="range" id="s-mp" min="500" max="10000" step="100" value="2000" />
        </div>
        <div class="control-row">
          <label>Discount (%) <span id="v-disc">10%</span></label>
          <input type="range" id="s-disc" min="0" max="50" step="1" value="10" />
        </div>
        <div class="control-row">
          <label>VAT Rate (%) <span id="v-vat">13%</span></label>
          <input type="range" id="s-vat" min="0" max="20" step="1" value="13" />
        </div>
      </div>
      <div class="lab-visual">
        <svg id="tax-svg" viewBox="0 0 360 160" width="360" height="160">
          <rect x="20" y="20" width="320" height="120" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2" />
          <text x="36" y="48" font-size="13" font-weight="700" fill="#64748b">LIVE NEPAL VAT INVOICE</text>
          <rect id="bar-sp" x="36" y="65" width="200" height="26" rx="6" fill="#4f46e5" />
          <rect id="bar-vat" x="236" y="65" width="30" height="26" rx="6" fill="#f59e0b" />
          <text x="36" y="114" font-size="12" font-weight="700" fill="#4f46e5">■ Selling Price (SP)</text>
          <text x="180" y="114" font-size="12" font-weight="700" fill="#d97706">■ VAT Amount</text>
        </svg>
        <div class="lab-readout" id="tax-readout"></div>
      </div>
    `;
    const update = () => {
      const mp = +container.querySelector("#s-mp").value;
      const d = +container.querySelector("#s-disc").value;
      const v = +container.querySelector("#s-vat").value;
      container.querySelector("#v-mp").textContent = `Rs. ${mp}`;
      container.querySelector("#v-disc").textContent = `${d}%`;
      container.querySelector("#v-vat").textContent = `${v}%`;

      const discAmt = (mp * d) / 100;
      const sp = mp - discAmt;
      const vatAmt = (sp * v) / 100;
      const total = sp + vatAmt;

      const spW = Math.max(20, (sp / Math.max(mp, total)) * 270);
      const vatW = Math.max(4, (vatAmt / Math.max(mp, total)) * 270);
      container.querySelector("#bar-sp").setAttribute("width", spW);
      container.querySelector("#bar-vat").setAttribute("x", 36 + spW + 2);
      container.querySelector("#bar-vat").setAttribute("width", vatW);

      container.querySelector("#tax-readout").innerHTML =
        `Discount = Rs. ${discAmt.toFixed(0)} | SP = Rs. ${sp.toFixed(0)}<br/>VAT (${v}%) = Rs. ${vatAmt.toFixed(1)} | <strong>Total = Rs. ${total.toFixed(1)}</strong>`;
    };
    container.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  },

  // 3. COMMISSION & DIVIDEND
  commission: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Total Sales (Rs. Lakhs) <span id="v-sales">40</span></label>
          <input type="range" id="s-sales" min="5" max="100" value="40" />
        </div>
        <div class="control-row">
          <label>Commission Rate (%) <span id="v-rate">2.5%</span></label>
          <input type="range" id="s-rate" min="0.5" max="10" step="0.5" value="2.5" />
        </div>
      </div>
      <div class="lab-visual">
        <svg viewBox="0 0 360 140" width="360" height="140">
          <rect x="20" y="30" width="320" height="36" rx="10" fill="#e2e8f0" />
          <rect id="c-owner" x="20" y="30" width="290" height="36" rx="10" fill="#10b981" />
          <rect id="c-agent" x="310" y="30" width="30" height="36" rx="6" fill="#f59e0b" />
          <text x="20" y="95" font-size="13" font-weight="700" fill="#059669">■ Net to Owner</text>
          <text x="175" y="95" font-size="13" font-weight="700" fill="#d97706">■ Agent Commission</text>
        </svg>
        <div class="lab-readout" id="comm-readout"></div>
      </div>
    `;
    const update = () => {
      const salesL = +container.querySelector("#s-sales").value;
      const rate = +container.querySelector("#s-rate").value;
      container.querySelector("#v-sales").textContent = `${salesL} Lakh`;
      container.querySelector("#v-rate").textContent = `${rate}%`;

      const sales = salesL * 100000;
      const comm = (sales * rate) / 100;
      const net = sales - comm;
      const commW = Math.max(8, (rate / 100) * 320);
      container.querySelector("#c-owner").setAttribute("width", 320 - commW);
      container.querySelector("#c-agent").setAttribute("x", 20 + 320 - commW);
      container.querySelector("#c-agent").setAttribute("width", commW);

      container.querySelector("#comm-readout").innerHTML =
        `Sales = Rs. ${sales.toLocaleString()}<br/><strong>Commission = Rs. ${comm.toLocaleString()}</strong> | Net = Rs. ${net.toLocaleString()}`;
    };
    container.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  },

  // 4. HOUSEHOLD ARITHMETIC: NEA Electricity Slab Calculator
  household: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Previous Reading (kWh) <span id="v-prev">1200</span></label>
          <input type="range" id="s-prev" min="1000" max="1500" value="1200" />
        </div>
        <div class="control-row">
          <label>Current Reading (kWh) <span id="v-curr">1275</span></label>
          <input type="range" id="s-curr" min="1200" max="1700" value="1275" />
        </div>
      </div>
      <div class="lab-visual">
        <svg viewBox="0 0 360 150" width="360" height="150">
          <rect x="20" y="15" width="320" height="115" rx="12" fill="#0f172a" />
          <text x="36" y="42" font-size="12" fill="#94a3b8" font-weight="700">DIGITAL METER (kWh)</text>
          <text id="meter-units" x="180" y="92" font-size="34" font-family="JetBrains Mono" font-weight="800" fill="#38bdf8" text-anchor="middle">75 Units</text>
        </svg>
        <div class="lab-readout" id="house-readout"></div>
      </div>
    `;
    const update = () => {
      let prev = +container.querySelector("#s-prev").value;
      let curr = +container.querySelector("#s-curr").value;
      if (curr < prev) curr = prev;
      container.querySelector("#v-prev").textContent = prev;
      container.querySelector("#v-curr").textContent = curr;
      const units = curr - prev;
      container.querySelector("#meter-units").textContent = `${units} Units`;

      // Simplified NEA 5A slab model for classroom clarity
      let rem = units;
      const s1 = Math.min(rem, 20); rem -= s1;
      const s2 = Math.min(rem, 10); rem -= s2;
      const s3 = Math.min(rem, 20); rem -= s3;
      const s4 = rem;
      const energy = s1 * 3 + s2 * 6.5 + s3 * 8 + s4 * 9.5;
      const service = units <= 20 ? 30 : units <= 30 ? 50 : 75;
      const total = energy + service;

      container.querySelector("#house-readout").innerHTML =
        `0-20u: ${s1}×3 | 21-30u: ${s2}×6.5 | 31-50u: ${s3}×8 | 50+u: ${s4}×9.5<br/>Service: Rs.${service} | <strong>Total Bill ≈ Rs. ${total.toFixed(1)}</strong>`;
    };
    container.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  },

  // 5. AREA: Same Base & Between Same Parallels (Interactive Vertex Drag!)
  area: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Slide Top Vertex C along Parallel Line <span id="v-cx">180</span></label>
          <input type="range" id="s-cx" min="50" max="310" value="180" />
        </div>
        <div class="control-row">
          <label>Height h <span id="v-ah">100</span></label>
          <input type="range" id="s-ah" min="50" max="130" value="100" />
        </div>
      </div>
      <div class="lab-visual">
        <svg viewBox="0 0 360 200" width="360" height="200">
          <line id="p-top" x1="20" y1="50" x2="340" y2="50" stroke="#94a3b8" stroke-dasharray="5,5" stroke-width="2" />
          <line x1="20" y1="160" x2="340" y2="160" stroke="#94a3b8" stroke-dasharray="5,5" stroke-width="2" />
          <polygon id="tri-poly" points="100,160 240,160 180,50" fill="#10b981" fill-opacity="0.3" stroke="#059669" stroke-width="3" />
          <line id="h-line" x1="180" y1="50" x2="180" y2="160" stroke="#ef4444" stroke-dasharray="4,4" stroke-width="2" />
          <circle id="pt-c" cx="180" cy="50" r="6" fill="#059669" />
          <text x="95" y="178" font-size="13" font-weight="800" fill="#0f172a">A</text>
          <text x="238" y="178" font-size="13" font-weight="800" fill="#0f172a">B (Base = 14)</text>
          <text id="lbl-c" x="180" y="38" font-size="13" font-weight="800" fill="#059669" text-anchor="middle">C</text>
        </svg>
        <div class="lab-readout" id="area-readout"></div>
      </div>
    `;
    const update = () => {
      const cx = +container.querySelector("#s-cx").value;
      const h = +container.querySelector("#s-ah").value;
      const topY = 160 - h;
      container.querySelector("#v-cx").textContent = cx;
      container.querySelector("#v-ah").textContent = (h / 10).toFixed(1);
      container.querySelector("#p-top").setAttribute("y1", topY);
      container.querySelector("#p-top").setAttribute("y2", topY);
      container.querySelector("#tri-poly").setAttribute("points", `100,160 240,160 ${cx},${topY}`);
      container.querySelector("#h-line").setAttribute("x1", cx);
      container.querySelector("#h-line").setAttribute("x2", cx);
      container.querySelector("#h-line").setAttribute("y1", topY);
      container.querySelector("#pt-c").setAttribute("cx", cx);
      container.querySelector("#pt-c").setAttribute("cy", topY);
      container.querySelector("#lbl-c").setAttribute("x", cx);
      container.querySelector("#lbl-c").setAttribute("y", topY - 10);

      const area = 0.5 * 14 * (h / 10);
      container.querySelector("#area-readout").innerHTML =
        `Base = 14 | Height = ${(h / 10).toFixed(1)}<br/><strong>Area = ½ × b × h = ${area.toFixed(1)} sq. units (Constant as C slides!)</strong>`;
    };
    container.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  },

  // 6. PRISM: 3D Triangular/Rectangular Prism
  prism: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Base Side (a) <span id="v-pa">6 cm</span></label>
          <input type="range" id="s-pa" min="3" max="12" value="6" />
        </div>
        <div class="control-row">
          <label>Base Width (b) <span id="v-pb">4 cm</span></label>
          <input type="range" id="s-pb" min="3" max="10" value="4" />
        </div>
        <div class="control-row">
          <label>Prism Height (h) <span id="v-ph">10 cm</span></label>
          <input type="range" id="s-ph" min="4" max="15" value="10" />
        </div>
      </div>
      <div class="lab-visual">
        <svg viewBox="0 0 360 190" width="360" height="190">
          <!-- Isometric Cuboid / Rectangular Prism -->
          <polygon points="110,60 210,60 250,35 150,35" fill="#10b981" fill-opacity="0.3" stroke="#059669" stroke-width="2" />
          <polygon points="110,60 210,60 210,160 110,160" fill="#10b981" fill-opacity="0.2" stroke="#059669" stroke-width="2" />
          <polygon points="210,60 250,35 250,135 210,160" fill="#10b981" fill-opacity="0.45" stroke="#059669" stroke-width="2" />
          <text x="160" y="176" font-size="13" font-weight="700" fill="#059669" text-anchor="middle">Right Rectangular Prism</text>
        </svg>
        <div class="lab-readout" id="prism-readout"></div>
      </div>
    `;
    const update = () => {
      const a = +container.querySelector("#s-pa").value;
      const b = +container.querySelector("#s-pb").value;
      const h = +container.querySelector("#s-ph").value;
      container.querySelector("#v-pa").textContent = `${a} cm`;
      container.querySelector("#v-pb").textContent = `${b} cm`;
      container.querySelector("#v-ph").textContent = `${h} cm`;

      const baseArea = a * b;
      const perim = 2 * (a + b);
      const lsa = perim * h;
      const tsa = lsa + 2 * baseArea;
      const vol = baseArea * h;
      container.querySelector("#prism-readout").innerHTML =
        `LSA = ${lsa} cm² | TSA = ${tsa} cm²<br/><strong>Volume = Base Area × h = ${vol} cm³</strong>`;
    };
    container.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  },

  // 7. CYLINDER & SPHERE
  cylinder: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Radius (r) <span id="v-cr">7 cm</span></label>
          <input type="range" id="s-cr" min="2" max="14" value="7" />
        </div>
        <div class="control-row">
          <label>Cylinder Height (h) <span id="v-ch">10 cm</span></label>
          <input type="range" id="s-ch" min="4" max="20" value="10" />
        </div>
      </div>
      <div class="lab-visual">
        <svg viewBox="0 0 360 175" width="360" height="175">
          <!-- Cylinder -->
          <ellipse cx="105" cy="45" rx="45" ry="14" fill="#34d399" fill-opacity="0.4" stroke="#059669" stroke-width="2" />
          <path d="M60,45 L60,135 A45,14 0 0,0 150,135 L150,45" fill="#10b981" fill-opacity="0.2" stroke="#059669" stroke-width="2" />
          <text x="105" y="166" font-size="12" font-weight="700" fill="#059669" text-anchor="middle">Cylinder</text>
          <!-- Sphere -->
          <circle cx="255" cy="90" r="46" fill="#38bdf8" fill-opacity="0.25" stroke="#0284c7" stroke-width="2" />
          <ellipse cx="255" cy="90" rx="46" ry="13" fill="none" stroke="#0284c7" stroke-dasharray="4,4" stroke-width="1.5" />
          <text x="255" y="166" font-size="12" font-weight="700" fill="#0284c7" text-anchor="middle">Sphere</text>
        </svg>
        <div class="lab-readout" id="cyl-readout"></div>
      </div>
    `;
    const update = () => {
      const r = +container.querySelector("#s-cr").value;
      const h = +container.querySelector("#s-ch").value;
      container.querySelector("#v-cr").textContent = `${r} cm`;
      container.querySelector("#v-ch").textContent = `${h} cm`;
      const pi = Math.PI;
      const cylV = pi * r * r * h;
      const cylTSA = 2 * pi * r * (r + h);
      const sphV = (4 / 3) * pi * r * r * r;
      const sphA = 4 * pi * r * r;
      container.querySelector("#cyl-readout").innerHTML =
        `Cylinder: TSA = ${cylTSA.toFixed(1)} cm², Vol = ${cylV.toFixed(1)} cm³<br/><strong>Sphere: TSA = ${sphA.toFixed(1)} cm², Vol = ${sphV.toFixed(1)} cm³</strong>`;
    };
    container.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  },

  // 8. SEQUENCE & SERIES: AP / GP Pattern Builder
  sequence: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Type</label>
          <div class="lab-btn-group" id="seq-type">
            <button class="lab-btn active" data-t="ap">Arithmetic (AP)</button>
            <button class="lab-btn" data-t="gp">Geometric (GP)</button>
          </div>
        </div>
        <div class="control-row">
          <label>First Term (a) <span id="v-sa">2</span></label>
          <input type="range" id="s-sa" min="1" max="10" value="2" />
        </div>
        <div class="control-row">
          <label id="lbl-sd">Common Diff (d) <span id="v-sd">3</span></label>
          <input type="range" id="s-sd" min="1" max="6" value="3" />
        </div>
      </div>
      <div class="lab-visual">
        <svg id="seq-svg" viewBox="0 0 360 160" width="360" height="160"></svg>
        <div class="lab-readout" id="seq-readout"></div>
      </div>
    `;
    let type = "ap";
    const update = () => {
      const a = +container.querySelector("#s-sa").value;
      const d = +container.querySelector("#s-sd").value;
      container.querySelector("#v-sa").textContent = a;
      container.querySelector("#v-sd").textContent = d;

      const terms = [];
      for (let i = 0; i < 6; i++) {
        terms.push(type === "ap" ? a + i * d : a * Math.pow(d, i));
      }
      const maxT = Math.max(...terms, 1);
      const svg = container.querySelector("#seq-svg");
      svg.innerHTML = terms
        .map((val, idx) => {
          const barH = Math.max(12, (val / maxT) * 110);
          const x = 25 + idx * 54;
          const y = 135 - barH;
          return `
            <rect x="${x}" y="${y}" width="36" height="${barH}" rx="6" fill="#059669" fill-opacity="${0.4 + idx * 0.1}" />
            <text x="${x + 18}" y="${y - 6}" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${val}</text>
            <text x="${x + 18}" y="152" font-size="11" font-weight="700" fill="#64748b" text-anchor="middle">t${idx + 1}</text>
          `;
        })
        .join("");
      const sum = terms.reduce((p, c) => p + c, 0);
      container.querySelector("#seq-readout").innerHTML =
        `Sequence: ${terms.join(", ")}<br/><strong>6th Term = ${terms[5]} | Sum S₆ = ${sum}</strong>`;
    };
    container.querySelectorAll("#seq-type .lab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        container.querySelectorAll("#seq-type .lab-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        type = b.dataset.t;
        update();
      });
    });
    container.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  },

  // 9. FACTORIZATION: Geometric Proof of a² - b² = (a+b)(a-b)
  factorization: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Side a <span id="v-fa">10</span></label>
          <input type="range" id="s-fa" min="6" max="15" value="10" />
        </div>
        <div class="control-row">
          <label>Cutout b <span id="v-fb">4</span></label>
          <input type="range" id="s-fb" min="1" max="8" value="4" />
        </div>
      </div>
      <div class="lab-visual">
        <svg viewBox="0 0 360 180" width="360" height="180">
          <rect id="sq-a" x="40" y="20" width="140" height="140" fill="#7c3aed" fill-opacity="0.25" stroke="#7c3aed" stroke-width="2.5" />
          <rect id="sq-b" x="130" y="110" width="50" height="50" fill="#f8fafc" stroke="#ef4444" stroke-dasharray="4,3" stroke-width="2" />
          <text x="110" y="14" font-size="12" font-weight="800" fill="#7c3aed" text-anchor="middle">a</text>
          <text id="lbl-fb" x="155" y="139" font-size="12" font-weight="800" fill="#ef4444" text-anchor="middle">b²</text>
          <text x="260" y="80" font-size="14" font-weight="800" fill="#0f172a" text-anchor="middle">a² - b²</text>
          <text x="260" y="102" font-size="13" font-weight="700" fill="#7c3aed" text-anchor="middle">= (a + b)(a - b)</text>
        </svg>
        <div class="lab-readout" id="fac-readout"></div>
      </div>
    `;
    const update = () => {
      const a = +container.querySelector("#s-fa").value;
      let b = +container.querySelector("#s-fb").value;
      if (b >= a) b = a - 1;
      container.querySelector("#v-fa").textContent = a;
      container.querySelector("#v-fb").textContent = b;

      const scale = 140 / 15;
      const sa = a * scale;
      const sb = b * scale;
      container.querySelector("#sq-a").setAttribute("width", sa);
      container.querySelector("#sq-a").setAttribute("height", sa);
      container.querySelector("#sq-b").setAttribute("x", 40 + sa - sb);
      container.querySelector("#sq-b").setAttribute("y", 20 + sa - sb);
      container.querySelector("#sq-b").setAttribute("width", sb);
      container.querySelector("#sq-b").setAttribute("height", sb);
      container.querySelector("#lbl-fb").setAttribute("x", 40 + sa - sb / 2);
      container.querySelector("#lbl-fb").setAttribute("y", 20 + sa - sb / 2 + 4);

      container.querySelector("#fac-readout").innerHTML =
        `${a}² - ${b}² = ${a * a} - ${b * b} = <strong>${a * a - b * b}</strong><br/>(${a} + ${b})(${a} - ${b}) = ${a + b} × ${a - b} = <strong>${(a + b) * (a - b)}</strong>`;
    };
    container.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  },

  // 10. HCF & LCM: Factor Venn Explorer
  hcflcm: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Select Algebraic Pair</label>
          <div class="lab-btn-group" id="hcf-pairs">
            <button class="lab-btn active" data-p="0">x²-9 &amp; x²+5x+6</button>
            <button class="lab-btn" data-p="1">x²-4 &amp; (x-2)²</button>
            <button class="lab-btn" data-p="2">x³-1 &amp; x²-1</button>
          </div>
        </div>
      </div>
      <div class="lab-visual">
        <div class="lab-readout" id="hcf-readout" style="margin-top:0"></div>
      </div>
    `;
    const pairs = [
      { p: "(x + 3)(x - 3)", q: "(x + 3)(x + 2)", hcf: "(x + 3)", lcm: "(x + 3)(x - 3)(x + 2)" },
      { p: "(x + 2)(x - 2)", q: "(x - 2)(x - 2)", hcf: "(x - 2)", lcm: "(x + 2)(x - 2)²" },
      { p: "(x - 1)(x² + x + 1)", q: "(x - 1)(x + 1)", hcf: "(x - 1)", lcm: "(x - 1)(x + 1)(x² + x + 1)" }
    ];
    const render = (idx) => {
      const item = pairs[idx];
      container.querySelector("#hcf-readout").innerHTML = `
        1st Expr = ${item.p}<br/>
        2nd Expr = ${item.q}<br/><br/>
        <span style="color:#4f46e5"><strong>HCF (Common) = ${item.hcf}</strong></span><br/>
        <span style="color:#059669"><strong>LCM (All Factors) = ${item.lcm}</strong></span>
      `;
    };
    container.querySelectorAll("#hcf-pairs .lab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        container.querySelectorAll("#hcf-pairs .lab-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        render(+b.dataset.p);
      });
    });
    render(0);
  },

  // 11. LINEAR EQUATION: Simultaneous Line Intersection Grapher
  linear: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Line 1: y = m₁x + c₁ | c₁ = <span id="v-c1">1</span></label>
          <input type="range" id="s-c1" min="-4" max="4" value="1" />
        </div>
        <div class="control-row">
          <label>Line 2: y = -x + c₂ | c₂ = <span id="v-c2">5</span></label>
          <input type="range" id="s-c2" min="-2" max="6" value="5" />
        </div>
      </div>
      <div class="lab-visual">
        <svg id="lin-svg" viewBox="0 0 260 220" width="260" height="220">
          <rect x="0" y="0" width="260" height="220" fill="#ffffff" rx="8" />
          <line x1="130" y1="10" x2="130" y2="210" stroke="#cbd5e1" stroke-width="1.5" />
          <line x1="10" y1="110" x2="250" y2="110" stroke="#cbd5e1" stroke-width="1.5" />
          <line id="line1" x1="20" y1="20" x2="240" y2="200" stroke="#4f46e5" stroke-width="2.5" />
          <line id="line2" x1="20" y1="200" x2="240" y2="20" stroke="#ef4444" stroke-width="2.5" />
          <circle id="inter-pt" cx="130" cy="110" r="5" fill="#10b981" />
        </svg>
        <div class="lab-readout" id="lin-readout"></div>
      </div>
    `;
    const update = () => {
      const c1 = +container.querySelector("#s-c1").value;
      const c2 = +container.querySelector("#s-c2").value;
      container.querySelector("#v-c1").textContent = c1;
      container.querySelector("#v-c2").textContent = c2;
      // Line 1: y = x + c1, Line 2: y = -x + c2 -> 2x = c2 - c1
      const px = (x) => 130 + x * 18;
      const py = (y) => 110 - y * 18;
      container.querySelector("#line1").setAttribute("x1", px(-6));
      container.querySelector("#line1").setAttribute("y1", py(-6 + c1));
      container.querySelector("#line1").setAttribute("x2", px(6));
      container.querySelector("#line1").setAttribute("y2", py(6 + c1));

      container.querySelector("#line2").setAttribute("x1", px(-6));
      container.querySelector("#line2").setAttribute("y1", py(6 + c2));
      container.querySelector("#line2").setAttribute("x2", px(6));
      container.querySelector("#line2").setAttribute("y2", py(-6 + c2));

      const ix = (c2 - c1) / 2;
      const iy = ix + c1;
      container.querySelector("#inter-pt").setAttribute("cx", px(ix));
      container.querySelector("#inter-pt").setAttribute("cy", py(iy));
      container.querySelector("#lin-readout").innerHTML =
        `L₁: y = x + (${c1}) | L₂: y = -x + (${c2})<br/><strong>Intersection (Solution): (${ix.toFixed(1)}, ${iy.toFixed(1)})</strong>`;
    };
    container.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  },

  // 12. INDICES: Laws of Exponents Playground
  indices: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Base (a) <span id="v-ia">2</span></label>
          <input type="range" id="s-ia" min="2" max="5" value="2" />
        </div>
        <div class="control-row">
          <label>Exponent m <span id="v-im">3</span></label>
          <input type="range" id="s-im" min="0" max="5" value="3" />
        </div>
        <div class="control-row">
          <label>Exponent n <span id="v-in">2</span></label>
          <input type="range" id="s-in" min="0" max="5" value="2" />
        </div>
      </div>
      <div class="lab-visual">
        <div class="lab-readout" id="ind-readout" style="margin-top:0"></div>
      </div>
    `;
    const update = () => {
      const a = +container.querySelector("#s-ia").value;
      const m = +container.querySelector("#s-im").value;
      const n = +container.querySelector("#s-in").value;
      container.querySelector("#v-ia").textContent = a;
      container.querySelector("#v-im").textContent = m;
      container.querySelector("#v-in").textContent = n;
      container.querySelector("#ind-readout").innerHTML = `
        <strong>Product:</strong> ${a}<sup>${m}</sup> × ${a}<sup>${n}</sup> = ${a}<sup>${m + n}</sup> = ${Math.pow(a, m + n)}<br/>
        <strong>Quotient:</strong> ${a}<sup>${m}</sup> ÷ ${a}<sup>${n}</sup> = ${a}<sup>${m - n}</sup> = ${Math.pow(a, m - n).toFixed(3)}<br/>
        <strong>Power:</strong> (${a}<sup>${m}</sup>)<sup>${n}</sup> = ${a}<sup>${m * n}</sup> = ${Math.pow(a, m * n)}<br/>
        <strong>Zero Law:</strong> ${a}<sup>0</sup> = 1
      `;
    };
    container.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  },

  // 13. TRIANGLE: Angle Sum & Exterior Angle Explorer
  triangle: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>∠A <span id="v-ta">55°</span></label>
          <input type="range" id="s-ta" min="20" max="110" value="55" />
        </div>
        <div class="control-row">
          <label>∠B <span id="v-tb">65°</span></label>
          <input type="range" id="s-tb" min="20" max="110" value="65" />
        </div>
      </div>
      <div class="lab-visual">
        <svg viewBox="0 0 340 175" width="340" height="175">
          <polygon points="70,145 240,145 155,40" fill="#f59e0b" fill-opacity="0.2" stroke="#d97706" stroke-width="2.5" />
          <line x1="240" y1="145" x2="315" y2="145" stroke="#ef4444" stroke-width="2.5" />
          <text id="lbl-ta" x="85" y="135" font-size="12" font-weight="800" fill="#0f172a">55°</text>
          <text id="lbl-tb" x="155" y="65" font-size="12" font-weight="800" fill="#0f172a" text-anchor="middle">65°</text>
          <text id="lbl-tc" x="215" y="135" font-size="12" font-weight="800" fill="#0f172a">60°</text>
          <text id="lbl-ext" x="275" y="132" font-size="12" font-weight="800" fill="#ef4444">Ext: 120°</text>
        </svg>
        <div class="lab-readout" id="tri-readout"></div>
      </div>
    `;
    const update = () => {
      let a = +container.querySelector("#s-ta").value;
      let b = +container.querySelector("#s-tb").value;
      if (a + b >= 165) b = 165 - a;
      const c = 180 - (a + b);
      const ext = a + b;
      container.querySelector("#v-ta").textContent = `${a}°`;
      container.querySelector("#v-tb").textContent = `${b}°`;
      container.querySelector("#lbl-ta").textContent = `${a}°`;
      container.querySelector("#lbl-tb").textContent = `${b}°`;
      container.querySelector("#lbl-tc").textContent = `${c}°`;
      container.querySelector("#lbl-ext").textContent = `Ext: ${ext}°`;
      container.querySelector("#tri-readout").innerHTML =
        `∠A + ∠B + ∠C = ${a}° + ${b}° + ${c}° = <strong>180°</strong><br/><strong>Exterior ∠ at C = ∠A + ∠B = ${ext}°</strong>`;
    };
    container.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  },

  // 14. QUADRILATERAL: Family Properties Explorer
  quadrilateral: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Choose Quadrilateral</label>
          <div class="lab-btn-group" id="quad-btns">
            <button class="lab-btn active" data-q="para">Parallelogram</button>
            <button class="lab-btn" data-q="rect">Rectangle</button>
            <button class="lab-btn" data-q="rhom">Rhombus</button>
            <button class="lab-btn" data-q="trap">Trapezium</button>
          </div>
        </div>
      </div>
      <div class="lab-visual">
        <svg id="quad-svg" viewBox="0 0 320 160" width="320" height="160"></svg>
        <div class="lab-readout" id="quad-readout"></div>
      </div>
    `;
    const shapes = {
      para: { pts: "80,35 260,35 220,130 40,130", info: "Opposite sides parallel & equal. Diagonals bisect each other." },
      rect: { pts: "60,35 260,35 260,130 60,130", info: "All angles = 90°. Diagonals are equal and bisect each other." },
      rhom: { pts: "160,20 240,80 160,140 80,80", info: "All 4 sides equal. Diagonals bisect each other at 90°." },
      trap: { pts: "100,35 220,35 270,130 50,130", info: "Exactly one pair of opposite sides is parallel." }
    };
    const render = (k) => {
      const s = shapes[k];
      container.querySelector("#quad-svg").innerHTML =
        `<polygon points="${s.pts}" fill="#d97706" fill-opacity="0.22" stroke="#d97706" stroke-width="3" />`;
      container.querySelector("#quad-readout").innerHTML = `<strong>${k.toUpperCase()}:</strong> ${s.info}`;
    };
    container.querySelectorAll("#quad-btns .lab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        container.querySelectorAll("#quad-btns .lab-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        render(b.dataset.q);
      });
    });
    render("para");
  },

  // 15. CONSTRUCTION: Step-by-step Equal Area Triangle from Quadrilateral
  construction: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Construction Step <span id="v-cstep">Step 1 / 3</span></label>
          <div class="lab-btn-group" id="con-btns">
            <button class="lab-btn active" data-s="1">1. Draw Diagonal AC</button>
            <button class="lab-btn" data-s="2">2. Draw DE ∥ AC</button>
            <button class="lab-btn" data-s="3">3. Join AE (Equal Δ)</button>
          </div>
        </div>
      </div>
      <div class="lab-visual">
        <svg id="con-svg" viewBox="0 0 340 175" width="340" height="175"></svg>
        <div class="lab-readout" id="con-readout"></div>
      </div>
    `;
    const render = (step) => {
      container.querySelector("#v-cstep").textContent = `Step ${step} / 3`;
      let extra = "";
      let msg = "Draw quadrilateral ABCD and join diagonal AC.";
      if (step >= 2) {
        extra += `<line x1="145" y1="35" x2="275" y2="145" stroke="#0ea5e9" stroke-dasharray="5,4" stroke-width="2" />
                  <line x1="210" y1="145" x2="290" y2="145" stroke="#64748b" stroke-width="1.5" />
                  <text x="275" y="162" font-size="12" font-weight="800" fill="#0ea5e9">E</text>`;
        msg = "Draw DE ∥ AC to meet extended BC at E.";
      }
      if (step >= 3) {
        extra += `<polygon points="75,65 60,145 275,145" fill="#10b981" fill-opacity="0.28" stroke="#059669" stroke-width="2.5" />`;
        msg = "Area(ΔABE) = Area(ABCD) because ΔACD = ΔACE (same base AC, AC ∥ DE).";
      }
      container.querySelector("#con-svg").innerHTML = `
        <polygon points="75,65 145,35 210,145 60,145" fill="#f59e0b" fill-opacity="0.18" stroke="#d97706" stroke-width="2.2" />
        <line x1="75" y1="65" x2="210" y2="145" stroke="#ef4444" stroke-width="2" />
        ${extra}
        <text x="64" y="60" font-size="12" font-weight="800">A</text>
        <text x="48" y="160" font-size="12" font-weight="800">B</text>
        <text x="210" y="162" font-size="12" font-weight="800">C</text>
        <text x="145" y="28" font-size="12" font-weight="800">D</text>
      `;
      container.querySelector("#con-readout").innerHTML = `<strong>Step ${step}:</strong> ${msg}`;
    };
    container.querySelectorAll("#con-btns .lab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        container.querySelectorAll("#con-btns .lab-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        render(+b.dataset.s);
      });
    });
    render(1);
  },

  // 16. CIRCLE: Central Angle = 2 × Inscribed Angle
  circle: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Inscribed Angle ∠ACB <span id="v-cir">40°</span></label>
          <input type="range" id="s-cir" min="20" max="75" value="40" />
        </div>
      </div>
      <div class="lab-visual">
        <svg viewBox="0 0 260 200" width="260" height="200">
          <circle cx="130" cy="100" r="76" fill="#f59e0b" fill-opacity="0.08" stroke="#d97706" stroke-width="2.5" />
          <circle cx="130" cy="100" r="4" fill="#0f172a" />
          <polyline id="cir-cen" points="80,157 130,100 180,157" fill="none" stroke="#ef4444" stroke-width="2.2" />
          <polyline id="cir-ins" points="80,157 130,24 180,157" fill="none" stroke="#4f46e5" stroke-width="2.2" />
          <text x="130" y="18" font-size="12" font-weight="800" fill="#4f46e5" text-anchor="middle">C</text>
          <text x="130" y="92" font-size="11" font-weight="800" fill="#ef4444" text-anchor="middle">O</text>
          <text x="70" y="172" font-size="12" font-weight="800">A</text>
          <text x="184" y="172" font-size="12" font-weight="800">B</text>
        </svg>
        <div class="lab-readout" id="cir-readout"></div>
      </div>
    `;
    const update = () => {
      const ins = +container.querySelector("#s-cir").value;
      const cen = ins * 2;
      container.querySelector("#v-cir").textContent = `${ins}°`;
      const rad = (cen * Math.PI) / 180;
      const ax = 130 - 76 * Math.sin(rad / 2);
      const ay = 100 + 76 * Math.cos(rad / 2);
      const bx = 130 + 76 * Math.sin(rad / 2);
      const by = ay;
      container.querySelector("#cir-cen").setAttribute("points", `${ax},${ay} 130,100 ${bx},${by}`);
      container.querySelector("#cir-ins").setAttribute("points", `${ax},${ay} 130,24 ${bx},${by}`);
      container.querySelector("#cir-readout").innerHTML =
        `Inscribed ∠ACB = ${ins}°<br/><strong>Central ∠AOB = 2 × ${ins}° = ${cen}°</strong>`;
    };
    container.querySelector("#s-cir").addEventListener("input", update);
    update();
  },

  // 17. DATA PRESENTATION: Histogram & Ogive
  data: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>View Mode</label>
          <div class="lab-btn-group" id="data-mode">
            <button class="lab-btn active" data-m="hist">Histogram</button>
            <button class="lab-btn" data-m="ogive">Less-Than Ogive (cf)</button>
          </div>
        </div>
      </div>
      <div class="lab-visual">
        <svg id="data-svg" viewBox="0 0 340 170" width="340" height="170"></svg>
        <div class="lab-readout" id="data-readout">Classes: 0-10 (4), 10-20 (8), 20-30 (12), 30-40 (6) | N = 30</div>
      </div>
    `;
    const freqs = [4, 8, 12, 6];
    const cf = [4, 12, 24, 30];
    const render = (m) => {
      const svg = container.querySelector("#data-svg");
      if (m === "hist") {
        svg.innerHTML = freqs
          .map((f, i) => {
            const h = f * 9;
            const x = 40 + i * 65;
            return `<rect x="${x}" y="${145 - h}" width="65" height="${h}" fill="#db2777" fill-opacity="0.35" stroke="#db2777" stroke-width="2" />
                    <text x="${x + 32}" y="${140 - h}" font-size="11" font-weight="800" text-anchor="middle">${f}</text>
                    <text x="${x + 32}" y="162" font-size="10" font-weight="700" text-anchor="middle">${i * 10}-${(i + 1) * 10}</text>`;
          })
          .join("");
      } else {
        const pts = cf.map((c, i) => `${40 + (i + 1) * 65},${145 - c * 4}`).join(" ");
        svg.innerHTML = `<polyline points="40,145 ${pts}" fill="none" stroke="#4f46e5" stroke-width="3" />` +
          cf.map((c, i) => `<circle cx="${40 + (i + 1) * 65}" cy="${145 - c * 4}" r="4.5" fill="#4f46e5" />
                            <text x="${40 + (i + 1) * 65}" y="${135 - c * 4}" font-size="11" font-weight="800" text-anchor="middle">${c}</text>`).join("");
      }
    };
    container.querySelectorAll("#data-mode .lab-btn").forEach((b) => {
      b.addEventListener("click", () => {
        container.querySelectorAll("#data-mode .lab-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        render(b.dataset.m);
      });
    });
    render("hist");
  },

  // 18. CENTRAL TENDENCY: Mean, Median, Mode Live Calculator
  central: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Adjust 5th Value (Outlier Effect!) <span id="v-cval">12</span></label>
          <input type="range" id="s-cval" min="2" max="40" value="12" />
        </div>
      </div>
      <div class="lab-visual">
        <div class="lab-readout" id="cen-readout" style="margin-top:0"></div>
      </div>
    `;
    const update = () => {
      const v5 = +container.querySelector("#s-cval").value;
      container.querySelector("#v-cval").textContent = v5;
      const arr = [4, 6, 8, 8, v5].sort((a, b) => a - b);
      const mean = arr.reduce((s, x) => s + x, 0) / arr.length;
      const median = arr[2];
      container.querySelector("#cen-readout").innerHTML = `
        Sorted Data: [${arr.join(", ")}]<br/><br/>
        <strong>Mean (x̄) = ${mean.toFixed(2)}</strong> (moves with outlier!)<br/>
        <strong>Median (Md) = ${median}</strong> (stays stable!)<br/>
        <strong>Mode = 8</strong> (appears twice)
      `;
    };
    container.querySelector("#s-cval").addEventListener("input", update);
    update();
  },

  // 19. PROBABILITY: Live Coin & Die Simulator
  probability: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Run Experiment</label>
          <div class="lab-btn-group">
            <button class="lab-btn" id="btn-roll1">Roll Die (1×)</button>
            <button class="lab-btn active" id="btn-roll100">Roll Die (100×)</button>
            <button class="lab-btn" id="btn-roll-reset">Reset</button>
          </div>
        </div>
      </div>
      <div class="lab-visual">
        <svg id="prob-svg" viewBox="0 0 340 155" width="340" height="155"></svg>
        <div class="lab-readout" id="prob-readout"></div>
      </div>
    `;
    let counts = [0, 0, 0, 0, 0, 0];
    const draw = () => {
      const total = counts.reduce((a, b) => a + b, 0);
      const maxC = Math.max(...counts, 1);
      container.querySelector("#prob-svg").innerHTML = counts
        .map((c, i) => {
          const h = (c / maxC) * 100;
          const x = 25 + i * 50;
          return `<rect x="${x}" y="${130 - h}" width="34" height="${Math.max(4, h)}" rx="5" fill="#db2777" fill-opacity="0.7" />
                  <text x="${x + 17}" y="${124 - h}" font-size="10" font-weight="800" text-anchor="middle">${c}</text>
                  <text x="${x + 17}" y="148" font-size="11" font-weight="700" text-anchor="middle">Face ${i + 1}</text>`;
        })
        .join("");
      const even = counts[1] + counts[3] + counts[5];
      const emp = total ? (even / total).toFixed(3) : "0.000";
      container.querySelector("#prob-readout").innerHTML =
        `Total Rolls: ${total} | Even Outcomes: ${even}<br/><strong>Empirical P(Even) = ${emp}</strong> (Theoretical = 0.500)`;
    };
    container.querySelector("#btn-roll1").addEventListener("click", () => {
      counts[Math.floor(Math.random() * 6)]++;
      draw();
    });
    container.querySelector("#btn-roll100").addEventListener("click", () => {
      for (let i = 0; i < 100; i++) counts[Math.floor(Math.random() * 6)]++;
      draw();
    });
    container.querySelector("#btn-roll-reset").addEventListener("click", () => {
      counts = [0, 0, 0, 0, 0, 0];
      draw();
    });
    draw();
  },

  // 20. TRIGONOMETRY: Right Triangle & Standard Angles Lab
  trigonometry: function (container) {
    container.innerHTML = `
      <div class="lab-controls">
        <div class="control-row">
          <label>Angle θ <span id="v-ang">45°</span></label>
          <input type="range" id="s-ang" min="15" max="75" step="15" value="45" />
        </div>
        <div class="control-row">
          <label>Base Distance (b) <span id="v-tb2">20 m</span></label>
          <input type="range" id="s-tb2" min="10" max="50" step="5" value="20" />
        </div>
      </div>
      <div class="lab-visual">
        <svg viewBox="0 0 320 170" width="320" height="170">
          <polygon id="trig-tri" points="50,145 220,145 220,45" fill="#db2777" fill-opacity="0.2" stroke="#db2777" stroke-width="2.5" />
          <text x="135" y="162" font-size="12" font-weight="800" text-anchor="middle">Base (b)</text>
          <text id="lbl-p" x="230" y="95" font-size="12" font-weight="800" fill="#db2777">p</text>
          <text id="lbl-ang" x="85" y="137" font-size="12" font-weight="800">45°</text>
        </svg>
        <div class="lab-readout" id="trig-readout"></div>
      </div>
    `;
    const update = () => {
      const deg = +container.querySelector("#s-ang").value;
      const b = +container.querySelector("#s-tb2").value;
      const rad = (deg * Math.PI) / 180;
      const p = b * Math.tan(rad);
      const h = b / Math.cos(rad);
      container.querySelector("#v-ang").textContent = `${deg}°`;
      container.querySelector("#v-tb2").textContent = `${b} m`;
      container.querySelector("#lbl-ang").textContent = `${deg}°`;

      const visH = Math.min(120, Math.max(30, 120 * Math.tan(rad) * 0.5));
      container.querySelector("#trig-tri").setAttribute("points", `50,145 220,145 220,${145 - visH}`);
      container.querySelector("#lbl-p").setAttribute("y", 145 - visH / 2);
      container.querySelector("#lbl-p").textContent = `p=${p.toFixed(1)}m`;

      container.querySelector("#trig-readout").innerHTML =
        `sin(${deg}°) = ${Math.sin(rad).toFixed(3)} | cos(${deg}°) = ${Math.cos(rad).toFixed(3)} | tan(${deg}°) = ${Math.tan(rad).toFixed(3)}<br/><strong>Height p = ${p.toFixed(2)} m | Hypotenuse h = ${h.toFixed(2)} m</strong>`;
    };
    container.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  }
};
