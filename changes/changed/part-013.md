# Changed — Bundle Modifications Report (Part 013 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `13 / 77` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/240.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/240.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0)

#### 9. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L48-L75` → after: `L407-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L407-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L407-L645) · [Before (L48-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L48-L75)

```diff
-       }(CC, (async CC => {
-         const lC = await async function(CC, DC) {
-           const lC = new AbortController,
-             oC = () => {
-               lC.abort()
-             };
-           DC.addEventListener("abort", oC);
-           try {
-             const DC = await Promise.all(CC.map((async CC => {
-               try {
-                 const DC = await fetch(CC, {
-                   signal: lC.signal
-                 });
-                 if (!DC.ok) throw new Error(`HTTP ${DC.status}`);
-                 return [CC, await DC.blob()]
-               } catch (DC) {
- ... (12 more removed lines; see GitHub link above)
+       }
+       burst(FF) {
+         const {
+           timeline: jF,
+           tier: pF,
+           fx: HF
+         } = this.options;
+         if (this.popped) return;
+         this.popped = !0, this.markOpened();
+         const oF = jF => Math.max(0, jF - FF),
+           vF = {
+             duration: 620,
+             easing: VF
+           };
+         this.animate(this.parts.lid, [{
+           transform: "translateY(-0.36em)"
+ ... (223 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L80-L81` → after: `L650-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L650-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L650-L748) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L80-L81)

```diff
-       const lC = bC.n.from(CC, DC ? bC.k.Optional : bC.k.Error);
-       return lC.code !== bC.k.Fetch && lC.code !== bC.k.Error && (0, vC.e)(lC.message), lC
+       return UF(18, jF, ((jF, pF) => {
+         jF.fillStyle = FF, jF.beginPath(), jF.moveTo(pF / 2, 0), jF.lineTo(.85 * pF, .55 * pF), jF.lineTo(pF / 2, pF), jF.lineTo(.2 * pF, .45 * pF), jF.closePath(), jF.fill(), jF.fillStyle = "rgba(255,255,255,0.55)", jF.beginPath(), jF.moveTo(pF / 2, 0), jF.lineTo(.6 * pF, .5 * p … [truncated]
+       }))
+     }
+ 
+     function wF(FF, jF) {
+       return UF(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, jF, ((jF, pF) => {
+         const HF = pF / 2;
+         jF.fillStyle = FF, jF.beginPath();
+         for (let FF = 0; FF < 10; FF++) {
+           const pF = FF % 2 === 0 ? HF : .45 * HF,
+             oF = -Math.PI / 2 + FF * Math.PI / 5;
+           jF.lineTo(HF + Math.cos(oF) * pF, HF + Math.sin(oF) * pF)
+         }
+         jF.closePath(), jF.fill()
+       }))
+ ... (83 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L85` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L752) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L85)

```diff
-       return CC.message ? new Error(`the texture worker failed: ${CC.message}`) : new bC.n(bC.k.Load, "the texture worker failed to start")
+       return FF[Math.floor(Math.random() * FF.length)]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L88-L91` → after: `L755-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L755-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L755-L766) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L88-L91)

```diff
-       constructor(CC) {
-         this.worker = CC, this.failure = void 0, this.abandonStep = null, CC.addEventListener("error", (CC => {
-           CC.preventDefault(), this.failure ??= iC(CC)
-         }))
+       constructor(FF, jF) {
+         var pF, HF, oF;
+         this.canvas = FF, this.options = jF, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const jF = Math.min(FF - this.lastAt, 50);
+           this.lastAt = FF, this.spawnLingering(jF), this.step(jF), this.draw();
+           const pF = FF < this.embersUntil || FF < this.rainUntil;
+           this.frame = this.particles.length > 0 || pF ? requestAnimationFrame(this.Mq) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = FF.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, jF.phone ? 1.5 : 2), this.sprites = (pF = jF.wrap, HF = AF[jF.tier], oF = this.scale, {
+           burst: uF[pF](oF),
+           spark: cF(HF, oF),
+           rain: [wF("#ffc83d", oF, 16), eF("#ffc83d", oF), eF("#fff1b8", oF)]
+         }), this.resize()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L93-L202` → after: `L768-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L768-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L768-L813) · [Before (L93-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L93-L202)

```diff
-       static async generateRequired(CC, DC, lC, PC) {
-         let AC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bC.b,
-           vC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const hC = (0, LC.k)();
-         if (null !== hC) throw yC(new bC.n(bC.k.Load, hC), !1);
-         let kC;
-         const iC = new AbortController;
-         try {
-           kC = new XC(function() {
-             try {
-               return new KC
-             } catch (CC) {
-               throw new bC.n(bC.k.Load, `the texture worker failed to start: ${(0,cC.e)(CC)}`)
-             }
-           }());
-           const hC = (0, LC.e)().catch((CC => {
- ... (94 more removed lines; see GitHub link above)
+       resize() {
+         const {
+           clientWidth: FF,
+           clientHeight: jF
+         } = this.canvas;
+         this.canvas.width = Math.round(FF * this.scale), this.canvas.height = Math.round(jF * this.scale)
+       }
+       count(FF) {
+         return Math.round(this.options.phone ? FF / 2 : FF)
+       }
+       add(FF) {
+         this.particles.push({
+           motion: "fall",
+           Bx: 0,
+           vy: 0,
+           gravity: 0,
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L205-L214` → after: `L816-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L816-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L816-L834) · [Before (L205-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L205-L214)

```diff
-       async generateOptional() {
-         let CC;
-         try {
-           CC = await this.request({
-             type: "optional"
-           }, [])
-         } catch (DC) {
-           throw yC(DC, !0)
-         } finally {
-           this.terminate()
+       burst(FF, jF, pF, HF) {
+         const oF = rF[this.options.wrap];
+         for (let vF = 0; vF < this.count(pF); vF++) {
+           const pF = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             vF = kF(oF.speed);
+           this.add({
+             sprite: PF(this.sprites.burst),
+             x: FF + 30 * (Math.random() - .5),
+             y: jF,
+             Bx: Math.cos(pF) * vF,
+             vy: Math.sin(pF) * vF,
+             gravity: oF.gravity,
+             drag: oF.drag,
+             spin: 14 * (Math.random() - .5),
+             flutterSpeed: oF.flutter ? kF([8, 16]) : 0,
+             size: kF([.7, 1.15]),
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L216-L228` → after: `L836-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L836-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L836-L908) · [Before (L216-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L216-L228)

```diff
-         return QC(CC.warnings),
-           function(CC) {
-             let {
-               blocks: DC,
-               counts: lC,
-               values: oC
-             } = CC;
-             const aC = {};
-             let PC = 0;
-             for (const [AC, KC] of kC(DC).entries()) {
-               const CC = [];
-               for (let DC = 0; DC < lC[AC]; DC++, PC += 3) CC.push([oC[PC], oC[PC + 1], oC[PC + 2]]);
-               aC[KC] = CC
+         for (let vF = 0; vF < this.count(16 + 8 * this.options.tier); vF++) {
+           const pF = Math.random() * Math.PI * 2,
+             HF = kF([300, 900]);
+           this.add({
+             sprite: this.sprites.spark,
+             x: FF,
+             y: jF,
+             Bx: Math.cos(pF) * HF,
+             vy: Math.sin(pF) * HF,
+             gravity: 200,
+             drag: .05,
+             size: kF([.4, .9]),
+             lifeMs: kF([350, 700]),
+             additive: !0
+           })
+         }
+ ... (57 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L230-L231` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L910-L911) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L230-L231)

```diff
-             return aC
-           }(CC)
+             HF.rotation += HF.spin * jF, HF.flutter += HF.flutterSpeed * jF, this.particles[pF++] = HF
+           } this.particles.length = pF
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L233` → after: `L913-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L913-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L913-L954) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L233)

```diff
-       terminate() {
+       draw() {
+         const FF = this.context;
+         if (FF) {
+           FF.setTransform(1, 0, 0, 1, 0, 0), FF.clearRect(0, 0, this.canvas.width, this.canvas.height);
+           for (const jF of this.particles) {
+             const pF = jF.ageMs / jF.lifeMs,
+               HF = "converge" === jF.motion ? .35 + .65 * pF : Math.min(1, 4 * (1 - pF)),
+               oF = jF.size,
+               vF = Math.cos(jF.rotation) * oF,
+               WF = Math.sin(jF.rotation) * oF,
+               tF = 0 === jF.flutterSpeed ? 1 : Math.cos(jF.flutter);
+             FF.globalAlpha = HF, FF.globalCompositeOperation = jF.additive ? "lighter" : "source-over", FF.setTransform(vF * tF, WF * tF, -WF, vF, jF.x * this.scale, jF.y * this.scale);
+             const {
+               image: KF
+             } = jF.sprite;
+             FF.drawImage(KF, -KF.width / 2, -KF.height / 2)
+ ... (26 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L235-L245` → after: `L956-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L956-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L956-L966) · [Before (L235-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L235-L245)

```diff
-         this.worker.terminate(), null === (CC = this.abandonStep) || void 0 === CC || CC.call(this)
-       }
-       request(CC, DC, lC) {
-         return new Promise(((oC, aC) => {
-           if (void 0 !== this.failure) return void aC(this.failure);
-           let PC = bC.q.None,
-             AC = 0,
-             KC = null;
-           const LC = () => {
-             var CC;
-             null === (CC = KC) || void 0 === CC || CC.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
+         const pF = bF.m.find((jF => jF.id === FF));
+         return null !== (jF = null === pF || void 0 === pF ? void 0 : pF.id) && void 0 !== jF ? jF : "classic"
+       }(RF.wrap), TF = (LF = RF.gems) >= dF[3] ? 3 : LF >= dF[2] ? 2 : 1;
+       var LF;
+       const xF = `${XF}:t${TF}`,
+         [aF] = (0, HF.useState)((() => function(FF, jF) {
+           const [pF] = FF.cosmeticPacks;
+           let HF = null;
+           if ((0, Fj.h)(FF) ? HF = "rank" : void 0 === pF && FF.premiumCurrency > 0 && (HF = "gems"), void 0 === pF) return {
+             cosmetics: jF,
+             badge: HF
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L247-L267` → after: `L968-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L968-L972) · [Before (L247-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L247-L267)

```diff
-           this.abandonStep = () => {
-             LC(), aC(new Error("the texture worker was terminated"))
-           }, this.worker.onmessage = DC => {
-             let {
-               data: vC
-             } = DC;
-             var cC;
-             if ("progress" === vC.type) return PC = vC.stage, AC = vC.wasmBytes, void(null === (cC = KC) || void 0 === cC || cC.restart(PC === bC.q.Generating ? bC.e : bC.i));
-             "sheet" === vC.type && lC ? lC(vC.sheet, vC.pixels) : (LC(), "failed" === vC.type ? aC(vC.moduleLoad ? new bC.n(bC.k.Load, vC.reason) : function(CC, DC) {
-               let {
-                 reason: lC,
-                 stack: oC
-               } = CC;
-               const aC = new Error(RC(lC, DC));
-               void 0 !== oC && (aC.stack = oC);
-               return aC
- ... (5 more removed lines; see GitHub link above)
+           const oF = (0, jj.g)(pF),
+             vF = void 0 === oF ? void 0 : pj.c[oF];
+           if (void 0 !== vF) return {
+             cosmetics: vF.cosmetics,
+             badge: HF
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L269-L276` → after: `L974-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L974-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L974-L980) · [Before (L269-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L269-L276)

```diff
-           try {
-             this.worker.postMessage(CC, DC), KC = (0, bC.s)((() => {
-               LC();
-               const DC = new bC.n("required" === CC.type ? `${bC.k.Stalled}${PC}` : bC.k.Optional, RC("the texture worker stopped responding", AC));
-               aC(DC)
-             }))
-           } catch (vC) {
-             LC(), aC(vC)
+           const WF = {
+               ...jF
+             },
+             tF = new Set;
+           for (const KF of (0, Hj.i)(pF)) {
+             const [FF, jF] = KF.split("|");
+             tF.has(FF) || (tF.add(FF), WF[FF] = jF)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L278` → after: `L982-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L982-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L982-L1212) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L278)

```diff
-         }))
+           return {
+             cosmetics: WF,
+             badge: HF
+           }
+         }(RF.items, {
+           ...oF.getPlayerCosmetics()
+         }))),
+         [VF, nF] = (0, HF.useState)("arrive"),
+         [UF, eF] = (0, HF.useState)(0),
+         [GF, SF] = (0, HF.useState)(!1),
+         [wF, cF] = (0, HF.useState)(!1),
+         [uF, rF] = (0, HF.useState)(!1),
+         kF = (0, HF.useRef)(null),
+         PF = (0, HF.useRef)(null),
+         Wj = {
+           box: (0, HF.useRef)(null),
+ ... (215 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L283` → after: `L1236-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1236-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L1236-L1339) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L283)

```diff
-       return DC > 0 ? `${CC}, its module's memory ${Math.round(DC/2**20)} MiB` : CC
+       FF instanceof Promise ? FF.then(jF).catch((FF => {
+         console.error("Couldn't open the preview", FF)
+       })) : jF(FF)
+     }
+     class zF {
+       constructor(FF) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, KF(FF, (FF => {
+           this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
+         }))
+       }
+       show(FF) {
+         var jF;
+         this.view = FF, null === (jF = this.opened) || void 0 === jF || jF.show(FF)
+       }
+       resize(FF, jF) {
+         var pF;
+ ... (88 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L286` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L1342) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L286)

```diff
-   37981: (CC, DC, lC) => {
+   36104: (FF, jF, pF) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L288-L289` → after: `L1344-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1344-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L1344-L1381) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L288-L289)

```diff
-       c: () => oC,
-       f: () => aC,
+       b: () => HF.c,
+       e: () => HF.f,
+       f: () => HF.i
+     });
+     var HF = pF(36108);
+     class oF {
+       constructor(FF) {
+         this.load = FF, this.loaded = null, this.loading = null
+       }
+       run(FF) {
+         return null !== this.loaded ? FF(this.loaded) : (this.loading ??= this.load().then((FF => (this.loaded = FF, FF)), (FF => {
+           throw this.loading = null, FF
+         })), this.loading.then(FF))
+       }
+     }
+     class vF {
+ ... (22 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L293-L294` → after: `L1385-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1385-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L1385-L1386) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L293-L294)

```diff
-     const oC = 1024,
-       aC = 1024 * oC;
+     var HF = pF(654),
+       oF = pF(2511);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L297` → after: `L1389-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1389-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L1389-L1394) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L297)

```diff
-       return 2 ** Math.floor(Math.log2(Math.max(1, CC / aC)))
+       return FF === (0, oF.g)().OE ? (0, oF.g)().XE : FF
+     }
+ 
+     function WF(FF, jF) {
+       const pF = vF(jF);
+       return String(pF) === String(FF.XE) ? FF.XE : pF
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L301` → after: `L1398-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1398-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L1398-L1403) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L301)

```diff
-       return (CC / aC).toFixed(1)
+       return !(0, HF.P)(FF) && vF(FF) === (0, oF.g)().XE
+     }
+     const KF = "gravity";
+ 
+     function zF() {
+       return (0, oF.g)().physics[KF][1]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L304-L313` → after: `L1406-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1406-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L1406-L1509) · [Before (L304-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L304-L313)

```diff
-   37970: CC => {
-     CC.exports = function(CC, DC, lC, oC) {
-       var aC = self || window;
-       try {
-         try {
-           var PC;
-           try {
-             PC = new aC.Blob([CC])
-           } catch (vC) {
-             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
+   38721: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => XF
+     });
+     var HF = pF(38723),
+       oF = pF(182),
+       vF = pF(6131),
+       WF = pF(38729),
+       tF = pF(38736),
+       KF = pF(38795),
+       zF = pF(38745),
+       CF = pF(375),
+       qF = pF.n(CF),
+       gF = pF(2511),
+       iF = pF(38790),
+       lF = pF(23),
+ ... (88 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L315-L320` → after: `L1511-L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1511-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L1511-L1577) · [Before (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L315-L320)

```diff
-           var AC = aC.URL || aC.webkitURL,
-             KC = AC.createObjectURL(PC),
-             LC = new aC[DC](KC, lC);
-           return AC.revokeObjectURL(KC), LC
-         } catch (vC) {
-           return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
+         };
+         return HF
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, WF.f)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(FF) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", FF), this._howl.volume(FF)
+ ... (51 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L322-L324` → after: `L1579-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1579-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/240.js#L1579-L1654) · [Before (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/240.js#L322-L324)

```diff
-       } catch (vC) {
-         if (!oC) throw Error("Inline worker is not supported");
-         return new aC[DC](oC, lC)
+         const JF = (0, gF.g)(),
+           RF = Array.isArray(WF) ? WF : JF.HO.LJ(WF),
+           DF = JF.HO.LJ(JF.XE);
+         if (!RF || qF().sqrDist(RF, DF) > tF * tF) return OF;
+         let YF;
+         if (!CF) {
+           if (!this.spatialVoices.admit({
+               group: bF.has(sF) ? null : (0, ZF.g)(FF),
+               loudness: (0, ZF.e)(jF, qF().gt(RF, DF), KF),
+               startMs: performance.now(),
+               getDurationMs: () => {
+                 var FF, jF;
+                 return null !== (FF = null === (jF = YF) || void 0 === jF ? void 0 : jF.getDurationMs()) && void 0 !== FF ? FF : 0
+               },
+               isAlive: () => {
+                 var FF, jF;
+ ... (60 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/241.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/241.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774)

#### 1. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L5-L6614` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L4) · [Before (L5-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L5-L6614)

```diff
-   41961: (CC, DC, lC) => {
-     function oC() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function aC(CC) {
-       return CC instanceof Uint8Array && (!oC() || !Buffer.isBuffer(CC))
-     }
- 
-     function PC(CC) {
-       return CC instanceof ArrayBuffer
-     }
- 
-     function AC(CC) {
-       return !!oC() && Buffer.isBuffer(CC)
-     }
- ... (6594 more removed lines; see GitHub link above)
+   54690: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6616-L6617` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L6) · [Before (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L6616-L6617)

```diff
-       d: () => PC,
-       e: () => aC
+       d: () => vF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6619-L6693` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L8-L26) · [Before (L6619-L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L6619-L6693)

```diff
-     var oC = lC(42078);
-     const aC = new Uint8Array(0);
-     class PC {
-       constructor(CC, DC, lC, oC) {
-         let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-           AC = arguments.length > 5 ? arguments[5] : void 0,
-           KC = arguments.length > 6 ? arguments[6] : void 0;
-         if (this.data = CC, this.type = DC, this.timestamp = lC, this.duration = oC, this.sequenceNumber = PC, CC === aC && void 0 === AC) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
-         if (void 0 === AC && (AC = CC.byteLength), !(CC instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
-         if ("key" !== DC && "delta" !== DC) throw new TypeError('type must be either "key" or "delta".');
-         if (!Number.isFinite(lC)) throw new TypeError("timestamp must be a number.");
-         if (!Number.isFinite(oC) || oC < 0) throw new TypeError("duration must be a non-negative number.");
-         if (!Number.isFinite(PC)) throw new TypeError("sequenceNumber must be a number.");
-         if (!Number.isInteger(AC) || AC < 0) throw new TypeError("byteLength must be a non-negative integer.");
-         if (void 0 !== KC && ("object" !== typeof KC || !KC)) throw new TypeError("sideData, when provided, must be an object.");
-         if (void 0 !== KC?.alpha && !(KC.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
- ... (59 more removed lines; see GitHub link above)
+     var HF = pF(51),
+       oF = pF(4049);
+ 
+     function vF(FF, jF, pF) {
+       const vF = (0, HF.useRef)(null),
+         {
+           width: WF,
+           height: tF
+         } = (0, oF.d)(FF);
+       (0, HF.useEffect)((() => {
+         const pF = jF(FF.current);
+         return vF.current = pF, () => {
+           pF.close(), vF.current = null
+         }
+       }), [FF, jF]), (0, HF.useEffect)((() => {
+         WF <= 0 || tF <= 0 || vF.current.resize(WF, tF)
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6696` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L29) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L6696)

```diff
-   42169: (CC, DC, lC) => {
+   54685: (FF, jF, pF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6700-L6702` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L32-L33) · [Before (L6700-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L6700-L6702)

```diff
-       e: () => JC,
-       i: () => tC,
-       m: () => xC
+       g: () => qF,
+       h: () => KF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6704-L6755` → after: `L35-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L35-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L35-L44) · [Before (L6704-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L6704-L6755)

```diff
-     var oC = lC(42078),
-       aC = lC(42120),
-       PC = function(CC, DC, lC) {
-         if (null !== DC && void 0 !== DC) {
-           if ("object" !== typeof DC && "function" !== typeof DC) throw new TypeError("Object expected.");
-           var oC, aC;
-           if (lC) {
-             if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
-             oC = DC[Symbol.asyncDispose]
-           }
-           if (void 0 === oC) {
-             if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
-             oC = DC[Symbol.dispose], lC && (aC = oC)
-           }
-           if ("function" !== typeof oC) throw new TypeError("Object not disposable.");
-           aC && (oC = function() {
- ... (36 more removed lines; see GitHub link above)
+     var HF = pF(39464),
+       oF = pF(41045);
+ 
+     function vF(FF, jF) {
+       let [pF, HF, oF] = FF;
+       return [0, .5, 1].map((FF => ({
+         timeFraction: FF,
+         rotation: {
+           jW: "catmull-rom-spline",
+           point: [pF, HF, oF + (.5 === FF ? jF : 0)]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6757-L6772` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L46) · [Before (L6757-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L6757-L6772)

```diff
-       }("function" === typeof SuppressedError ? SuppressedError : function(CC, DC, lC) {
-         var oC = new Error(lC);
-         return oC.name = "SuppressedError", oC.error = CC, oC.suppressed = DC, oC
-       });
-     (0, oC.zc)();
-     let KC = -1 / 0,
-       LC = -1 / 0,
-       vC = null;
-     "undefined" !== typeof FinalizationRegistry && (vC = new FinalizationRegistry((CC => {
-       const DC = performance.now();
-       "video" === CC.type ? (DC - KC >= 1e3 && (aC.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), KC = DC), "undefined" !== typeof V … [truncated]
-     })));
-     class bC {
-       constructor() {
-         this._referenceCount = 0, this._lastAllocationBuffer = null
-       }
+       })))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6774-L7063` → after: `L48-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L48-L59) · [Before (L6774-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L6774-L7063)

```diff
-     const cC = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
-       hC = new Set(cC);
-     class kC {
-       get codedWidth() {
-         return this.visibleRect.width
-       }
-       get codedHeight() {
-         return this.visibleRect.height
-       }
-       get displayWidth() {
-         return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight
-       }
-       get displayHeight() {
-         return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth
-       }
-       get microsecondTimestamp() {
- ... (274 more removed lines; see GitHub link above)
+ 
+     function WF(FF, jF, pF) {
+       return {
+         rv: 3200,
+         loop: !0,
+         Pv: {
+           Root: {
+             timeline: [0, .5, 1].map((FF => ({
+               timeFraction: FF,
+               position: {
+                 jW: "catmull-rom-spline",
+                 point: [0, .5 === FF ? .18 : 0, 0]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7065-L7260` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L61) · [Before (L7065-L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L7065-L7260)

```diff
-               oC && (aC[DC + 3] = 255)
-             }
-         }
-         return vC
-       }
-       toVideoFrame() {
-         if (this._closed) throw new Error("VideoSample is closed.");
-         if ((0, oC.O)(null !== this._data), this._data instanceof bC) {
-           if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
-           const CC = this._data.getDataPlanes();
-           if ((0, oC._b)(CC)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
-           const DC = CC.reduce(((CC, DC) => CC + DC.data.byteLength), 0),
-             lC = new Uint8Array(DC);
-           let aC = 0;
-           const PC = [];
-           for (const oC of CC) lC.set(oC.data, aC), PC.push(aC), aC += oC.data.byteLength;
- ... (180 more removed lines; see GitHub link above)
+             })))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7262-L7266` → after: `L63-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L63-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L63-L77) · [Before (L7262-L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L7262-L7266)

```diff
-           alpha: CC.alpha ?? "keep"
-         };
-         for (const kC of QC) {
-           let CC = kC(this, hC);
-           if ((0, oC._b)(CC) && (CC = await CC), null !== CC) return CC
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((FF => ({
+               timeFraction: FF,
+               rotation: {
+                 jW: "catmull-rom-spline",
+                 point: [0, .25 === FF ? .12 : .75 === FF ? -.12 : 0, 0]
+               }
+             })))
+           },
+           ArmLeftMesh: {
+             timeline: vF(FF, pF)
+           },
+           ArmRightMesh: {
+             timeline: vF(jF, -pF)
+           }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7310-L7361` → after: `L81-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L81-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L81-L116) · [Before (L7310-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L7310-L7361)

```diff
-     const QC = [],
-       rC = [];
-     let yC = 0;
-     const iC = (CC, DC) => {
-       for (const oC of rC)
-         if (oC.canvas.width === CC && oC.canvas.height === DC) return oC.age = yC++, {
-           canvas: oC.canvas,
-           context: oC.context,
-           isNew: !1
-         };
-       let lC;
-       if ("undefined" !== typeof OffscreenCanvas) lC = new OffscreenCanvas(CC, DC);
-       else {
-         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
-         lC = document.createElement("canvas"), lC.width = CC, lC.height = DC
-       }
- ... (36 more removed lines; see GitHub link above)
+     const tF = WF([0, 0, 0], [0, 0, 0], .07),
+       KF = (0, oF.e)((0, HF.e)(tF), "mobIdle"),
+       zF = WF([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       CF = WF([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       qF = (0, oF.e)((0, HF.e)(zF), "gunReady"),
+       gF = (0, oF.e)((0, HF.e)(CF), "gunAimed")
+   },
+   41045: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => oF,
+       i: () => vF
+     });
+     const HF = new WeakMap;
+ 
+     function oF(FF, jF) {
+       return HF.set(FF, jF), FF
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7364-L7523` → after: `L119-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L119-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L119-L123) · [Before (L7364-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L7364-L7523)

```diff
-     const RC = CC => "undefined" !== typeof VideoFrame && CC instanceof VideoFrame,
-       EC = (CC, DC, lC) => {
-         const aC = Math.min(CC.left, DC),
-           PC = Math.min(CC.top, lC),
-           AC = Math.min(CC.width, DC - aC),
-           KC = Math.min(CC.height, lC - PC);
-         return (0, oC.O)(AC >= 0), (0, oC.O)(KC >= 0), {
-           left: aC,
-           top: PC,
-           width: AC,
-           height: KC
-         }
-       },
-       xC = (CC, DC) => {
-         if (!CC || "object" !== typeof CC) throw new TypeError(DC + "crop, when provided, must be an object.");
-         if (!Number.isInteger(CC.left) || CC.left < 0) throw new TypeError(DC + "crop.left must be a non-negative integer.");
- ... (144 more removed lines; see GitHub link above)
+     const vF = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7525-L7535` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L125-L128) · [Before (L7525-L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L7525-L7535)

```diff
-       BC = (CC, DC) => {
-         if (null === CC) return !0;
-         const lC = uC(CC);
-         for (let oC = 0; oC < lC.length; oC++) {
-           const CC = lC[oC],
-             aC = CC.widthDivisor,
-             PC = CC.heightDivisor;
-           if ((DC.x || 0) % aC !== 0) return !1;
-           if ((DC.y || 0) % PC !== 0) return !1
-         }
-         return !0
+       WF = {
+         ...vF,
+         radius: 33,
+         target: [0, 3.9, 0]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7537-L7573` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L130-L135) · [Before (L7537-L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L7537-L7573)

```diff
-       sC = (CC, DC, lC) => {
-         const oC = uC(DC),
-           aC = oC.length;
-         if (void 0 !== lC && lC.length !== aC) throw new TypeError(`Layout must have ${aC} planes.`);
-         let PC = 0;
-         const AC = [],
-           KC = [];
-         for (let LC = 0; LC < aC; LC++) {
-           const DC = oC[LC],
-             aC = DC.sampleBytes,
-             vC = DC.widthDivisor,
-             bC = DC.heightDivisor,
-             cC = {
-               destinationOffset: 0,
-               destinationStride: 0,
-               sourceTop: 0,
- ... (21 more removed lines; see GitHub link above)
+       tF = {
+         player: vF,
+         store: WF,
+         showcase: {
+           ...WF,
+           target: [0, 1.9, 0]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7575-L7580` → after: `L137-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L137-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L137-L142) · [Before (L7575-L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L7575-L7580)

```diff
-       },
-       ZC = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
-     class UC {
-       constructor() {
-         this._referenceCount = 0
-       }
+       };
+ 
+     function KF(FF, jF) {
+       FF instanceof Promise ? FF.then(jF).catch((FF => {
+         console.error("Couldn't open the preview", FF)
+       })) : jF(FF)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7590-L7738` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L146-L148) · [Before (L7590-L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L7590-L7738)

```diff
-         if (this._closed = !1, qC(CC)) {
-           if (null === CC.format) throw new TypeError("AudioData with null format is not supported.");
-           this._data = CC, this.format = CC.format, this.sampleRate = CC.sampleRate, this.numberOfFrames = CC.numberOfFrames, this.numberOfChannels = CC.numberOfChannels, this.timestamp = CC.timestamp / 1e6, this.duration = CC.numberOfFrames / CC.sampleRate
-         } else if (CC instanceof UC) {
-           if (this._data = CC, CC._referenceCount++, this.format = CC.getFormat(), !ZC.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
-           if (this.sampleRate = CC.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
-           if (this.numberOfFrames = CC.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
-           if (this.numberOfChannels = CC.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
-           if (this.timestamp = CC.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
-           this.duration = this.numberOfFrames / this.sampleRate
-         } else {
-           if (!CC || "object" !== typeof CC) throw new TypeError("Invalid AudioDataInit: must be an object.");
-           if (!ZC.has(CC.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
-           if (!Number.isFinite(CC.sampleRate) || CC.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
-           if (!Number.isInteger(CC.numberOfChannels) || 0 === CC.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
-           if (!Number.isFinite(CC?.timestamp)) throw new TypeError("init.timestamp must be a number.");
- ... (133 more removed lines; see GitHub link above)
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, KF(FF, (FF => {
+           this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
+         }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7740-L7757` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L150-L152) · [Before (L7740-L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L7740-L7757)

```diff
-       clone() {
-         if (this._closed) throw new Error("AudioSample is closed.");
-         if (this._data instanceof UC) {
-           const CC = new TC(this._data);
-           return CC.setTimestamp(this.timestamp), CC
-         }
-         if (qC(this._data)) {
-           const CC = new TC(this._data.clone());
-           return CC.setTimestamp(this.timestamp), CC
-         }
-         return new TC({
-           format: this.format,
-           sampleRate: this.sampleRate,
-           numberOfFrames: this.numberOfFrames,
-           numberOfChannels: this.numberOfChannels,
-           timestamp: this.timestamp,
- ... (2 more removed lines; see GitHub link above)
+       show(FF) {
+         var jF;
+         this.view = FF, null === (jF = this.opened) || void 0 === jF || jF.show(FF)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7759-L7791` → after: `L154-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L154-L159) · [Before (L7759-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L7759-L7791)

```diff
-       trim(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
-         if (!Number.isInteger(CC) || CC < 0) throw new TypeError("startFrame must be a non-negative integer.");
-         if (!Number.isInteger(DC) || DC < 0) throw new TypeError("endFrame must be a non-negative integer.");
-         if (CC > this.numberOfFrames) throw new RangeError("startFrame out of range.");
-         if (DC > this.numberOfFrames) throw new RangeError("endFrame out of range.");
-         if (DC < CC) throw new RangeError("endFrame must not be less than startFrame.");
-         if (this._closed) throw new Error("AudioSample is closed.");
-         const lC = DC - CC,
-           oC = dC(this.format);
-         let aC;
-         if (MC(this.format)) {
-           const DC = lC * oC;
-           if (aC = new Uint8Array(DC * this.numberOfChannels), lC > 0)
-             for (let oC = 0; oC < this.numberOfChannels; oC++) this.copyTo(aC.subarray(oC * DC, (oC + 1) * DC), {
-               planeIndex: oC,
- ... (17 more removed lines; see GitHub link above)
+       resize(FF, jF) {
+         var pF;
+         this.size = {
+           width: FF,
+           height: jF
+         }, null === (pF = this.opened) || void 0 === pF || pF.resize(FF, jF)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L7794-L7912` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L162-L163) · [Before (L7794-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L7794-L7912)

```diff
-         this._closed || (vC?.unregister(this), this._data instanceof UC ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : qC(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
-       }
-       toAudioData() {
-         if (this._closed) throw new Error("AudioSample is closed.");
-         return this._data instanceof UC ? this._createAudioDataFromData() : qC(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
-           format: this.format,
-           sampleRate: this.sampleRate,
-           numberOfFrames: this.numberOfFrames,
-           numberOfChannels: this.numberOfChannels,
-           timestamp: this.microsecondTimestamp,
-           data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
-         })
-       }
-       _createAudioDataFromData() {
-         if (MC(this.format)) {
-           const CC = this.allocationSize({
- ... (103 more removed lines; see GitHub link above)
+         var FF;
+         this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8083-L8117` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L168-L170) · [Before (L8083-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8083-L8117)

```diff
-         this.preambleText = null, this.preambleEmitted = !1, this.options = CC
-       }
-       parse(CC) {
-         let DC;
-         if (CC = CC.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), oC.lastIndex = 0, !this.preambleText) {
-           if (!aC.test(CC)) throw new Error("WebVTT preamble incorrect.");
-           DC = oC.exec(CC);
-           const lC = CC.slice(0, DC?.index ?? CC.length).trimEnd();
-           if (!lC) throw new Error("No WebVTT preamble provided.");
-           this.preambleText = lC, DC && (CC = CC.slice(DC.index), oC.lastIndex = 0)
-         }
-         for (; DC = oC.exec(CC);) {
-           const lC = CC.slice(0, DC.index),
-             aC = DC[1],
-             PC = DC.index + DC[0].length,
-             AC = CC.indexOf("\n", PC) + 1,
- ... (19 more removed lines; see GitHub link above)
+         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), KF(FF, (FF => {
+           this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(...this.size))
+         }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8119-L8131` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L172-L173) · [Before (L8119-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8119-L8131)

```diff
-     }
-     const KC = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
-       LC = CC => {
-         const DC = KC.exec(CC);
-         if (!DC) throw new Error("Expected match.");
-         return 36e5 * Number(DC[1] || "0") + 6e4 * Number(DC[2]) + 1e3 * Number(DC[3]) + Number(DC[4])
-       },
-       vC = CC => {
-         const DC = Math.floor(CC / 36e5),
-           lC = Math.floor(CC % 36e5 / 6e4),
-           oC = Math.floor(CC % 6e4 / 1e3),
-           aC = CC % 1e3;
-         return DC.toString().padStart(2, "0") + ":" + lC.toString().padStart(2, "0") + ":" + oC.toString().padStart(2, "0") + "." + aC.toString().padStart(3, "0")
+       get dev() {
+         return this.opened.dev
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8133-L8147` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L175-L177) · [Before (L8133-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8133-L8147)

```diff
-   },
-   42140: (CC, DC, lC) => {
-     var oC;
-     lC.d(DC, {
-       d: () => vC,
-       g: () => bC,
-       j: () => hC,
-       k: () => AC
-     });
-     var aC = lC(42146),
-       PC = lC(42078);
-     "undefined" !== typeof(oC || (oC = lC.t(aC, 2))) && (oC || (oC = lC.t(aC, 2)));
-     class AC extends PC.m {
-       constructor() {
-         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
+       isReady() {
+         var FF, jF;
+         return null !== (FF = null === (jF = this.opened) || void 0 === jF ? void 0 : jF.isReady()) && void 0 !== FF && FF
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8149-L8150` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L179-L181) · [Before (L8149-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8149-L8150)

```diff
-       _setMonotonicity(CC) {
-         !1 !== this._monotonicity && (this._monotonicity = CC)
+       setCosmetic(FF, jF) {
+         var pF;
+         null === (pF = this.opened) || void 0 === pF || pF.setCosmetic(FF, jF)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8152-L8156` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L183-L185) · [Before (L8152-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8152-L8156)

```diff
-       _dispatchWrite(CC, DC) {
-         this.onwrite?.(CC, DC), this._emit("write", {
-           start: CC,
-           end: DC
-         })
+       setNametag(FF) {
+         var jF;
+         null === (jF = this.opened) || void 0 === jF || jF.setNametag(FF)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8158-L8160` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L187-L189) · [Before (L8158-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8158-L8160)

```diff
-       slice(CC) {
-         if (!Number.isInteger(CC) || CC < 0) throw new TypeError("offset must be a non-negative integer.");
-         return new cC(this, CC)
+       playEmote(FF) {
+         var jF;
+         null === (jF = this.opened) || void 0 === jF || jF.playEmote(FF)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8162-L8177` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L191-L193) · [Before (L8162-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8162-L8177)

```diff
-     }
-     const KC = 65536,
-       LC = 2 ** 32;
-     class vC extends AC {
-       constructor() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         if (super(), this.buffer = null, this._maxPos = 0, !CC || "object" !== typeof CC) throw new TypeError("BufferTarget options, when provided, must be an object.");
-         if (void 0 !== CC.onFinalize && "function" !== typeof CC.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
-         if (this._options = CC, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
-           this._buffer = new ArrayBuffer(KC, {
-             maxByteLength: LC
-           })
-         } catch {
-           this._buffer = new ArrayBuffer(KC), this._supportsResize = !1
-         } else this._buffer = new ArrayBuffer(KC);
-         this._bytes = new Uint8Array(this._buffer)
+       setOrbit(FF) {
+         var jF;
+         null === (jF = this.opened) || void 0 === jF || jF.setOrbit(FF)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8179-L8190` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L195-L197) · [Before (L8179-L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8179-L8190)

```diff
-       _ensureSize(CC) {
-         let DC = this._buffer.byteLength;
-         for (; DC < CC;) DC *= 2;
-         if (DC !== this._buffer.byteLength) {
-           if (DC > LC) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
-           if (this._supportsResize) this._buffer.resize(DC);
-           else {
-             const CC = new ArrayBuffer(DC),
-               lC = new Uint8Array(CC);
-             lC.set(this._bytes, 0), this._buffer = CC, this._bytes = lC
-           }
-         }
+       resetCamera() {
+         var FF;
+         null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8192-L8194` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L199-L201) · [Before (L8192-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8192-L8194)

```diff
-       _start() {}
-       _write(CC, DC) {
-         this._ensureSize(DC + CC.byteLength), this._bytes.set(CC, DC), this._maxPos = Math.max(this._maxPos, DC + CC.byteLength), this._dispatchWrite(DC, DC + CC.byteLength)
+       async untilDrawn(FF) {
+         var jF;
+         await this.ready, await (null === (jF = this.opened) || void 0 === jF ? void 0 : jF.untilDrawn(FF))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8196-L8198` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L203-L205) · [Before (L8196-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8196-L8198)

```diff
-       async _flush() {}
-       async _finalize() {
-         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
+       resize() {
+         for (var FF, jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
+         this.size = pF, null === (FF = this.opened) || void 0 === FF || FF.resize(...pF)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8200-L8202` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L207-L209) · [Before (L8200-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8200-L8202)

```diff
-       async _close() {}
-       _getSlice(CC, DC) {
-         return this._bytes.slice(CC, DC)
+       close() {
+         var FF;
+         this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8205-L8208` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L212-L214) · [Before (L8205-L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8205-L8208)

```diff
-     class bC extends AC {
-       _start() {}
-       _write(CC, DC) {
-         this._dispatchWrite(DC, DC + CC.byteLength)
+     const qF = new class {
+       constructor() {
+         this.host = null, this.makeDefault = null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8210-L8212` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L216-L217) · [Before (L8210-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8210-L8212)

```diff
-       async _flush() {}
-       async _finalize() {
-         this._emit("finalized")
+       setHost(FF) {
+         this.host = FF
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8214-L8218` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L219-L220) · [Before (L8214-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8214-L8218)

```diff
-       async _close() {}
-     }
-     class cC extends AC {
-       constructor(CC, DC) {
-         super(), this._baseTarget = CC, this._offset = DC
+       setDefaultHost(FF) {
+         this.makeDefault = FF
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8220-L8222` → after: `L222-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L222-L227) · [Before (L8220-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8220-L8222)

```diff
-       _start() {}
-       _write(CC, DC) {
-         this._baseTarget._write(CC, this._offset + DC), this._dispatchWrite(DC, DC + CC.byteLength)
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
+         }
+         return this.host
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8224-L8225` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L229-L230) · [Before (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8224-L8225)

```diff
-       _flush() {
-         return this._baseTarget._flush()
+       openMob(FF) {
+         return new zF(this.current().openMob(FF))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8227-L8228` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L232-L233) · [Before (L8227-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8227-L8228)

```diff
-       async _finalize() {
-         this._emit("finalized")
+       openPet(FF) {
+         return new zF(this.current().openPet(FF))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8230-L8232` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L235-L236) · [Before (L8230-L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8230-L8232)

```diff
-       async _close() {}
-       _setMonotonicity(CC) {
-         super._setMonotonicity(CC), this._baseTarget._setMonotonicity(CC)
+       openMobLineup(FF) {
+         return new zF(this.current().openMobLineup(FF))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8234-L8238` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L238-L242) · [Before (L8234-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8234-L8238)

```diff
-     }
-     class hC {
-       constructor(CC, DC) {
-         if (this.rootPath = CC, this.getTarget = DC, "string" !== typeof CC) throw new TypeError("rootPath must be a string.");
-         if ("function" !== typeof DC) throw new TypeError("getTarget must be a function.")
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(FF, jF) {
+         return new CF(this.current().openCharacter(FF, jF))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8242-L8248` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L246) · [Before (L8242-L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8242-L8248)

```diff
-   42125: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => oC
-     });
-     const oC = "Mediabunny v1.61.3"
-   },
-   42136: (CC, DC, lC) => {
+   36104: (FF, jF, pF) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8250` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L248-L250) · [Before (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8250)

```diff
-       b: () => aC
+       b: () => HF.c,
+       e: () => HF.f,
+       f: () => HF.i
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L252) · [Before (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8252)

```diff
-     var oC = lC(42078);
+     var HF = pF(36108);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8254-L8265` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L254-L255) · [Before (L8254-L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8254-L8265)

```diff
-       constructor(CC, DC) {
-         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, CC._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
-         this.target = CC, CC._setMonotonicity(DC), CC._writerAcquired = !0
-       }
-       start() {
-         (0, oC.O)(!this.started), this.target._start(), this.started = !0
-       }
-       write(CC) {
-         (0, oC.O)(this.started && !this.finalized), this.maybeTrackWrites(CC), this.target._write(CC, this.pos), this.pos += CC.byteLength
-       }
-       seek(CC) {
-         this.pos = CC
+       constructor(FF) {
+         this.load = FF, this.loaded = null, this.loading = null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8267-L8268` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L257-L260) · [Before (L8267-L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8267-L8268)

```diff
-       getPos() {
-         return this.pos
+       run(FF) {
+         return null !== this.loaded ? FF(this.loaded) : (this.loading ??= this.load().then((FF => (this.loaded = FF, FF)), (FF => {
+           throw this.loading = null, FF
+         })), this.loading.then(FF))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8270-L8271` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L262-L265) · [Before (L8270-L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8270-L8271)

```diff
-       async flush() {
-         return (0, oC.O)(this.started && !this.finalized), this.target._flush()
+     }
+     class vF {
+       constructor() {
+         this.sharesCharacter = !0, this.mobScene = new oF((() => Promise.all([pF.e(89), pF.e(278), pF.e(277), pF.e(302), pF.e(119), pF.e(303), pF.e(93), pF.e(90), pF.e(300), pF.e(91), pF.e(92), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(322), pF.e(274), pF.e(290) … [truncated]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8273-L8274` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L267-L268) · [Before (L8273-L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8273-L8274)

```diff
-       async finalize() {
-         (0, oC.O)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
+       openMob(FF) {
+         return this.mobScene.run((jF => jF.openMobPreview(FF)))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8276-L8290` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L270-L271) · [Before (L8276-L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8276-L8290)

```diff
-       maybeTrackWrites(CC) {
-         if (!this.trackedWrites) return;
-         let DC = this.getPos();
-         if (DC < this.trackedStart) {
-           if (DC + CC.byteLength <= this.trackedStart) return;
-           CC = CC.subarray(this.trackedStart - DC), DC = 0
-         }
-         const lC = DC + CC.byteLength - this.trackedStart;
-         let oC = this.trackedWrites.byteLength;
-         for (; oC < lC;) oC *= 2;
-         if (oC !== this.trackedWrites.byteLength) {
-           const CC = new Uint8Array(oC);
-           CC.set(this.trackedWrites, 0), this.trackedWrites = CC
-         }
-         this.trackedWrites.set(CC, DC - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, DC + CC.byteLength)
+       openPet(FF) {
+         return this.mobScene.run((jF => jF.openPetPreview(FF)))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8292-L8293` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L273-L274) · [Before (L8292-L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8292-L8293)

```diff
-       startTrackingWrites() {
-         this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
+       openMobLineup(FF) {
+         return this.mobScene.run((jF => jF.openMobLineupPreview(FF)))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8295-L8302` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/241.js#L276-L277) · [Before (L8295-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/241.js#L8295-L8302)

```diff
-       stopTrackingWrites() {
-         if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
-         const CC = {
-           data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
-           start: this.trackedStart,
-           end: this.trackedEnd
-         };
-         return this.trackedWrites = null, CC
+       openCharacter(FF, jF) {
+         return this.characterScene.run((pF => pF.openCharacterPreview(FF, jF)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/242.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/242.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/242.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/242.js#L4)

```diff
-   43534: (CC, DC, lC) => {
+   54947: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/242.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/242.js#L6)

```diff
-       default: () => PC
+       MobPreview: () => qF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L8-L9` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/242.js#L8-L14) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/242.js#L8-L9)

```diff
-     var oC = lC(37970),
-       aC = lC.n(oC);
+     var HF = pF(51),
+       oF = pF(1233),
+       vF = pF.n(oF),
+       WF = pF(54690),
+       tF = pF(36104),
+       KF = pF(54685),
+       zF = pF(1429);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L11-L12` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/242.js#L16-L17) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/242.js#L11-L12)

```diff
-     function PC() {
-       return aC()('/*! For license information please see replayMoments.worker.ef875095.worker.js.LICENSE.txt */\n(()=>{var CC={14:(CC,DC,lC)=>{var oC=lC(17),aC=lC(26);CC.exports={Protocol:oC.Service,assemble:oC.assembleProtocol},aC.copyOwnProperties(oC,CC.exports)},17:(CC,DC,lC) … [truncated]
+     function CF(FF) {
+       return tF.f.openMob(FF)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L15-L24` → after: `L38-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L38-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/242.js#L38-L110) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/242.js#L15-L24)

```diff
-   37970: CC => {
-     CC.exports = function(CC, DC, lC, oC) {
-       var aC = self || window;
-       try {
-         try {
-           var PC;
-           try {
-             PC = new aC.Blob([CC])
-           } catch (vC) {
-             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
+   54690: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => vF
+     });
+     var HF = pF(51),
+       oF = pF(4049);
+ 
+     function vF(FF, jF, pF) {
+       const vF = (0, HF.useRef)(null),
+         {
+           width: WF,
+           height: tF
+         } = (0, oF.d)(FF);
+       (0, HF.useEffect)((() => {
+         const pF = jF(FF.current);
+         return vF.current = pF, () => {
+ ... (57 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/243.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/243.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L4)

```diff
-   54361: (CC, DC, lC) => {
+   38712: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L6-L7)

```diff
-       loadGlbAsset: () => SD,
-       loadGlbTree: () => jD
+       default: () => pj
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L9-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L8-L12) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L9-L11)

```diff
-     var oC = lC(40003),
-       aC = lC(157),
-       PC = lC(1323);
+     var HF = pF(51);
+     const oF = "newPlayerDeal",
+       vF = 36e5,
+       WF = [4, 12, 20, 20, 30];
+     const tF = 12 * vF;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L14` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L15) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L14)

```diff
-       return (0, aC.isDiscordClient)() ? `https://${PC.c.discordDomain}/${CC.href}` : CC.href
+       return FF - tF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L24-L25` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L18-L20) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L24-L25)

```diff
-     function cC() {
-       return bC()('(()=>{class CC extends Error{}function DC(DC,lC){const oC=DC._malloc(lC);if(0===oC)throw new CC(`Draco: the decoder\'s heap refused ${lC} bytes`);return oC}function lC(lC,oC,aC,PC){let AC=null,KC=null,LC=null;try{AC=new lC.Decoder,KC=new lC.DecoderBuffer,KC.Ini … [truncated]
+     function zF(FF, jF, pF) {
+       const HF = KF(pF);
+       return jF >= HF && jF < pF && (null === FF.lastShownAt || FF.lastShownAt < HF)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L44-L45` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L23) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L44-L45)

```diff
-     function uC() {
-       if (!iC) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
+     function CF(FF, jF) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L47-L48` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L25-L28) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L47-L48)

```diff
-         scriptUrl: CC,
-         wasmBinaryUrl: DC
+         arrival: pF,
+         now: HF,
+         endsAt: oF,
+         playedOnDevice: tF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L50-L73` → after: `L30-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L30-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L30-L59) · [Before (L50-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L50-L73)

```diff
-       return XC ??= (0, LC.R)(DC), XC.catch((() => {
-         XC = null
-       })), nC.workersStarted++, Promise.all([XC, (0, QC.o)()]).then((DC => {
-         let [lC] = DC;
-         return new Promise(((DC, oC) => {
-           const aC = new cC;
-           aC.onerror = CC => {
-             aC.onmessage = null, aC.onerror = null, aC.terminate(), oC(new Error("Draco: the decode worker failed to start" + (CC.message ? `: ${CC.message}` : " (its script did not load)")))
-           }, aC.onmessage = CC => {
-             let {
-               data: lC
-             } = CC;
-             aC.onmessage = null, aC.onerror = null, "initDone" === lC.id ? DC(aC) : (aC.terminate(), oC(new Error(`Draco: ${"initError"===lC.id?lC.message:"the worker did not start"}`)))
-           };
-           const PC = lC.slice().buffer,
-             AC = {
- ... (8 more removed lines; see GitHub link above)
+       return !(HF >= oF || !tF) && (!(!zF(FF, HF, oF) && 0 !== FF.shownCount && null !== FF.lastShownAt) || "open" === pF && HF - FF.lastShownAt >= (KF = FF.shownCount, WF[Math.min(Math.max(KF, 1), WF.length) - 1] * vF));
+       var KF
+     }
+     var qF = pF(344),
+       gF = pF(1692),
+       iF = pF(20),
+       lF = pF(3143),
+       sF = pF(4380),
+       ZF = pF(4389),
+       yF = pF(2242),
+       JF = pF(1324),
+       RF = pF(1252);
+     var DF = pF(1571),
+       hF = pF(29),
+       bF = pF(708),
+       OF = pF(3736),
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L76-L102` → after: `L62-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L62-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L62-L106) · [Before (L76-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L76-L102)

```diff
-       const DC = RC.indexOf(CC); - 1 !== DC && RC.splice(DC, 1);
-       const lC = EC.shift();
-       lC && BC(lC)
-     }
- 
-     function SC(CC, DC) {
-       CC.busy = !0, CC.releaseTimer && (clearTimeout(CC.releaseTimer), CC.releaseTimer = null);
-       CC.worker.then((lC => {
-         const oC = xC++;
-         lC.onmessage = aC => {
-           let {
-             data: PC
-           } = aC;
-           if (("decoded" === PC.id || "decodeError" === PC.id) && PC.seq === oC) {
-             if (lC.onmessage = null, lC.onerror = null, "decoded" === PC.id) return nC.decodes++, DC.resolve({
-               indices: PC.indices,
- ... (11 more removed lines; see GitHub link above)
+       let {
+         shownView: jF,
+         close: pF,
+         shownAt: oF
+       } = FF;
+       const {
+         t: vF
+       } = (0, LF.C)(), WF = (0, MF.S)(), {
+         purchaseUnderWay: tF,
+         notice: KF,
+         needsLogin: zF,
+         buyPack: CF
+       } = (0, EF.d)("popup", (() => {
+         pF(!1)
+       })), qF = null === WF;
+       (0, HF.useEffect)((() => {
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L104-L117` → after: `L108-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L108-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L108-L120) · [Before (L104-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L104-L117)

```diff
-         }, lC.onerror = oC => {
-           lC.onmessage = null, lC.onerror = null, lC.terminate(), DC.reject(new Error(`Draco: the decode worker failed: ${oC.message}`)), jC(CC)
-         };
-         const aC = {
-           id: "decode",
-           seq: oC,
-           data: DC.data,
-           attributeIds: DC.attributeIds,
-           expected: DC.expected
-         };
-         lC.postMessage(aC, [DC.data.buffer])
-       }), (lC => {
-         DC.reject(lC instanceof Error ? lC : new Error(String(lC))), jC(CC)
-       }))
+         }), (0, dF.jsx)(fF.f, {
+           notice: KF,
+           className: "SmallTextBold NewPlayerDealNotice"
+         }), (0, dF.jsx)(xF.H, {
+           className: "NewPlayerDealNoThanks",
+           onClick: () => {
+             iF((() => {
+               pF(!0)
+             }))
+           },
+           children: vF("newPlayerDeal:noThanks")
+         })]
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L121-L136` → after: `L124-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L124-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L124-L130) · [Before (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L121-L136)

```diff
-       const DC = RC.find((CC => !CC.busy));
-       if (DC) SC(DC, CC);
-       else {
-         if (wC ??= (0, kC.g)() ? 1 : function(CC, DC) {
-             const lC = CC ? Math.max(1, Math.min(Math.floor(.5 * CC), 4)) : 1;
-             return DC ? Math.min(lC, rC) : lC
-           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, hC.isMobile)()), RC.length < wC) {
-           const DC = {
-             worker: uC(),
-             busy: !0,
-             releaseTimer: null
-           };
-           return RC.push(DC), nC.mostWorkers = Math.max(nC.mostWorkers, RC.length), void SC(DC, CC)
-         }
-         EC.push(CC)
-       }
+       let {
+         arm: jF,
+         children: pF
+       } = FF;
+       return (0, HF.useEffect)((() => {
+         (0, MF.I)(!0)
+       }), []), (0, MF.V)(jF, "popup"), pF
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L139-L147` → after: `L133-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L133-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L133-L157) · [Before (L139-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L139-L147)

```diff
-     function sC(CC, DC, lC) {
-       return new Promise(((oC, aC) => {
-         BC({
-           data: new Int8Array(CC.buffer, CC.byteOffset, CC.byteLength).slice(),
-           attributeIds: DC,
-           expected: lC,
-           resolve: oC,
-           reject: aC
-         })
+     function AF(FF) {
+       let jF = null;
+       const pF = {
+         current: 1 / 0
+       };
+       let HF = () => {};
+       DF.NotificationProvider.showCustomPopup({
+         body: oF => (HF = oF, (0, dF.jsx)(BF, {
+           arm: FF.arm,
+           children: (0, dF.jsx)(nF, {
+             shownView: FF,
+             close: FF => {
+               jF ??= FF, oF()
+             },
+             shownAt: pF
+           })
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L150-L160` → after: `L160-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L160-L163) · [Before (L150-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L150-L160)

```diff
-     var ZC = lC(39441),
-       UC = lC(39458),
-       TC = lC(36004),
-       dC = lC(35997);
-     const MC = {
-       index: -1,
-       magFilter: void 0,
-       minFilter: void 0,
-       wrapS: void 0,
-       wrapT: void 0
-     };
+     const UF = 2500,
+       eF = 6e4;
+     const GF = 500,
+       SF = 6e4;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L163-L361` → after: `L166-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L166-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L166-L172) · [Before (L163-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L163-L361)

```diff
-       const DC = (0, dC.i)(CC.byteLength);
-       if (DC) throw new TC.n(DC);
-       const {
-         json: lC,
-         bin: oC
-       } = (0, TC.w)(CC), aC = (0, dC.f)(lC, oC);
-       if (aC) throw new TC.n(aC);
-       try {
-         return function(CC, DC) {
-           var lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC;
-           const iC = new Map,
-             XC = lC => {
-               let oC = iC.get(lC);
-               if (!oC) {
-                 var aC;
-                 const PC = CC.bufferViews[lC],
- ... (183 more removed lines; see GitHub link above)
+       const jF = Date.now() + SF;
+       return new Promise((pF => {
+         const HF = () => {
+           FF() ? (0, XF.i)() || DF.NotificationProvider.hasPopup() || (0, YF.h)() || (0, MF.q)() || null !== iF.e.get("openEverythingMenuName") ? Date.now() > jF ? pF(!1) : setTimeout(HF, GF) : pF(!0) : pF(!1)
+         };
+         HF()
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L363` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L174-L176) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L363)

```diff
-     const qC = new WeakMap;
+     const cF = "newPlayerDealPointerDeferred_";
+     let uF = !1,
+       rF = null;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L367-L376` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L180) · [Before (L367-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L367-L376)

```diff
-       const oC = null !== (lC = qC.get(CC)) && void 0 !== lC ? lC : DC(CC);
-       return qC.set(CC, oC), oC
-     }
- 
-     function FC(CC) {
-       const DC = CC.bufferView,
-         lC = 5125 === CC.componentType ? Uint32Array : Uint16Array,
-         oC = DC.bytes.buffer,
-         aC = DC.bytes.byteOffset + (CC.byteOffset || 0);
-       return aC % lC.BYTES_PER_ELEMENT !== 0 ? new lC(oC.slice(aC, aC + CC.count * lC.BYTES_PER_ELEMENT), 0) : new lC(oC, aC, CC.count)
+       return (null === (pF = rF) || void 0 === pF ? void 0 : pF.accountId) === jF && rF.shownCount === FF.shownCount
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L379-L388` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L183-L184) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L379-L388)

```diff
-     function JC(CC, DC) {
-       if (CC.min && CC.max) return [new Float64Array(CC.min), new Float64Array(CC.max)];
-       const lC = DC.find((CC => {
-           let {
-             kind: DC
-           } = CC;
-           return "position" === DC
-         })),
-         oC = lC ? (0, UC.m)(lC, CC.count) : new Float32Array(0);
-       return (0, UC.y)(oC.length / 3, ((CC, DC) => oC[3 * CC + DC]))
+     function PF(FF, jF, pF) {
+       return !!kF(jF, pF) && (rF = null, (0, MF.v)(pF), AF(FF), !0)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L390-L397` → after: `L186-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L186-L191) · [Before (L390-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L390-L397)

```diff
- 
-     function OC(CC) {
-       const DC = CC.attributes.map((CC => {
-           var DC, lC;
-           let {
-             kind: oC,
-             accessor: aC
-           } = CC;
+     async function NF(FF, jF, pF, HF) {
+       if (uF) return !1;
+       let oF;
+       uF = !0;
+       try {
+         oF = await async function(FF) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L399-L413` → after: `L193-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L193-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L193-L199) · [Before (L399-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L399-L413)

```diff
-             bufferView: PC,
-             numComponents: AC
-           } = aC;
-           if (!PC) {
-             return {
-               kind: oC,
-               data: tC(aC, (() => new Float32Array(AC * aC.count))),
-               offset: 0,
-               stride: 4 * AC,
-               components: AC,
-               glType: 5126,
-               isNormalized: !1
-             }
-           }
-           const KC = null !== (DC = PC.byteStride) && void 0 !== DC ? DC : AC * TC.c[aC.componentType];
+             newPlayerDeal: jF,
+             counted: pF
+           } = await (0, RF.postJsonWithMetricsCookiesAndJsonResponse)(`${JF.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
+             shownCount: FF
+           }, {
+             retries: 1
+           });
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L415-L421` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L201-L202) · [Before (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L415-L421)

```diff
-             kind: oC,
-             data: PC.bytes,
-             offset: null !== (lC = aC.byteOffset) && void 0 !== lC ? lC : 0,
-             stride: KC,
-             components: AC,
-             glType: aC.componentType,
-             isNormalized: aC.normalized
+             newPlayerDeal: jF,
+             counted: !0 === pF
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L423-L427` → after: `L204-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L204-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L204-L213) · [Before (L423-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L423-L427)

```diff
-         })),
-         lC = CC.indices,
-         oC = lC && tC(lC, FC),
-         aC = CC.position;
-       return new UC.i(DC, oC, aC.count, ...JC(aC, DC))
+         }(jF.shownCount)
+       } catch (vF) {
+         return console.error("New player deal: counting a showing of its popup failed", vF), !1
+       } finally {
+         uF = !1
+       }
+       return (0, MF.M)(pF, oF.newPlayerDeal), oF.counted && null !== oF.newPlayerDeal && (rF = {
+         accountId: HF,
+         shownCount: oF.newPlayerDeal.shownCount
+       }, "landingPage" === iF.e.get("gameState") && PF(FF, oF.newPlayerDeal, HF)), !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L429` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L215) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L429)

```diff
-     const VC = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];
+     let Fj = null;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L431-L448` → after: `L217-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L217-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L217-L248) · [Before (L431-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L431-L448)

```diff
-     function HC(CC, DC) {
-       const lC = DC.attributes.map((CC => {
-         let {
-           kind: DC,
-           data: lC,
-           size: oC,
-           byteOffset: aC,
-           byteStride: PC,
-           normalized: AC
-         } = CC;
-         return {
-           kind: DC,
-           data: lC,
-           offset: aC,
-           stride: PC,
-           components: oC,
- ... (2 more removed lines; see GitHub link above)
+     function jj(FF, jF, pF, oF, vF) {
+       var WF;
+       const {
+         gameState: tF
+       } = (0, iF.p)(["gameState"]), gF = "landingPage" === tF, {
+         pointing: lF
+       } = (0, OF.h)(), sF = (0, HF.useRef)(lF);
+       sF.current = lF;
+       const ZF = (0, HF.useRef)(FF);
+       ZF.current = FF;
+       const JF = (0, HF.useRef)(jF);
+       JF.current = jF;
+       const RF = (0, HF.useRef)(pF);
+       RF.current = pF;
+       const [DF, YF] = (0, HF.useState)(null), XF = (0, HF.useRef)(0), QF = (0, HF.useRef)(0), mF = (0, HF.useRef)(!1), IF = (0, HF.useCallback)((FF => {
+         "open" === function(FF) {
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L450-L451` → after: `L250-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L250-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L250-L293) · [Before (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L450-L451)

```diff
-       }));
-       return new UC.i(lC, DC.indices, DC.totalVertices, ...JC(CC.position, lC))
+       }), [gF, IF]);
+       const MF = null !== (WF = null === FF || void 0 === FF ? void 0 : FF.endsAt) && void 0 !== WF ? WF : null;
+       (0, HF.useEffect)((() => {
+         if (!gF || null === MF) return;
+         const FF = KF(MF) - Date.now();
+         if (FF <= 0 || FF > yF.e) return;
+         const jF = setTimeout((() => {
+           IF(!1)
+         }), FF);
+         return () => {
+           clearTimeout(jF)
+         }
+       }), [gF, MF, IF]);
+       const TF = null !== FF && null !== oF && null === vF;
+       (0, HF.useEffect)((() => {
+         if (null === DF || !TF || QF.current >= DF.seq) return;
+ ... (28 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L454-L456` → after: `L296-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L296-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L296-L385) · [Before (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L454-L456)

```diff
-     function WC(CC) {
-       const DC = CC.lastIndexOf("/");
-       return DC < 0 ? CC : CC.substring(DC + 1)
+     function pj() {
+       const {
+         userContext: FF
+       } = (0, mF.c)(), jF = (0, lF.usePurchasesAllowed)(), [pF, vF] = (0, HF.useState)(TF.g);
+       (0, HF.useEffect)((() => (vF((0, TF.g)()), (0, TF.k)(vF))), []);
+       const WF = (0, MF.b)(FF);
+       ! function(FF, jF, pF) {
+         const [vF, WF] = (0, HF.useState)(0);
+         (0, HF.useEffect)((() => {
+           if (!jF || null === FF) return;
+           if (null !== pF) return void(0, MF.E)(FF, (0, TF.d)());
+           if (null !== (0, MF.g)(FF)) return;
+           let HF, vF = !1;
+           return (0, ZF.getBillingClient)().getOfferings(oF).then((jF => {
+             let {
+               offering: pF
+ ... (74 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L460-L461` → after: `L407-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L407-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L407-L418) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L460-L461)

```diff
-       const DC = CC.lastIndexOf("/");
-       return DC < 0 ? "" : CC.substring(0, DC + 1)
+       let {
+         endsAt: jF,
+         className: pF
+       } = FF;
+       return (0, iF.jsxs)("span", {
+         className: vF()("NewPlayerDealClock", pF),
+         children: [(0, iF.jsx)(zF.e, {
+           name: "hourglass"
+         }), (0, iF.jsx)(KF.e, {
+           toTime: jF
+         })]
+       })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L465` → after: `L422-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L422-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L422-L472) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L465)

```diff
-       return CC.name || `node${CC.index}`
+       let {
+         offered: jF,
+         needsLogin: pF,
+         busy: HF,
+         highlight: oF,
+         onBuy: KF
+       } = FF;
+       const {
+         t: zF
+       } = (0, WF.C)(), {
+         pack: lF
+       } = jF, sF = (0, qF.f)(jF.package);
+       return (0, iF.jsxs)("div", {
+         className: vF()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: oF
+         }),
+ ... (35 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L488-L490` → after: `L476-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L476-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L476-L509) · [Before (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L488-L490)

```diff
-       var DC, lC, oC, aC;
-       const PC = null !== (DC = CC.minFilter) && void 0 !== DC ? DC : 9987;
-       return 9729 === (null !== (lC = CC.magFilter) && void 0 !== lC ? lC : 9729) ? null !== (oC = gC[PC]) && void 0 !== oC ? oC : 3 : null !== (aC = zC[PC]) && void 0 !== aC ? aC : 4
+       let {
+         view: jF,
+         needsLogin: pF,
+         busy: oF,
+         highlight: tF,
+         onBuy: KF
+       } = FF;
+       const {
+         t: zF
+       } = (0, WF.C)();
+       return (0, iF.jsxs)("div", {
+         className: vF()("NewPlayerDealPacks", jF.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [jF.packs.map(((FF, jF) => (0, iF.jsxs)(HF.Fragment, {
+           children: [jF > 0 && (0, iF.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+ ... (18 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L492-L495` → after: `L511-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L511-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L511-L537) · [Before (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L492-L495)

```diff
-     const NC = {
-       33071: 0,
-       33648: 2
-     };
+   },
+   36139: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => XF,
+       d: () => mF
+     });
+     pF(36132);
+     var HF = pF(4437),
+       oF = pF(1692),
+       vF = pF(3143),
+       WF = pF(4427),
+       tF = pF(4403),
+       KF = pF(4433),
+       zF = pF(4389),
+       CF = pF(1314),
+       qF = pF(1571),
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L497-L499` → after: `L539-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L539-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L539-L543) · [Before (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L497-L499)

```diff
-     function pC(CC) {
-       var DC;
-       return null !== (DC = NC[null !== CC && void 0 !== CC ? CC : 10497]) && void 0 !== DC ? DC : 1
+     function OF(FF, jF) {
+       null !== FF && (0, yF.n)(FF) || ((0, oF.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${jF.pack.packageId}`
+       }), null !== FF && (0, yF.t)(FF), XF(jF.pack.gems))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L502-L503` → after: `L546-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L546-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L546-L564) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L502-L503)

```diff
-     function CD(CC) {
-       return 9728 === CC.minFilter || 9729 === CC.minFilter
+     function YF(FF, jF, pF) {
+       const oF = (0, yF.b)(jF);
+       switch (FF.kind) {
+         case "completed":
+           OF(oF, pF);
+           break;
+         case "pending":
+         case "blocked":
+           vF = FF.intentId, WF = () => {
+             ZF.i.refresh(), OF(oF, pF)
+           }, bF || (bF = !0, hF.listen()), hF.follow(vF, WF);
+           break;
+         case "unknownPackage":
+           (0, yF.M)(jF, null);
+           break;
+         case "failed":
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L507-L513` → after: `L568-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L568-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L568-L575) · [Before (L507-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L507-L513)

```diff
-       var DC, lC, oC;
-       const aC = Float64Array.from(null !== (DC = CC.scale) && void 0 !== DC ? DC : [1, 1, 1]);
-       return CC.hasCamera && (aC[0] = -1), {
-         translation: Float64Array.from(null !== (lC = CC.translation) && void 0 !== lC ? lC : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (oC = CC.rotation) && void 0 !== oC ? oC : [0, 0, 0, 1]),
-         scale: aC
-       }
+       qF.NotificationProvider.showCustomPopup({
+         body: jF => (0, DF.jsx)(QF, {
+           gems: FF,
+           close: jF
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L516` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L578) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L516)

```diff
-     function lD(CC, DC) {
+     function QF(FF) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L518-L520` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L580-L581) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L518-L520)

```diff
-         translation: lC,
-         rotation: oC,
-         scale: aC
+         gems: jF,
+         close: pF
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L522-L707` → after: `L583-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L583-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L583-L602) · [Before (L522-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L522-L707)

```diff
-       const PC = new Float32Array(16);
-       return (0, ZC.e)(aC, 0, oC, 0, lC, 0, PC), DC && (0, ZC.q)(PC, DC, 0, PC), PC
-     }
-     class oD {
-       constructor(CC, DC, lC, oC) {
-         this.model = CC, this.decode = DC, this.fileInfo = lC, this.uniqueRootUrl = oC, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const aC = new Set,
-           PC = (DC, lC) => {
-             const oC = CC.nodes[DC];
-             if (this.parents.has(oC)) throw new TC.j(`/nodes/${DC}: Invalid recursive node hierarchy`);
-             this.parents.set(oC, lC);
-             const AC = null === oC.mesh ? [] : CC.meshes[oC.mesh].primitives,
-               KC = AC.map((CC => {
-                 const DC = AC.length > 1;
-                 return {
-                   name: DC ? `${fC(oC)}_primitive${CC.index}` : fC(oC),
- ... (170 more removed lines; see GitHub link above)
+       const {
+         t: HF
+       } = (0, CF.C)();
+       return (0, DF.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, DF.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, DF.jsx)(lF.e, {
+             name: "circle-check"
+           }), (0, DF.jsx)(sF.c, {
+             amount: jF
+           }), (0, DF.jsx)("span", {
+             children: HF("newPlayerDeal:added")
+           })]
+         }), (0, DF.jsx)(iF.l, {
+           className: "NewPlayerDealAddedOk",
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L711-L925` → after: `L606-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L606-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L606-L629) · [Before (L711-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L711-L925)

```diff
-       (0, AD.g)(CC) || (CC.geometry && CC.geometry.useBoundingInfoFromGeometry ? CC._updateBoundingInfo() : CC.refreshBoundingInfo(!0, !0))
-     }
-     class bD {
-       constructor(CC, DC) {
-         this.mr = CC, this.decode = DC, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
-       }
-       viewBytes(CC) {
-         let DC = this.viewData.get(CC.index);
-         return DC || (DC = this.bufferData.then((() => CC.bytes)), this.viewData.set(CC.index, DC)), DC
-       }
-       viewBuffer(CC) {
-         let DC = this.viewBuffers.get(CC.index);
-         return DC || (DC = this.viewBytes(CC).then((CC => new((0, PD.d)().Yb)(this.mr.eQ(), CC, !1))), this.viewBuffers.set(CC.index, DC)), DC
-       }
-       vertexBuffer(CC, DC) {
-         const {
- ... (199 more removed lines; see GitHub link above)
+       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: pF
+       } = (0, gF.c)(), HF = (FF, pF) => {
+         jF(), (0, WF.c)(FF, pF, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: oF,
+         notice: KF,
+         buy: zF
+       } = (0, tF.e)(HF), CF = (0, JF.g)(), qF = pF.mayBuy() || (0, vF.guestsMayBuy)(), iF = null === CF ? !qF : CF.guest && !pF.isLoggedIn();
+       return {
+         purchaseUnderWay: oF,
+         notice: KF,
+         needsLogin: iF,
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L927-L939` → after: `L631-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L631-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L631-L635) · [Before (L927-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L927-L939)

```diff
-             for (const DC of CC.children) oC.push(this.loadNode(this.asset.model.nodes[DC], (CC => {
-               CC.parent = aC
-             })));
-             (lC => {
-               ED(lC, CC.extras), DC(lC)
-             })(aC)
-           };
-         if (null === CC.mesh) {
-           const DC = this.node(fC(CC), !1);
-           this.nodeObjects.set(CC.index, DC), aC(DC)
-         } else {
-           const DC = this.asset.model.meshes[CC.mesh];
-           oC.push(this.loadMesh(`/meshes/${DC.index}`, CC, DC, aC))
+           }(oF), null, {
+             followPending: !1
+           }).then((FF => {
+             YF(FF, pF, oF)
+           })) : iF ? HF(oF.pack.packageId, null) : OF((0, yF.b)(pF), oF)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L1086-L1088` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/243.js#L640) · [Before (L1086-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/243.js#L1086-L1088)

```diff
-   54369: (CC, DC, lC) => {
-     CC.exports = lC.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
-   }
+   36132: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/244.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/244.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/244.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/244.js#L2)

```diff
- export const ids = [244];
+ export const ids = [244, 625];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/244.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/244.js#L4)

```diff
-   54381: (CC, DC, lC) => {
+   54648: (FF, jF, pF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/244.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/244.js#L6)

```diff
-       default: () => PC
+       CharacterCustomisationUI: () => tj
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L8-L9` → after: `L8-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L8-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/244.js#L8-L238) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/244.js#L8-L9)

```diff
-     var oC = lC(37970),
-       aC = lC.n(oC);
+     var HF = pF(51),
+       oF = pF(3139),
+       vF = pF(5093),
+       WF = pF(5065),
+       tF = pF(1247),
+       KF = pF(1252),
+       zF = pF(1233),
+       CF = pF.n(zF),
+       qF = pF(1371),
+       gF = pF(632),
+       iF = pF(619),
+       lF = pF(1314),
+       sF = pF(3232),
+       ZF = pF(1777),
+       yF = pF(3761),
+       JF = pF(36155),
+ ... (215 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L12` → after: `L241-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/244.js#L241-L245) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/244.js#L12)

```diff
-       return aC()('/*! For license information please see u1vbvt.procGen.worker.ae77cbe0.worker.js.LICENSE.txt */\n(()=>{var CC={60:CC=>{const DC="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,lC=()=>DC.now(),oC=CC=>CC===1/0||(CC= … [truncated]
+       (0, OF.q)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L14-L19` → after: `L247-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L247-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/244.js#L247-L659) · [Before (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/244.js#L14-L19)

```diff
-   },
-   37970: CC => {
-     CC.exports = function(CC, DC, lC, oC) {
-       var aC = self || window;
-       try {
-         try {
+ 
+     function PF(FF) {
+       let {
+         Vv: jF,
+         Ev: pF,
+         missingRanks: HF,
+         playerRanks: oF,
+         canBuy: vF,
+         closePopup: WF
+       } = FF;
+       const {
+         t: tF
+       } = (0, lF.C)(), KF = (0, YF.n)(Date.now()), zF = iF.t.find((FF => oF.includes(FF.rank))), CF = tF((void 0 === zF ? KF : (0, YF.j)(zF.id)).nameKey), {
+         title: qF,
+         subtitle: sF,
+         textOpts: ZF,
+ ... (397 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/244.js` (Changed code · before: `L21-L31` → after: `L661-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7cR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-f5157c9755a9a3a16b1de1cfed6fc61101dc390590d47b725d2be5ddaf0e8e7c) · [After (L661-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/244.js#L661-L1412) · [Before (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/244.js#L21-L31)

```diff
-           try {
-             PC = new aC.Blob([CC])
-           } catch (vC) {
-             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
-           }
-           var AC = aC.URL || aC.webkitURL,
-             KC = AC.createObjectURL(PC),
-             LC = new aC[DC](KC, lC);
-           return AC.revokeObjectURL(KC), LC
-         } catch (vC) {
-           return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
+           const oF = jF.get(FF),
+             vF = FF ? null === (pF = fF.c[HF].colourGroups) || void 0 === pF ? void 0 : pF[FF] : void 0,
+             WF = !0 === (null === vF || void 0 === vF ? void 0 : vF.showSwatchSelector) && !Ij.has(`${HF}_${FF}`);
+           if (WF && vF) {
+             var tF;
+             const jF = null !== (tF = eF[`${HF}_${RF}_${FF}`]) && void 0 !== tF ? tF : (0, fF.k)(vF.colours);
+             return {
+               groupName: FF,
+               showSwatch: WF,
+               cosmetics: oF.filter((FF => {
+                 const pF = (0, sF.g)(FF);
+                 return !pF || jF.toString() === pF[1].toString()
+               }))
+             }
+           }
+           return {
+ ... (736 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/245.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/245.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/245.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/245.js#L4-L6)

```diff
-   54393: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       default: () => PC
+   36199: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => tF,
+       i: () => vF,
+       k: () => oF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L8-L9` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/245.js#L10-L14) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/245.js#L8-L9)

```diff
-     var oC = lC(37970),
-       aC = lC.n(oC);
+     let HF = "/";
+ 
+     function oF(FF) {
+       HF = FF
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L12` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/245.js#L17) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/245.js#L12)

```diff
-       return aC()('(()=>{var CC={20:(CC,DC,lC)=>{CC.exports=lC.p+"static/media/bloxd_wasm_bg.261e76e0d0e05e285715.wasm"},29:(CC,DC,lC)=>{CC.exports=lC.p+"static/media/bloxd_wasm_textures_bg.c4bc19e13ebd3b200257.wasm"},14:(CC,DC,lC)=>{CC.exports=lC.p+"static/media/zstdDecodeWorker … [truncated]
+       return HF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L14-L18` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/245.js#L19-L22) · [Before (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/245.js#L14-L18)

```diff
-   },
-   37970: CC => {
-     CC.exports = function(CC, DC, lC, oC) {
-       var aC = self || window;
-       try {
+     let WF = !1;
+     async function tF(FF, jF) {
+       if (!WF) {
+         WF = !0;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L20-L29` → after: `L24-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L24-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/245.js#L24-L36) · [Before (L20-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/245.js#L20-L29)

```diff
-           var PC;
-           try {
-             PC = new aC.Blob([CC])
-           } catch (vC) {
-             (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
-           }
-           var AC = aC.URL || aC.webkitURL,
-             KC = AC.createObjectURL(PC),
-             LC = new aC[DC](KC, lC);
-           return AC.revokeObjectURL(KC), LC
+           const [{
+             reloadBloxd: HF
+           }, {
+             NotificationProvider: oF
+           }] = await Promise.all([Promise.resolve().then((() => pF(2007))), Promise.resolve().then((() => pF(1571)))]);
+           if (!FF || !0 === await oF.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               destructive: !0,
+               cancelText: "Cancel",
+               unlockPointerKey: "replayExitUnsavedChanges"
+             }).getResult()) return void HF(jF)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L31` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/245.js#L38) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/245.js#L31)

```diff
-           return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
+           console.error("Leaving the replay failed", HF)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/245.js` (Changed code · before: `L33-L35` → after: `L40-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19adR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-450d163292eddbdaad32f246223d671a6b93a668b9dcde03c07c8a9c54ab19ad) · [After (L40-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/245.js#L40-L108) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/245.js#L33-L35)

```diff
-       } catch (vC) {
-         if (!oC) throw Error("Inline worker is not supported");
-         return new aC[DC](oC, lC)
+         WF = !1
+       }
+     }
+   },
+   43534: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => CF,
+       f: () => WF,
+       j: () => KF,
+       k: () => vF,
+       o: () => tF,
+       r: () => zF
+     });
+     let HF = null,
+       oF = null;
+ 
+ ... (53 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/246.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/246.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768)

#### 1. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L4-L13` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L4) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L4-L13)

```diff
-   38051: (CC, DC, lC) => {
-     function oC(CC, DC, lC) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(CC, DC).getContext("2d", lC);
-       const oC = document.createElement("canvas");
-       return oC.width = CC, oC.height = DC, oC.getContext("2d", lC)
-     }
- 
-     function aC(CC, DC) {
-       return CC.getContext("2d", DC)
-     }
+   36234: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L16-L21` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L7) · [Before (L16-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L16-L21)

```diff
-       g: () => oC
-     })
-   },
-   38294: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => KC
+       f: () => vF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L23-L26` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L9) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L23-L26)

```diff
-     const oC = 1 << 20,
-       aC = 1 << 21,
-       PC = 1024,
-       AC = 2048;
+     var HF = pF(4806);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L28-L32` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L11-L27) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L28-L32)

```diff
-     function KC(CC, DC, lC) {
-       const KC = CC + oC,
-         LC = DC + PC,
-         vC = lC + oC;
-       return KC < 0 || KC >= aC || vC < 0 || vC >= aC || LC < 0 || LC >= AC ? -1 : (KC * aC + vC) * AC + LC
+     function oF() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const FF = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const jF = new BroadcastChannel(HF.l);
+         jF.postMessage({
+           stored: FF
+         }), jF.close()
+       } catch {
+         return null
+       }
+       return FF
+     }
+ 
+     function vF(FF) {
+       const jF = "object" === typeof FF && null !== FF ? FF.stored : null;
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L35` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L30) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L35)

```diff
-   38291: (CC, DC, lC) => {
+   36229: (FF, jF, pF) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L37-L38` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L32) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L37-L38)

```diff
-       c: () => oC,
-       d: () => AC,
+       e: () => WF,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L40-L44` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L34) · [Before (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L40-L44)

```diff
-       j: () => PC,
-       k: () => bC,
-       o: () => vC,
-       r: () => LC,
-       v: () => KC
+       h: () => vF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L46-L59` → after: `L36-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L36-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L36-L48) · [Before (L46-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L46-L59)

```diff
-     lC(4968);
-     lC(38294);
- 
-     function oC(CC) {}
- 
-     function aC(CC) {}
- 
-     function PC(CC) {}
- 
-     function AC(CC) {}
- 
-     function KC(CC) {}
- 
-     function LC(CC, DC, lC) {}
+     var HF = pF(4806);
+     async function oF(FF, jF, pF) {
+       let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const vF = WF(await FF.getItem(HF.e, jF));
+       if (null === vF || oF()) return null;
+       const tF = await FF.getItem(HF.i, jF);
+       return oF() ? null : (await async function(FF) {
+         await Promise.all([FF.removeItem(HF.e), FF.removeItem(HF.i)])
+       }(FF).catch(pF), {
+         pack: vF,
+         source: "string" === typeof tF ? tF : null
+       })
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L61` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L50-L54) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L61)

```diff
-     function vC(CC) {}
+     function vF(FF) {
+       return (0, HF.r)() ? Promise.resolve(null) : oF(FF, !1, (FF => {
+         console.error("Error removing temporary texture pack: ", FF)
+       }), HF.r)
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L63` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L56-L60) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L63)

```diff
-     function bC(CC) {}
+     function WF(FF) {
+       if ("object" !== typeof FF || null === FF) return null;
+       const jF = FF.metaData;
+       return "object" !== typeof jF || null === jF || "string" !== typeof jF.id ? null : FF
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L65` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L62-L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L65)

```diff
-   38282: (CC, DC, lC) => {
+   56032: (FF, jF, pF) => {
+     function HF(FF) {
+       return null === FF.gameSource ? "player" : "customGame"
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L67)

```diff
-       b: () => xC,
+       c: () => vF,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L69-L83` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L69-L70) · [Before (L69-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L69-L83)

```diff
-       f: () => zC,
-       i: () => ZC,
-       k: () => fC,
-       m: () => dC,
-       o: () => MC,
-       p: () => EC,
-       q: () => XC,
-       r: () => RC,
-       s: () => sC,
-       v: () => HC,
-       y: () => uC,
-       C: () => FC,
-       D: () => gC,
-       G: () => IC,
-       J: () => qC
+       g: () => lF,
+       k: () => HF
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L85-L183` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L72) · [Before (L85-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L85-L183)

```diff
-     var oC = lC(5928),
-       aC = lC(38286),
-       PC = (lC(38291), lC(9));
-     class AC {
-       constructor(CC, DC) {
-         this.memory = CC, this.access = DC, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.mc = 0, this.u32 = new PC.g(0), this.f32 = new PC.d(0), this.u8 = new PC.c(0), this.dataView = new PC.e(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.mc = this.access.mc(), this.buffer = (0, PC.I)(this.memory()), this.u32 = new PC.g(this.buffer, this.ptr, this.mc >>> 2), this.f32 = new PC.d(this.buffer, this.ptr, this.mc >>> 2), this.u8 = new PC.c(this.buffer, this.ptr, this.mc), this … [truncated]
-       }
-       ensureViews() {
-         (0, PC.I)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (83 more removed lines; see GitHub link above)
+     const oF = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L186-L189` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L75) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L186-L189)

```diff
-       if (0 === CC) return KC;
-       const DC = new PC.c(oC.Qb);
-       for (let lC = 0; lC < oC.Qb; lC++) DC[lC] = CC >>> 8 * lC & 255;
-       return DC
+       return "" === FF || "string" === typeof FF && oF.test(FF)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L191-L213` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L77-L82) · [Before (L191-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L191-L213)

```diff
-     class vC {
-       constructor(CC, DC) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new AC(DC, {
-           ptr: () => CC.Kh(),
-           mc: () => CC.ZPC(),
-           reserve: DC => CC.oAC(DC)
-         }), this.net = new AC(DC, {
-           ptr: () => CC.VPC(),
-           mc: () => CC.JPC(),
-           reserve: DC => CC.aAC(DC)
-         }), this.worker = new AC(DC, {
-           ptr: () => CC.eAC(),
-           mc: () => CC.IAC(),
-           reserve: DC => CC.PAC(DC)
-         }), this.cmd = new AC(DC, {
-           ptr: () => CC.cPC(),
- ... (7 more removed lines; see GitHub link above)
+ 
+     function WF(FF) {
+       return "object" === typeof FF && null !== FF && ("earth" === FF.type || Object.entries(FF).every((FF => {
+         let [jF, pF] = FF;
+         return "type" === jF || vF(pF)
+       })))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L215-L238` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L84-L89) · [Before (L215-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L215-L238)

```diff
-     var bC = lC(4224),
-       cC = lC(37988),
-       hC = lC(3541),
-       kC = lC(5920),
-       QC = lC(38297);
-     const rC = 1 << 24,
-       yC = "coreFrame",
-       iC = "fatalStatus",
-       XC = "otherCall",
-       RC = "coreRings",
-       EC = "netIn",
-       xC = "abi",
-       nC = "netOut",
-       wC = "workerOut",
-       uC = "worldgenHost",
-       jC = "eventWalker",
- ... (8 more removed lines; see GitHub link above)
+     const tF = /(?:src|image|image-set|cross-fade)\(/i,
+       KF = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       zF = /url\(/gi,
+       CF = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       qF = new Set([...CF.map((FF => new URL(FF).origin)), "https://fonts.gstatic.com"]),
+       gF = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L240-L252` → after: `L91-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L91-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L91-L109) · [Before (L240-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L240-L252)

```diff
-     function IC(CC, DC) {
-       CC.forEachWorkerOut(((lC, aC, PC) => {
-         if ((0, oC.fe)(lC)) try {
-           var AC;
-           null === (AC = DC.worldgen) || void 0 === AC || AC.take(lC, PC)
-         } catch (LC) {
-           CC.crash(uC, LC)
-         } else try {
-           var KC;
-           null === (KC = DC.mesh) || void 0 === KC || KC.take(lC, aC, PC)
-         } catch (LC) {
-           CC.crash(MC, LC)
-         }
+     function iF(FF) {
+       var jF, pF;
+       if (FF.includes("\\") || tF.test(FF)) return !0;
+       const HF = [...FF.matchAll(KF)];
+       return HF.length !== (null !== (jF = null === (pF = FF.match(zF)) || void 0 === pF ? void 0 : pF.length) && void 0 !== jF ? jF : 0) || !HF.every((FF => {
+         var jF, pF, HF;
+         let {
+           groups: oF
+         } = FF;
+         return function(FF) {
+           try {
+             return CF.every((jF => {
+               const pF = new URL(FF, jF);
+               return "data:" === pF.protocol || qF.has(pF.origin) || gF.has(pF.href)
+             }))
+           } catch {
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L255` → after: `L112-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L112-L118) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L255)

```diff
-     const eC = 1048576;
+ 
+     function lF(FF) {
+       var jF, pF, HF, oF, tF, KF, zF;
+       const CF = [...Object.values(null !== (jF = FF.textureOverrides) && void 0 !== jF ? jF : {}), ...Object.values(null !== (pF = FF.modelOverrides) && void 0 !== pF ? pF : {})],
+         qF = [...Object.values(null !== (HF = null === (oF = FF.customCss) || void 0 === oF ? void 0 : oF.fontFaces) && void 0 !== HF ? HF : {}), ...Object.values(null !== (tF = null === (KF = FF.customCss) || void 0 === KF ? void 0 : KF.classStyles) && void 0 !== tF ? tF : {})]. … [truncated]
+       return !CF.every(vF) || !Object.values(null !== (zF = FF.skyBoxes) && void 0 !== zF ? zF : {}).every(WF) || qF.some((FF => "string" === typeof FF && iF(FF)))
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L258-L260` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L121-L123) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L258-L260)

```diff
-       let lC = !1;
-       const oC = () => {
-         lC = !1, DC()
+       if (null === FF || "player" === jF || !lF(FF)) return FF;
+       const pF = {
+         ...FF
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L262-L264` → after: `L125-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L125-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L125-L137) · [Before (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L262-L264)

```diff
-       return () => {
-         !lC && CC.cursor >= eC && (lC = !0, queueMicrotask(oC))
-       }
+       return FF.textureOverrides && (pF.textureOverrides = yF(FF.textureOverrides, vF, "texture")), FF.modelOverrides && (pF.modelOverrides = yF(FF.modelOverrides, vF, "model")), FF.skyBoxes && (pF.skyBoxes = yF(FF.skyBoxes, WF, "sky")), FF.customCss && (pF.customCss = function(F … [truncated]
+         const jF = FF => yF(FF, (FF => "string" === typeof FF && !iF(FF)), "CSS"),
+           {
+             fontFaces: pF,
+             classStyles: HF
+           } = ZF(FF) ? FF : {},
+           oF = {};
+         for (const [vF, WF] of Object.entries(ZF(HF) ? HF : {})) oF[vF] = jF(WF);
+         return {
+           fontFaces: (Array.isArray(pF) ? pF : []).map(jF),
+           classStyles: oF
+         }
+       }(FF.customCss)), pF
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L269` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L141) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L269)

```diff
-       return TC.has(CC.site) ? CC.error instanceof WebAssembly.RuntimeError || (0, aC.j)(CC.error) : !tC.has(CC.site) && CC.error instanceof Error
+       return "object" === typeof FF && null !== FF && !Array.isArray(FF)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L284-L298` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L144-L160) · [Before (L284-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L284-L298)

```diff
-     function gC(CC, DC) {
-       const {
-         site: lC,
-         error: aC,
-         header: PC
-       } = CC, AC = PC ? (0, oC.ae)(PC.lastError) : "noFrame", KC = `CORE-${lC===iC?AC:lC}`, LC = null === aC || void 0 === aC ? "" : ` ${(0,cC.l)(aC)}`, vC = {
-         site: lC,
-         wasmBuild: DC.wasm,
-         clientVersion: DC.client
-       };
-       return PC && (vC.status = String(PC.status), vC.lastError = AC, vC.lastErrorCode = String(PC.lastError), vC.lastErrorDetail = String(PC.lastErrorDetail), vC.errorCount = String(PC.errorCount), vC.frameIndex = String(PC.frameIndex), vC.tickIndex = String(PC.tickIndex)), {
-         code: KC,
-         message: `core ${lC}, last error ${AC};${LC}`,
-         details: vC
-       }
+     function yF(FF, jF, pF) {
+       const HF = Object.entries(ZF(FF) ? FF : {}),
+         oF = HF.filter((FF => {
+           let [, pF] = FF;
+           return !jF(pF)
+         }));
+       if (oF.length > 0) {
+         const FF = oF.map((FF => {
+           let [jF] = FF;
+           return jF
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${pF} files that name another site: ${FF.join(", ")}`)
+       }
+       return Object.fromEntries(HF.filter((FF => {
+         let [, pF] = FF;
+         return jF(pF)
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L301-L312` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L184-L185) · [Before (L301-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L301-L312)

```diff
-       constructor(CC, DC, lC) {
-         let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = CC, this.memory = DC, this.handlers = lC, this.webGpu = oC, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loa … [truncated]
-           ptr: 0,
-           len: 0,
-           net: OC,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new vC(CC, DC)
-       }
-       get netKeptFrames() {
-         return this.keptFrames
+       constructor(FF) {
+         this.host = FF, this.ready = void 0, this.state = iF, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L314-L315` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L187-L190) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L314-L315)

```diff
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
+       readyWithin(FF) {
+         return Promise.race([this.ready, new Promise((jF => {
+           setTimeout(jF, FF)
+         }))])
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L317-L318` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L192-L193) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L317-L318)

```diff
-       hasPendingCommands() {
-         return this.rings.cmd.cursor > 0
+       current() {
+         return this.state
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L320-L325` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L195-L198) · [Before (L320-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L320-L325)

```diff
-       framePaces(CC) {
-         if (this.stopped || this.drawsHeld) return !1;
-         try {
-           return this.core.SPC(CC)
-         } catch (DC) {
-           return this.crash(yC, DC), !1
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L328-L333` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L201-L203) · [Before (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L328-L333)

```diff
-       renderMid(CC) {
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return oC.Kb.Refused;
-         try {
-           return this.core.Pi(CC, this.rings.input.cursor)
-         } catch (DC) {
-           return this.crash(yC, DC), oC.Kb.Refused
+       onPlayerPackChange(FF) {
+         return this.ownListeners.add(FF), () => {
+           this.ownListeners.delete(FF)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L336-L342` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L206-L207) · [Before (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L336-L342)

```diff
-       midRefusal(CC) {
-         if (this.stopped || this.drawsHeld || void 0 === this.core.FPC) return rC;
-         try {
-           return this.core.FPC(CC)
-         } catch (DC) {
-           return this.crash(yC, DC), rC
-         }
+       isUsingCustomGameTexturePack(FF) {
+         return (0, qF.h)(this.state, FF)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L344-L345` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L209-L210) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L344-L345)

```diff
-       get isStopped() {
-         return this.stopped
+       setGamePackConfirm(FF) {
+         this.confirmGamePack = FF
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L347-L425` → after: `L212-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L212-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L212-L216) · [Before (L347-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L347-L425)

```diff
-       frame(CC, DC) {
-         var lC;
-         let PC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.stopped) return !1;
-         if (!this.writePendingInput()) return !1;
-         const {
-           input: AC,
-           net: KC,
-           worker: LC,
-           cmd: vC
-         } = this.rings, bC = KC.cursor, cC = DC && !this.drawsHeld;
-         let hC = oC.K.Fatal;
-         const rC = AC.cursor,
-           XC = LC.cursor,
-           RC = vC.cursor;
-         let xC, nC = null;
- ... (63 more removed lines; see GitHub link above)
+       subscribe(FF) {
+         return this.listeners.set(FF, null), this.ready.then((() => {
+           this.deliver(FF)
+         })), () => {
+           this.listeners.delete(FF)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L429-L436` → after: `L219-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L219-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L219-L251) · [Before (L429-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L429-L436)

```diff
-       handEnvEvents() {
-         for (const PC of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var CC, DC;
-             null === (CC = (DC = this.handlers).onReconnectGrace) || void 0 === CC || CC.call(DC, PC)
-           } catch (aC) {
-             return this.crashOn(SC, aC), !1
+       async setPlayerPack(FF) {
+         const jF = ZF(FF) ? null : FF;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(jF), this.change({
+           pack: jF,
+           gameSource: null
+         }, !1);
+         const pF = await this.storePlayerPack(jF);
+         return pF && this.announce(), pF
+       }
+       async packForGame(FF, jF, pF) {
+         let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== pF && void 0 !== pF ? pF : performance.now() + CF.b) - performance.now()));
+         const vF = ++this.picks,
+           WF = () => this.xl || this.picks !== vF || !oF(),
+           tF = () => {
+             this.xl || this.picks !== vF || oF() || this.usePlayerPack()
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L438-L445` → after: `L253-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L253-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L253-L262) · [Before (L438-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L438-L445)

```diff
-         }
-         for (const PC of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var lC, oC;
-             null === (lC = (oC = this.handlers).onEnvEvent) || void 0 === lC || lC.call(oC, PC)
-           } catch (aC) {
-             return this.crashOn(BC, aC), !1
+         }(2e4);
+         try {
+           const FF = await Promise.race([jF.packKey(KF), lF.passed]);
+           if (null !== FF && this.onGamePack && this.state.gameSource === FF) return void tF();
+           if (null !== FF && FF === this.skippedKey) return void(this.xl || this.picks !== vF || this.usePlayerPack());
+           qF = null === FF ? null : await Promise.race([sF(KF, FF, jF), lF.passed])
+         } catch (JF) {
+           const FF = !this.xl && this.picks === vF && this.holdsOtherGamePack(KF);
+           this.host.warn(`the texture pack of ${KF} didn't load: ${FF?"the player's own shows":"the pack in play stays"}`, JF), FF && this.usePlayerPack(), tF(), iF = {
+             error: JF
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L448-L457` → after: `L267-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L267-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L267-L285) · [Before (L448-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L448-L457)

```diff
-         return !this.stopped
-       }
-       setEventWalker(CC) {
-         this.eventWalker = CC
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: CC
-         } = this.rings;
+         if (null !== iF) return void(WF() || this.isUsingCustomGameTexturePack(KF) || !await this.retryAfterFailure(KF, iF.error) || WF() || await this.packForGame(FF, jF, void 0, oF));
+         if (WF()) return void tF();
+         null !== qF && (0, zF.g)(qF.pack) && (this.host.warn(`the texture pack of ${KF} names files on other sites: the player's own shows`, null), qF = null);
+         const ZF = null !== qF && null !== this.playerPack && (0, gF.b)(qF.pack, this.playerPack),
+           yF = null === qF || ZF || await this.confirmed(qF.pack, KF) ? null : qF.key;
+         WF() ? tF() : (null !== yF && (this.skippedKey = yF, qF = null), null === qF ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: qF.pack,
+           gameSource: qF.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+       holdsOtherGamePack(FF) {
+         return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(FF)
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L459-L477` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L287) · [Before (L459-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L459-L477)

```diff
-           const DC = this.unsentUiPrefs;
-           DC && CC.writeRecord(oC.ub.UiPrefs, 0, DC.nametagCutDistance, 0, (0, oC.xe)(DC)) && (this.unsentUiPrefs = null);
-           const lC = this.unsentEnvPrefs;
-           lC && CC.writeRecord(oC.ub.EnvPrefs, (0, oC.de)(lC), lC.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const aC = this.unsentLookPrefs;
-           aC && CC.writeRecord(oC.ub.Sensitivity, 0, aC.mouse, aC.touch, (0, hC.g)(aC.fovPercent)) && (this.unsentLookPrefs = null);
-           let PC = 0;
-           for (const {
-               aux: oC,
-               payload: AC
-             }
-             of this.unsentOptions) {
-             if (!CC.writeOptions(oC, AC)) {
-               if (CC.cursor > 0) break;
-               this.optionsDropped++
-             }
- ... (3 more removed lines; see GitHub link above)
+           return await pF(FF, jF)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L479` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L289) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L479)

```diff
-           return this.crash(RC, DC), !1
+           return this.host.warn(`the texture pack prompt of ${jF} failed: the pack is skipped`, HF), !1
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L486-L493` → after: `L292-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L292-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L292-L299) · [Before (L486-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L486-L493)

```diff
-       setUiPrefs(CC) {
-         this.unsentUiPrefs = {
-           ...CC
-         }
-       }
-       setEnvPrefs(CC) {
-         this.unsentEnvPrefs = {
-           ...CC
+       async retryAfterFailure(FF, jF) {
+         var pF;
+         const HF = null === (pF = this.confirmGamePack) || void 0 === pF ? void 0 : pF.failed;
+         if (void 0 === HF) return !1;
+         try {
+           return await HF(FF, jF)
+         } catch (jF) {
+           return this.host.warn(`the texture pack failure prompt of ${FF} failed: the pack is skipped`, jF), !1
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L496-L498` → after: `L302-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L302-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L302-L311) · [Before (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L496-L498)

```diff
-       setLookPrefs(CC) {
-         this.unsentLookPrefs = {
-           ...CC
+       async readPlayerPack() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== FF && this.ownAnnouncements.delete(FF)) return;
+         await this.ready;
+         const jF = this.ownChanges;
+         let pF;
+         try {
+           pF = await this.host.store.getItem(WF.c, !0)
+         } catch (oF) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", oF)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L501-L595` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L320-L321) · [Before (L501-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L501-L595)

```diff
-       queueOptions(CC, DC) {
-         return !this.isStopped && (DC.byteLength > oC.$b.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: CC,
-           payload: DC
-         }), !0))
-       }
-       setChunkCap(CC) {
-         return this.callCore("setChunkCap", null, (DC => DC.rAC(CC)))
-       }
-       shedMemory(CC) {
-         const DC = this.callCore("shedMemory", null, (DC => DC.BAC(CC)));
-         return 0 === DC ? null : DC
-       }
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (CC => {
-           CC.zPC()
- ... (79 more removed lines; see GitHub link above)
+       joinedWithout() {
+         this.picks++
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L597-L601` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L323-L324) · [Before (L597-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L597-L601)

```diff
-       takeSunShadowWarnings() {
-         return this.callCore(WC, [], (CC => {
-           var DC, lC;
-           return null !== (DC = null === (lC = CC.UAC) || void 0 === lC ? void 0 : lC.call(CC)) && void 0 !== DC ? DC : []
-         }))
+       dispose() {
+         this.xl = !0, this.listeners.clear()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L603-L606` → after: `L326-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L326-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L326-L347) · [Before (L603-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L603-L606)

```diff
-       sunShadowsHeld() {
-         return this.callCore(WC, null, (CC => {
-           var DC, lC;
-           return null !== (DC = null === (lC = CC.ZAC) || void 0 === lC ? void 0 : lC.call(CC)) && void 0 !== DC ? DC : null
+       async readStored() {
+         const {
+           store: FF,
+           warn: jF
+         } = this.host;
+         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, KF.g)(FF, !0, (FF => {
+           jF("the custom game's texture pack wasn't removed from storage", FF)
+         })).then((FF => {
+           this.takeOneShot(FF)
+         }), (FF => {
+           jF("the custom game's texture pack didn't read: the player's own shows", FF)
+         })), FF.getItem(WF.c, !0).then((FF => {
+           this.takeStoredOwn(FF)
+         }), (FF => {
+           jF("the stored texture pack didn't read: the default pack shows", FF), this.takeStoredOwn(null)
+         }))]), this.update()
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L609-L610` → after: `L350-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L350-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L350-L365) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L609-L610)

```diff
-       callCore(CC, DC, lC) {
-         if (this.stopped) return DC;
+       takeStoredOwn(FF) {
+         if (this.playerPicked || this.xl) return;
+         if (this.ownChanges++, this.setOwn(yF(FF)), this.onGamePack) return;
+         const jF = {
+           pack: this.playerPack,
+           gameSource: null
+         };
+         0 === this.changes ? this.state = jF : this.change(jF, !1)
+       }
+       async update() {
+         const FF = this.playerPack,
+           jF = null === FF || void 0 === FF ? void 0 : FF.metaData.id;
+         if (!FF || !jF || !this.host.fetchLatest || jF === oF.e || jF === oF.r.CUSTOM) return;
+         const pF = oF.v[jF];
+         if (void 0 === pF || FF.metaData.version >= pF) return;
+         let HF;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L612` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L367) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L612)

```diff
-           return lC(this.core)
+           HF = yF(await this.host.fetchLatest(jF))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L614-L720` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L369) · [Before (L614-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L614-L720)

```diff
-           return this.crash(CC, oC), DC
-         }
-       }
-       readEvents(CC) {
-         this.netOffsets.length = 0;
-         const DC = this.headerView(),
-           lC = DC[oC.gb.EventsPtr],
-           aC = DC[oC.gb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === aC) return OC;
-         const PC = [],
-           AC = this.memory().buffer;
-         if (lC % 4 !== 0 || lC + aC > AC.byteLength) return this.crash(JC, `events of ${aC} bytes at ${lC} outside ${AC.byteLength} bytes of memory`), OC;
-         const KC = new DataView(AC, lC, aC),
-           LC = this.rings.net,
-           vC = (DC, lC) => DC + lC <= CC ? LC.copyWritten(DC, lC) : null;
-         let bC = 0;
- ... (91 more removed lines; see GitHub link above)
+           return void this.host.warn(`texture pack ${jF} didn't update to version ${pF}`, vF)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L722-L726` → after: `L371-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L371-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L371-L382) · [Before (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L722-L726)

```diff
-         return PC
-       }
-       takeSends(CC) {
-         this.atSendsStop = !0;
-         try {
+         null === HF || this.xl || this.playerPack !== FF || (this.ownChanges++, this.setOwn(HF), this.onGamePack || this.change({
+           pack: HF,
+           gameSource: null
+         }, !1), await this.storePlayerPack(HF) && this.announce())
+       }
+       announce() {
+         const FF = (0, tF.e)();
+         null !== FF && this.ownAnnouncements.add(FF)
+       }
+       setOwn(FF) {
+         this.playerPack = FF;
+         for (const pF of [...this.ownListeners]) try {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L729-L731` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L385) · [Before (L729-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L729-L731)

```diff
-           this.crashOn(UC, DC)
-         } finally {
-           this.atSendsStop = !1
+           this.host.warn("a texture pack listener threw", jF)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L748-L754` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L388-L392) · [Before (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L748-L754)

```diff
-       initOf(CC, DC) {
-         const lC = this.memory().buffer;
-         if (CC.byteLength !== oC.kb) return this.crash(wC, `worker-out Init record at ${DC} is ${CC.byteLength} bytes, not a view`), null;
-         const aC = new DataView(CC.buffer, CC.byteOffset, oC.kb),
-           PC = aC.getUint32(0, !0),
-           AC = aC.getUint32(4, !0);
-         return PC + AC > lC.byteLength ? (this.crash(wC, `worker-out Init record at ${DC} names ${AC} bytes at ${PC} outside ${lC.byteLength} bytes of memory`), null) : new Uint8Array(lC, PC, AC)
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L756-L771` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L394-L398) · [Before (L756-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L756-L771)

```diff
-       forEachOut(CC, DC, lC, aC, PC, AC, KC) {
-         if (!this.headerReadable()) return;
-         const LC = this.headerView(),
-           vC = LC[lC],
-           bC = LC[aC];
-         if (0 === bC) return;
-         const cC = this.memory().buffer;
-         if (vC % 4 !== 0 || vC + bC > cC.byteLength) return void this.crash(CC, `${DC} of ${bC} bytes at ${vC} outside ${cC.byteLength} bytes of memory`);
-         const hC = new DataView(cC, vC, bC);
-         let kC = 0;
-         for (; kC < bC;) {
-           const lC = kC + PC,
-             aC = lC <= bC ? hC.getUint32(kC + AC, !0) : -1;
-           if (aC < 0 || aC > bC - lC) return void this.crash(CC, `${DC} record at ${kC} overruns its ${bC} bytes`);
-           if (KC(hC.getUint32(kC, !0), hC.getUint32(kC + 4, !0), new Uint8Array(cC, vC + lC, aC), kC), this.stopped) return;
-           kC = lC + (0, oC.pe)(aC)
+       async storePlayerPack(FF) {
+         try {
+           return null === FF ? (await this.host.store.removeItem(WF.c), !0) : await this.host.store.setItem(WF.c, FF)
+         } catch (jF) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", jF), !1
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L774-L789` → after: `L401-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L401-L404) · [Before (L774-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L774-L789)

```diff
-       forEachEvent(CC) {
-         if (this.stopped || null === this.lastHeader) return;
-         const DC = this.headerView(),
-           lC = DC[oC.gb.EventsPtr],
-           aC = DC[oC.gb.EventsLen];
-         if (0 === aC) return;
-         const PC = this.memory().buffer;
-         if (lC % 4 !== 0 || lC + aC > PC.byteLength) return void this.crash(JC, `events of ${aC} bytes at ${lC} outside ${PC.byteLength} bytes of memory`);
-         const AC = new DataView(PC, lC, aC);
-         let KC = 0;
-         for (; KC < aC;) {
-           const DC = KC + oC.T,
-             lC = DC <= aC ? AC.getUint32(KC, !0) : -1,
-             PC = lC >>> 16;
-           if (lC < 0 || PC > aC - DC) return void this.crash(JC, `event record at ${KC} overruns its ${aC} bytes`);
-           CC(65535 & lC, AC, DC, PC), KC = DC + (0, oC.pe)(PC)
+       change(FF, jF) {
+         if (!this.xl) {
+           this.changes++, this.onGamePack = jF, this.state = FF;
+           for (const FF of [...this.listeners.keys()]) this.deliver(FF)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L792-L849` → after: `L407-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L407-L415) · [Before (L792-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L792-L849)

```diff
-       crashOn(CC, DC) {
-         DC instanceof aC.d ? this.crash(JC, DC.message) : this.crash(CC, DC)
-       }
-       crash(CC, DC) {
-         this.stopped || (this.stopped = !0, this.handlers.onCrash({
-           site: CC,
-           error: DC,
-           header: this.lastHeader
-         }))
-       }
-       headerWord(CC) {
-         return this.headerReadable() ? this.headerView()[CC] : 0
-       }
-       headerReadable() {
-         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
-       }
- ... (42 more removed lines; see GitHub link above)
+       deliver(FF) {
+         if (!this.xl && this.listeners.has(FF) && this.listeners.get(FF) !== this.state) {
+           this.listeners.set(FF, this.state);
+           try {
+             FF(this.state)
+           } catch (jF) {
+             this.host.warn("a texture pack listener threw", jF)
+           }
+         }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L852-L921` → after: `L418-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L418-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L418-L422) · [Before (L852-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L852-L921)

```diff
- 
-     function AC() {
-       const CC = aC;
-       if (null === CC) return (0, oC.e)();
-       const DC = (0, oC.e)(!CC.scanned);
-       return CC.scanned = !0, DC
-     }
-   },
-   38373: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => oC
-     });
-     const oC = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
- ... (54 more removed lines; see GitHub link above)
+     async function sF(FF, jF, pF) {
+       const HF = (0, KF.e)(await pF.fetchPack(jF));
+       if (null !== HF) return {
+         pack: HF,
+         key: jF
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L924` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L429-L430) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L924)

```diff
-         arrayBufferDetached: (0, aC.U)(null === (DC = (0, aC.O)(lC, "detached")) || void 0 === DC ? void 0 : DC.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+         pack: vF,
+         key: oF
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L930-L960` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L435) · [Before (L930-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L930-L960)

```diff
-       let DC = "[object Object]";
-       try {
-         DC = String(CC)
-       } catch {}
-       if ("[object Object]" !== DC) return DC;
-       try {
-         var lC, oC;
-         return null !== (lC = null === (oC = JSON.stringify(CC)) || void 0 === oC ? void 0 : oC.slice(0, bC)) && void 0 !== lC ? lC : DC
-       } catch {
-         return DC
-       }
-     }
-   },
-   38164: (CC, DC, lC) => {
-     CC.exports = lC.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
- ... (15 more removed lines; see GitHub link above)
+       return null === FF || FF.metaData.id === oF.e
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L963-L964` → after: `L438-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L438-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L438-L440) · [Before (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L963-L964)

```diff
-     function PC(CC, DC) {
-       return "unreachable" === CC && DC > 0
+     function yF(FF) {
+       const jF = (0, KF.e)(FF);
+       return ZF(jF) ? null : jF
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L966-L982` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L442-L448) · [Before (L966-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L966-L982)

```diff
- 
-     function AC(CC, DC, lC) {
-       const oC = function(CC) {
-         return CC instanceof WebAssembly.RuntimeError ? /unreachable/i.test(CC.message) ? "unreachable" : /out of bounds/i.test(CC.message) ? "out_of_bounds" : "runtime_error" : (CC instanceof RangeError || CC instanceof Error && "InternalError" === CC.name) && /call stack|recurs … [truncated]
-       }(CC);
-       if ("unreachable" !== oC) return {
-         kind: oC,
-         panic: null,
-         refusedBytes: 0
-       };
-       const aC = DC(),
-         PC = lC();
-       return {
-         kind: oC,
-         panic: PC > 0 ? null : aC,
-         refusedBytes: PC
- ... (1 more removed lines; see GitHub link above)
+     async function JF(FF) {
+       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vF.d;
+       if (null === FF.pack) return null;
+       const {
+         packAssets: HF
+       } = await Promise.all([pF.e(248), pF.e(56)]).then((() => pF(65937)));
+       return HF(FF, jF)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L987` → after: `L452-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L452-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/246.js#L452-L457) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/246.js#L987)

```diff
-       return CC.replace(/\s*\n\s*/g, " / ").slice(0, KC)
+       const jF = (0, WF.u)();
+       return null === jF ? () => {} : (jF.onmessage = jF => {
+         FF.readPlayerPack((0, tF.f)(jF.data))
+       }, () => {
+         jF.close()
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/247.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/247.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/247.js#L4-L9) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/247.js#L4-L8)

```diff
-   38277: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => AC,
-       d: () => aC,
-       f: () => PC
+   36237: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       packDisplayName: () => sF,
+       packModelMessage: () => ZF,
+       packModelSummary: () => JF,
+       refusedPackModels: () => yF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L10-L75` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/247.js#L11-L18) · [Before (L10-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/247.js#L10-L75)

```diff
-     var oC = lC(1907);
-     class aC extends Error {
-       constructor(CC) {
-         super("The game server didn't answer in time"), this.leg = CC, this.name = "SeatRequestTimedOut"
-       }
-     }
-     const PC = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
- ... (50 more removed lines; see GitHub link above)
+     var HF = pF(36242),
+       oF = pF(36246);
+     const vF = "DRACO",
+       WF = 0,
+       tF = 1,
+       KF = 0,
+       zF = 1,
+       CF = 32768;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L78-L119` → after: `L21-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L21-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/247.js#L21-L93) · [Before (L78-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/247.js#L78-L119)

```diff
-       return 2 ** Math.floor(Math.log2(Math.max(1, CC / aC)))
-     }
- 
-     function AC(CC) {
-       return (CC / aC).toFixed(1)
-     }
-   },
-   38229: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => PC,
-       f: () => LC,
-       h: () => KC,
-       l: () => AC,
-       m: () => vC,
-       p: () => bC,
-       s: () => hC
- ... (26 more removed lines; see GitHub link above)
+       const jF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
+       let pF = 0;
+       const HF = () => {
+           if (pF >= FF.byteLength) throw new RangeError("past the stream");
+           return FF[pF++]
+         },
+         oF = () => {
+           if (pF + 4 > FF.byteLength) throw new RangeError("past the stream");
+           const HF = jF.getUint32(pF, !0);
+           return pF += 4, HF
+         },
+         qF = () => {
+           let FF = 0;
+           for (let jF = 0; jF < 35; jF += 7) {
+             const pF = HF();
+             if (FF += (127 & pF) * 2 ** jF, 0 === (128 & pF)) return FF
+ ... (57 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L124` → after: `L124-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L124-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/247.js#L124-L153) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/247.js#L124)

```diff
-       return CC - Math.floor(CC / 6)
+       var jF;
+       return null !== (jF = FF.name) && void 0 !== jF ? jF : FF.fromFolderName || FF.id
+     }
+ 
+     function ZF(FF, jF, pF) {
+       return `Texture pack "${FF}": model "${jF}" was not loaded because it ${pF}. The default model is used instead.`
+     }
+ 
+     function yF(FF, jF, pF) {
+       let {
+         strictDraco: vF = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const WF = {};
+       for (const [tF, KF] of Object.entries(jF)) {
+         let jF;
+         if (KF.startsWith("data:")) try {
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L128-L700` → after: `L157-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/247.js#L157-L161) · [Before (L128-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/247.js#L128-L700)

```diff
-       const lC = Math.max(CC, DC);
-       let oC = 0;
-       for (let aC = -lC; aC <= lC; aC++)
-         for (let PC = -lC; PC <= lC; PC++)
-           for (let AC = -lC; AC <= lC; AC++) kC(CC, DC, aC, PC, AC) && oC++;
-       return oC
-     }
- 
-     function kC(CC, DC, lC, oC, aC) {
-       const PC = lC * lC + aC * aC;
-       return CC === DC ? PC + oC * oC <= CC * CC : CC > DC ? Math.abs(oC) <= DC && PC + oC * oC <= CC * CC : PC <= CC * CC && PC + oC * oC <= DC * DC
-     }
-   },
-   38221: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => BC,
- ... (557 more removed lines; see GitHub link above)
+       const pF = Object.keys(jF);
+       if (0 === pF.length) return null;
+       if (1 === pF.length) return ZF(FF, pF[0], jF[pF[0]]);
+       const HF = pF.map((FF => `"${FF}" ${jF[FF]}`)).join("; ");
+       return `Texture pack "${FF}": ${pF.length} models were not loaded (${HF}). The default models are used instead.`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/248.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/248.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016)

#### 1. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L4-L10` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/248.js#L4-L8) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/248.js#L4-L10)

```diff
-   38025: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       ITEM_FILES_WITHOUT_SPRITE: () => KC,
-       ITEM_SPRITES: () => PC,
-       ITEM_SPRITES_WITHOUT_FILE: () => AC,
-       ITEM_SPRITE_RUNS: () => aC,
-       MAX_SPRITE_ITEM_ID: () => oC
+   36242: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => LF,
+       f: () => TF,
+       j: () => MF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L12-L16` → after: `L10-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L10-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/248.js#L10-L531) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/248.js#L12-L16)

```diff
-     const oC = 10113,
-       aC = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       PC = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       AC = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       KC = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var HF = pF(36246);
+     const oF = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       vF = {
+         items: 1024,
+         perFile: 1024,
+ ... (506 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/249.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/249.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L4-L7` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L15) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L7)

```diff
-   43319: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC,
-       c: () => PC
+   36255: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       animatedBlockTextures: () => KF,
+       armourAtlasUrl: () => WF,
+       averageColors: () => zF,
+       blockAtlasUrls: () => vF,
+       blockAtlasWidth: () => HF,
+       buildHash: () => qF,
+       builtTextureIndexFingerprint: () => CF,
+       imagesPerAtlas: () => oF,
+       outputHash: () => gF,
+       rotatedBlockTextures: () => tF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L9-L109` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/249.js#L17-L20) · [Before (L9-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/249.js#L9-L109)

```diff
-     var oC = lC(2479),
-       aC = lC(1180);
- 
-     function PC(CC, DC) {
-       return null !== CC.gameSource && (0, oC.n)(DC, CC.gameSource)
-     }
- 
-     function AC(CC, DC) {
-       if (null === CC.gameSource || "" === CC.gameSource || null === DC) return !0;
-       const lC = (0, aC.l)(DC) ? (0, aC.n)(DC) : null;
-       return null !== lC && PC(CC, lC)
-     }
-   },
-   43299: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => KC
- ... (85 more removed lines; see GitHub link above)
+     const HF = 8,
+       oF = [256, 256, 256, 256, 256, 256, 130],
+       vF = [pF(36264), pF(36270), pF(36273), pF(36282), pF(36291), pF(36299), pF(36305)],
+       WF = pF(36310),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L111-L119` → after: `L22-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L22-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/249.js#L22-L305) · [Before (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/249.js#L111-L119)

```diff
-         Glb: 1,
-         LifeformAtlas: 2,
-         ArmourAtlas: 3,
-         Cape: 4,
-         GroupAtlas: 5,
-         Particle: 6,
-         AttachmentImage: 7,
-         BlockImage: 8,
-         GreyscaleArmour: 9
+         "alloy_kiln_top[rot[1": pF(36317),
+         "alloy_kiln_top[rot[2": pF(36322),
+         "alloy_kiln_top[rot[3": pF(36324),
+         "alloy_kiln_top[rot[4": pF(36327),
+         "auto_bench_top[rot[1": pF(36334),
+         "auto_bench_top[rot[2": pF(36341),
+         "auto_bench_top[rot[3": pF(36348),
+         "auto_bench_top[rot[4": pF(36357),
+         "belt_tunnel_exit_top[rot[1": pF(36360),
+         "belt_tunnel_exit_top[rot[2": pF(36365),
+         "belt_tunnel_exit_top[rot[3": pF(36374),
+         "belt_tunnel_exit_top[rot[4": pF(36383),
+         "belt_tunnel_top[rot[1": pF(36387),
+         "belt_tunnel_top[rot[2": pF(36392),
+         "belt_tunnel_top[rot[3": pF(36398),
+         "belt_tunnel_top[rot[4": pF(36402),
+ ... (268 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L122-L123` → after: `L308-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L308-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/249.js#L308-L537) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/249.js#L122-L123)

```diff
-         File: 0,
-         Item: 1
+         "Active Radar2": pF(37821),
+         "Active Radar3": pF(37823),
+         "Active Radar4": pF(37830),
+         "Active Radar5": pF(37835),
+         "Active Radar|meta|rot22": pF(37821),
+         "Active Radar|meta|rot23": pF(37823),
+         "Active Radar|meta|rot24": pF(37830),
+         "Active Radar|meta|rot25": pF(37835),
+         "Active Radar|meta|rot32": pF(37821),
+         "Active Radar|meta|rot33": pF(37823),
+         "Active Radar|meta|rot34": pF(37830),
+         "Active Radar|meta|rot35": pF(37835),
+         "Active Radar|meta|rot42": pF(37821),
+         "Active Radar|meta|rot43": pF(37823),
+         "Active Radar|meta|rot44": pF(37830),
+         "Active Radar|meta|rot45": pF(37835),
+ ... (214 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L125-L901` → after: `L539-L10950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L539-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/249.js#L539-L10950) · [Before (L125-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/249.js#L125-L901)

```diff
-       hC = 0,
-       kC = 1,
-       QC = 2;
- 
-     function rC(CC) {
-       const DC = (0, oC.r)();
-       DC.catch((() => {}));
-       let aC = null;
-       return {
-         glbUrl: CC,
-         lifeformAtlasUrl: async CC => (await DC).lifeformAtlasUrl(CC),
-         armourAtlasUrl: async () => (await lC.e(239).then((() => lC(36008)))).armourAtlasUrl,
-         capeUrl: async CC => (await DC).capeUrl(CC),
-         attachmentImageUrl: async CC => (await DC).attachmentImageUrl(CC),
-         blockImageUrl: async CC => (await DC).blockImageUrl(CC),
-         groupAtlasUrl: async CC => (await DC).groupAtlasUrl(CC),
- ... (761 more removed lines; see GitHub link above)
+       zF = {
+         Unloaded: [
+           [244, 0, 255],
+           [0, 0, 0]
+         ],
+         Dirt: [
+           [133, 98, 77],
+           [139, 102, 80],
+           [127, 92, 74]
+         ],
+         "Messy Dirt": [
+           [123, 87, 59],
+           [129, 90, 62],
+           [118, 81, 57]
+         ],
+         "Grass Block": [
+ ... (10396 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/250.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/250.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L4-L7)

```diff
-   38148: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => KC,
-       e: () => AC
+   38227: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       WasmTextureWorker: () => JF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L9-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L8-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L9-L11)

```diff
-     var oC = lC(4747);
-     let aC = null,
-       PC = null;
+     var HF = pF(640),
+       oF = pF(4726),
+       vF = pF(38235),
+       WF = pF.n(vF);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L14-L31` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L14) · [Before (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L14-L31)

```diff
-       return PC ??= lC.e(248).then((() => lC(38025))).then((CC => {
-         let {
-           ITEM_SPRITES: DC,
-           ITEM_SPRITES_WITHOUT_FILE: lC,
-           ITEM_FILES_WITHOUT_SPRITE: PC
-         } = CC;
-         aC = function(CC, DC, lC) {
-           const aC = new Set,
-             PC = (0, oC.x)(DC);
-           let AC = 0;
-           for (const [oC, KC] of CC.entries()) oC === PC[AC] ? AC++ : aC.add(KC);
-           if ("" !== lC)
-             for (const KC of lC.split(oC.r)) aC.add(KC);
-           return aC
-         }(DC.split(oC.r), lC, PC)
-       }), (CC => {
- ... (2 more removed lines; see GitHub link above)
+       return WF()('(()=>{var FF={d:(jF,pF)=>{for(var HF in pF)FF.o(pF,HF)&&!FF.o(jF,HF)&&Object.defineProperty(jF,HF,{enumerable:!0,get:pF[HF]})},o:(FF,jF)=>Object.prototype.hasOwnProperty.call(FF,jF),r:FF=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(F … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L35-L56` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L23) · [Before (L35-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L35-L56)

```diff
-       var DC, lC;
-       return null !== (DC = null === (lC = aC) || void 0 === lC ? void 0 : lC.has(CC)) && void 0 !== DC && DC
-     }
-   },
-   38135: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => bC,
-       i: () => LC,
-       j: () => KC,
-       n: () => vC
-     });
-     var oC = lC(2223);
-     let aC = null,
-       PC = 0;
-     const AC = new Set;
- 
- ... (6 more removed lines; see GitHub link above)
+       return "" === FF ? [] : FF.split("\0")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L60-L61` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L27-L28) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L60-L61)

```diff
-       aC = CC, PC++, (0, oC.d)();
-       for (const DC of AC) DC()
+       if ("" !== FF)
+         for (const jF of FF.split("\n")) console.error(jF)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L134-L138` → after: `L32-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L32-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L32-L76) · [Before (L134-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L134-L138)

```diff
-       return "string" === typeof CC ? (0, LC.l)(CC, DC) : DC
-     }
- 
-     function RC(CC) {
-       return XC(CC.width, bC)
+       return async function(FF, jF) {
+         const pF = Object.keys(FF),
+           HF = [],
+           oF = new Map,
+           vF = new Uint32Array(pF.length);
+         for (const [WF, tF] of pF.entries()) {
+           const {
+             url: jF
+           } = FF[tF];
+           oF.has(jF) || (oF.set(jF, HF.length), HF.push(jF)), vF[WF] = oF.get(jF)
+         }
+         return {
+           sources: await jF(HF),
+           names: pF.join("\0"),
+           sourceOfName: vF
+         }
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L142-L144` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L80-L81) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L142-L144)

```diff
-       var lC;
-       const oC = null !== (lC = CC.applyTo) && void 0 !== lC ? lC : "both";
-       return "both" === oC || oC === DC
+       const pF = CF.s.from(FF, jF ? CF.o.Optional : CF.o.Error);
+       return pF.code !== CF.o.Fetch && pF.code !== CF.o.Error && (0, zF.e)(pF.message), pF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L148-L149` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L85) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L148-L149)

```diff
-       const DC = RC(CC);
-       return "glow" === CC.style ? DC * cC : Math.ceil(DC / 2) + 1
+       return FF.message ? new Error(`the texture worker failed: ${FF.message}`) : new CF.s(CF.o.Load, "the texture worker failed to start")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L151-L214` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L87-L91) · [Before (L151-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L151-L214)

```diff
- 
-     function nC(CC, DC, lC) {
-       var oC, AC;
-       const bC = null !== (oC = yC(CC.info)) && void 0 !== oC ? oC : {},
-         nC = "string" === typeof CC.name ? CC.name : "",
-         wC = bC.subtitle;
-       if (Array.isArray(bC.content) && 0 === bC.content.length && !(Array.isArray(wC) && wC.length > 0)) return null;
-       const uC = "number" === typeof CC.hideNameSeed ? CC.hideNameSeed : null,
-         jC = "" === nC || !0 === CC.mesh ? nC : (0, aC.d)(nC, !lC.canSeeRealPlayerNames, uC);
-       if (!jC && !bC.content) return null;
-       const SC = "string" === typeof CC.colour ? CC.colour : "default",
-         BC = Object.hasOwn(PC.l, SC) ? PC.l[SC] : void 0,
-         sC = bC.content ? (0, LC.g)(bC.content, LC.c.DEFAULT_FONT_SIZE, lC, BC) : [{
-           kind: "text",
-           text: jC,
-           size: LC.c.DEFAULT_FONT_SIZE,
- ... (48 more removed lines; see GitHub link above)
+     class JF {
+       constructor(FF) {
+         this.worker = FF, this.failure = void 0, this.abandonStep = null, FF.addEventListener("error", (FF => {
+           FF.preventDefault(), this.failure ??= yF(FF)
+         }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L216-L244` → after: `L93-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L93-L105) · [Before (L216-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L216-L244)

```diff
-       const YC = JC.height + OC.height + GC + gC,
-         NC = JC.width + LC.c.HORIZONTAL_PADDING,
-         pC = OC.width + LC.c.HORIZONTAL_PADDING,
-         CD = Math.max(NC, pC),
-         DD = (zC - CD) / 2,
-         lD = Math.max(VC.height, HC);
-       return {
-         width: zC,
-         height: YC,
-         draw: CC => {
-           const DC = [];
-           if (CC.fillStyle = MC, CC.fillRect(DD, lD, CD, JC.height), (0, LC.k)(ZC, (zC - NC) / 2 + LC.c.HORIZONTAL_PADDING / 2, lD, JC.height, CC, lC, DC), dC) {
-             const oC = lD + JC.height;
-             CC.fillStyle = IC, CC.fillRect(DD, oC, CD, OC.height), (0, LC.k)(dC, (zC - pC) / 2 + LC.c.HORIZONTAL_PADDING / 2, oC, OC.height, CC, lC, DC)
-           }
-           let oC = null;
- ... (13 more removed lines; see GitHub link above)
+       static async generateRequired(FF, jF, pF, vF) {
+         let WF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CF.d,
+           zF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const gF = (0, KF.g)();
+         if (null !== gF) throw ZF(new CF.s(CF.o.Load, gF), !1);
+         let iF;
+         const yF = new AbortController;
+         try {
+           iF = new JF(function() {
+             try {
+               return new tF
+             } catch (FF) {
+               throw new CF.s(CF.o.Load, `the texture worker failed to start: ${(0,qF.f)(FF)}`)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L246-L270` → after: `L107-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L107-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L107-L157) · [Before (L246-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L246-L270)

```diff
-           }
-           if (qC) {
-             const DC = [];
-             EC(qC, "nametag") && DC.push({
-               x: DD,
-               y: lD,
-               width: CD,
-               height: JC.height + (dC ? OC.height : 0)
-             }), oC && EC(qC, "healthbar") && DC.push(oC), DC.length > 0 && function(CC, DC, lC) {
-               const oC = RC(DC),
-                 aC = oC / 2,
-                 PC = CC => CC.width > 0 && CC.height > 0,
-                 AC = lC.map((CC => ({
-                   x: CC.x + aC,
-                   y: CC.y + aC,
-                   width: CC.width - oC,
- ... (9 more removed lines; see GitHub link above)
+           }());
+           const gF = (0, KF.b)().catch((FF => {
+               throw new CF.s(CF.o.Load, function(FF) {
+                 return `the texture module didn't load (${(0,qF.f)(FF)})`
+               }(FF))
+             })),
+             ZF = (async () => {
+               const vF = function(FF, jF, pF) {
+                 const HF = [],
+                   oF = new Map,
+                   vF = FF => {
+                     let jF = oF.get(FF);
+                     return void 0 === jF && (jF = HF.length, HF.push(FF), oF.set(FF, jF)), jF
+                   },
+                   WF = [],
+                   tF = [],
+ ... (35 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L272-L289` → after: `L159-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L159-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L159-L198) · [Before (L272-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L272-L289)

```diff
-               };
-               if (CC.save(), CC.strokeStyle = DC.colour, CC.lineWidth = oC, CC.lineJoin = "round", "glow" === DC.style) CC.shadowColor = DC.colour, CC.shadowBlur = oC * cC, KC(AC), KC(AC);
-               else if ("double" === DC.style) {
-                 KC(AC);
-                 const CC = oC + 2;
-                 KC(AC.map((DC => ({
-                   x: DC.x + CC,
-                   y: DC.y + CC,
-                   width: DC.width - 2 * CC,
-                   height: DC.height - 2 * CC
-                 }))))
-               } else KC(AC);
-               CC.restore()
-             }(CC, qC, DC)
-           }(0, LC.i)(DC, CC);
-           for (let aC = 0; aC < tC.length; aC++) {
- ... (2 more removed lines; see GitHub link above)
+               }(FF, jF, HF.c.map(oF.h));
+               return {
+                 inputs: vF,
+                 sources: await sF(pF, yF.signal)
+               }
+             })(),
+             [RF, {
+               inputs: DF,
+               sources: hF
+             }] = await Promise.all([gF, ZF]),
+             bF = [DF.blocks.buffer, DF.numbers.buffer, DF.index.buffer, DF.armour.buffer, hF.sourceOfName.buffer];
+           for (const FF of hF.sources) bF.push(FF.buffer);
+           const OF = [],
+             {
+               assets: YF,
+               layerCap: XF,
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L291-L357` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L200) · [Before (L291-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L291-L357)

```diff
-         }
-       }
-     }
-   },
-   38064: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => PC,
-       e: () => XC,
-       g: () => kC,
-       i: () => xC,
-       j: () => EC,
-       k: () => RC,
-       l: () => vC,
-       p: () => cC
-     });
-     var oC = lC(682),
- ... (51 more removed lines; see GitHub link above)
+         } catch (DF) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L359-L508` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L202) · [Before (L359-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L359-L508)

```diff
-           AC.push({
-             kind: "icon",
-             icon: String(QC.icon),
-             size: vC(null === (kC = bC(QC.style)) || void 0 === kC ? void 0 : kC.fontSize, PC.DEFAULT_FONT_SIZE)
-           });
-           continue
-         }
-         if (LC(QC) && (0, aC.vb)(QC)) {
-           AC.push({
-             kind: "text",
-             text: "",
-             size: DC,
-             colour: oC
-           });
-           continue
-         }
- ... (134 more removed lines; see GitHub link above)
+           throw yF.abort(), null === (RF = iF) || void 0 === RF || RF.terminate(), ZF(DF, !1)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L564-L645` → after: `L205-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L205-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L205-L214) · [Before (L564-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L564-L645)

```diff
-     }
-     const wC = new Map(Object.entries(xC).map((CC => {
-       let [DC, lC] = CC;
-       return [DC, nC(lC)]
-     })));
-     let uC = !1;
-     const jC = new Set;
-     var SC = lC(38156);
-     const BC = "Jetbrains Mono",
-       sC = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
-       ZC = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
- 
-     function UC(CC) {
-       return CC.split(",").map((CC => {
-         const [DC, lC = DC] = CC.slice(2).split("-");
-         return [parseInt(DC, 16), parseInt(lC, 16)]
- ... (66 more removed lines; see GitHub link above)
+       async generateOptional() {
+         let FF;
+         try {
+           FF = await this.request({
+             type: "optional"
+           }, [])
+         } catch (jF) {
+           throw ZF(jF, !0)
+         } finally {
+           this.terminate()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L647` → after: `L216-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L216-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L216-L231) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L647)

```diff
-         return this.latin
+         return lF(FF.warnings),
+           function(FF) {
+             let {
+               blocks: jF,
+               counts: pF,
+               values: HF
+             } = FF;
+             const oF = {};
+             let vF = 0;
+             for (const [WF, tF] of iF(jF).entries()) {
+               const FF = [];
+               for (let jF = 0; jF < pF[WF]; jF++, vF += 3) FF.push([HF[vF], HF[vF + 1], HF[vF + 2]]);
+               oF[tF] = FF
+             }
+             return oF
+           }(FF)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L649` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L233) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L649)

```diff
-       loadRest() {
+       terminate() {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L651-L659` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L235) · [Before (L651-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L651-L659)

```diff
-         this.restWanted || (this.restWanted = !0, null === (CC = this.rest) || void 0 === CC || CC.load())
-       }
-       async untilLoadedFor(CC) {
-         await this.load(), this.loadFor(CC), await document.fonts.load(`16px '${BC}'`, CC).catch((DC => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", CC, DC)
-         }))
-       }
-       loadFor(CC) {
-         !this.restWanted && dC.test(CC) && this.loadRest()
+         this.worker.terminate(), null === (FF = this.abandonStep) || void 0 === FF || FF.call(this)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L661-L697` → after: `L237-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L237-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L237-L258) · [Before (L661-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L661-L697)

```diff
-     }(WC);
- 
-     function fC(CC) {
-       Object.assign(qC, CC), qC.loadsFontRest && mC.loadRest(), WC(!1)
-     }
- 
-     function GC(CC) {
-       CC !== tC && (tC = CC, WC())
-     }
- 
-     function gC(CC) {
-       if ("none" === JC || null === CC) return;
-       CC(IC, "all" === JC ? 0 : eC, new Uint8Array(0)) && (JC = "none")
-     }
-     const zC = new Map,
-       YC = new Map;
- ... (21 more removed lines; see GitHub link above)
+       request(FF, jF, pF) {
+         return new Promise(((HF, oF) => {
+           if (void 0 !== this.failure) return void oF(this.failure);
+           let vF = CF.w.None,
+             WF = 0,
+             tF = null;
+           const KF = () => {
+             var FF;
+             null === (FF = tF) || void 0 === FF || FF.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
+           };
+           this.abandonStep = () => {
+             KF(), oF(new Error("the texture worker was terminated"))
+           }, this.worker.onmessage = jF => {
+             let {
+               data: zF
+             } = jF;
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L699-L835` → after: `L260-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L260-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L260-L273) · [Before (L699-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L699-L835)

```diff
-             return PC.drawImage(CC, 0, 0), PC.globalCompositeOperation = "multiply", PC.fillStyle = `rgb(${lC}, ${oC}, ${aC})`, PC.fillRect(0, 0, AC.width, AC.height), PC.globalCompositeOperation = "destination-in", PC.drawImage(CC, 0, 0), AC
-           }(oC, lC)
-         } finally {
-           oC.close()
-         }
-       })).then((CC => {
-         zC.get(aC) === AC && YC.delete(aC), CC !== AC.image && (AC.image = CC, WC(!1))
-       }), (DC => {
-         console.warn(`[bloxd-wasm-client] text icon ${CC} did not load`, DC), zC.get(aC) === AC && (zC.delete(aC), YC.delete(aC), null !== AC.image && WC(!1))
-       })), AC.image
-     }(0, kC.e)((() => {
-       YC.clear();
-       for (const [CC, {
-           image: DC
-         }] of zC) null !== DC && YC.set(CC, DC);
-       zC.clear(), WC(!1)
- ... (121 more removed lines; see GitHub link above)
+               const oF = new Error(RF(pF, jF));
+               void 0 !== HF && (oF.stack = HF);
+               return oF
+             }(zF, WF)) : zF.type !== FF.type ? oF(new Error(`the texture worker answered ${zF.type} to ${FF.type}`)) : HF(zF))
+           }, this.worker.onerror = FF => {
+             KF(), oF(yF(FF))
+           }, this.worker.onmessageerror = () => {
+             KF(), oF(new Error("the texture worker's answer couldn't be read"))
+           };
+           try {
+             this.worker.postMessage(FF, jF), tF = (0, CF.x)((() => {
+               KF();
+               const jF = new CF.s("required" === FF.type ? `${CF.o.Stalled}${vF}` : CF.o.Optional, RF("the texture worker stopped responding", WF));
+               oF(jF)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L838-L880` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L278) · [Before (L838-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L838-L880)

```diff
-           let aC = AC.c.VERTICAL_PADDING / 2;
-           for (const PC of oC) {
-             if (0 === PC.items.length) continue;
-             const {
-               width: CC,
-               height: oC,
-               sizes: KC
-             } = (0, AC.e)(PC.items.map((CC => CC.content)), DC, lC);
-             PC.items.forEach(((CC, DC) => {
-               CC.size = KC[DC]
-             })), PC.width = CC, PC.height = oC, PC.y = aC, aC += oC + AC.c.LINE_SPACING
-           }
-           return oC
-         }(oC.content, DC, lC);
-       let KC = 0,
-         LC = AC.c.VERTICAL_PADDING,
- ... (27 more removed lines; see GitHub link above)
+         }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L916-L918` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L283) · [Before (L916-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L916-L918)

```diff
-       const lC = sC.encode(JSON.stringify(DC)),
-         oC = new Uint8Array(lC.length + 1);
-       return oC[0] = CC, oC.set(lC, 1), oC
+       return jF > 0 ? `${FF}, its module's memory ${Math.round(jF/2**20)} MiB` : FF
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L920-L950` → after: `L285-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L285-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L285-L294) · [Before (L920-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L920-L950)

```diff
-     const UC = {
-         name: "Ag",
-         info: null,
-         colour: "default",
-         ranks: [],
-         effects: [],
-         health: .5,
-         rL: null,
-         hideNameSeed: null
-       },
-       TC = [ZC(yC.Nametag, UC), ZC(yC.Nametag, {
-         ...UC,
-         info: {
-           content: [{
-             str: "Ag"
-           }],
- ... (15 more removed lines; see GitHub link above)
+   },
+   38251: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => HF,
+       g: () => oF,
+       h: () => vF,
+       l: () => WF
+     });
+     const HF = 1024,
+       oF = 1024 * HF;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L953-L970` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L297) · [Before (L953-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L953-L970)

```diff
-       rC.k.load().then((() => {
-         if (CC()) return;
-         const DC = (0, aC.g)(1, 1, {
-           willReadFrequently: !0
-         });
-         var lC;
-         DC && (lC = DC.canvas, TC.map((CC => JC(CC, lC))))
-       }))
-     }
-     let MC = rC.y;
- 
-     function IC() {
-       jC.clear(), SC.clear()
-     }
- 
-     function eC(CC, DC) {
- ... (2 more removed lines; see GitHub link above)
+       return 2 ** Math.floor(Math.log2(Math.max(1, FF / oF)))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L973-L1054` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L300-L301) · [Before (L973-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L973-L1054)

```diff
-     function qC(CC, DC, lC) {
-       CC.set(DC, lC), CC.size > XC && CC.delete(CC.keys().next().value)
-     }
- 
-     function tC(CC, DC, lC) {
-       if (CC === yC.Nametag) {
-         let CC = eC(jC, DC);
-         return void 0 === CC && (CC = (0, LC.d)(JSON.parse(DC), lC, wC), qC(jC, DC, CC)), CC
-       }
-       if (CC === yC.MultilineText) {
-         var aC;
-         const CC = JSON.parse(DC),
-           oC = JSON.stringify(null !== (aC = CC.box) && void 0 !== aC ? aC : null),
-           PC = "number" === typeof CC.shown ? CC.shown : null;
-         let AC = eC(SC, oC);
-         void 0 === AC && (AC = KC(CC.box, lC, wC), qC(SC, oC, AC));
- ... (66 more removed lines; see GitHub link above)
+     function WF(FF) {
+       return (FF / oF).toFixed(1)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L1056-L1060` → after: `L303-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L303-L306) · [Before (L1056-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L1056-L1060)

```diff
-     const FC = 2 ** Math.floor(Math.log2(iC));
- 
-     function JC(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+   },
+   38235: FF => {
+     FF.exports = function(FF, jF, pF, HF) {
+       var oF = self || window;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L1071-L1093` → after: `L309-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L309-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L309-L320) · [Before (L1071-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L1071-L1093)

```diff
-           vC = tC(KC, LC, PC)
-         } finally {
-           PC.restore()
-         }
-         if (null === vC || !(vC.width > 0 && vC.height > 0)) return [0, 0];
-         const bC = Math.min(1, iC / vC.width, iC / vC.height),
-           cC = CC => oC ? function(CC) {
-             const DC = 2 ** Math.ceil(Math.log2(CC));
-             return Math.min(FC, DC - CC > CC - DC / 2 ? DC / 2 : DC)
-           }(CC) : Math.min(iC, Math.ceil(CC * bC)),
-           [hC, kC] = [cC(vC.width), cC(vC.height)];
-         ! function(CC, DC, lC, oC, aC) {
-           const PC = Math.max(CC.width, lC),
-             AC = Math.max(CC.height, oC),
-             KC = aC || PC * AC > Math.max(EC * lC * oC, xC),
-             [LC, vC] = KC ? [lC, oC] : [PC, AC];
- ... (7 more removed lines; see GitHub link above)
+           var vF;
+           try {
+             vF = new oF.Blob([FF])
+           } catch (zF) {
+             (vF = new(oF.BlobBuilder || oF.WebKitBlobBuilder || oF.MozBlobBuilder || oF.MSBlobBuilder)).append(FF), vF = vF.getBlob()
+           }
+           var WF = oF.URL || oF.webkitURL,
+             tF = WF.createObjectURL(vF),
+             KF = new oF[jF](tF, pF);
+           return WF.revokeObjectURL(tF), KF
+         } catch (zF) {
+           return new oF[jF]("data:application/javascript,".concat(encodeURIComponent(FF)), pF)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L1097-L1103` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/250.js#L323-L324) · [Before (L1097-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/250.js#L1097-L1103)

```diff
-         ! function(CC, DC) {
-           BC < RC && (BC++, console.warn(`[bloxd-wasm-client] ${CC}`, DC))
-         }("could not raster a text plane", PC);
-         try {
-           DC.width = 1
-         } catch {}
-         return [0, 0]
+         if (!HF) throw Error("Inline worker is not supported");
+         return new oF[jF](HF, pF)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/251.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/251.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L4-L12` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L5-L7) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L4-L12)

```diff
-   38121: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => KC
-     });
-     var oC = lC(1355);
- 
-     function aC(CC) {
-       const DC = /(\d*\.?\d+)px/.exec(CC);
-       return DC ? Number(DC[1]) : null
+   42247: (FF, jF, pF) => {
+     function HF() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L16-L144` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L11) · [Before (L16-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L16-L144)

```diff
-       return CC.split(/[\s,]+/).pop()
-     }
-     let AC = !1;
-     const KC = {
-       debug: !1,
-       align: "center",
-       vAlign: "middle",
-       fontSize: 14,
-       fontWeight: "",
-       fontStyle: "",
-       fontVariant: "",
-       font: "Arial",
-       lineHeight: null,
-       justify: !1,
-       drawText: function(CC, DC, oC, KC, LC, vC) {
-         if (LC <= 0 || vC <= 0 || this.fontSize <= 0) return {
- ... (113 more removed lines; see GitHub link above)
+       return FF instanceof Uint8Array && (!HF() || !Buffer.isBuffer(FF))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L165-L172` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L14-L15) · [Before (L165-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L165-L172)

```diff
-     function bC(CC, DC, lC) {
-       if ("string" !== typeof CC) return DC;
-       try {
-         const lC = JSON.parse(CC);
-         return lC && "object" === typeof lC ? lC : DC
-       } catch (oC) {
-         return void 0 !== lC && console.error(`Couldn't parse ${lC}`, oC), DC
-       }
+     function vF(FF) {
+       return FF instanceof ArrayBuffer
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L176` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L19) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L176)

```diff
-       return bC(CC, null, "a leaderboard's rows")
+       return !!HF() && Buffer.isBuffer(FF)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L178-L183` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L21-L35) · [Before (L178-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L178-L183)

```diff
- 
-     function hC(CC, DC) {
-       var lC, oC;
-       return null !== DC && void 0 !== DC ? DC : {
-         status: null !== (lC = CC.status) && void 0 !== lC ? lC : "loading",
-         entries: null !== (oC = CC.entries) && void 0 !== oC ? oC : []
+     var tF = pF(42251).b,
+       KF = pF(42257).d,
+       zF = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     jF.d = function(FF) {
+       if (!oF(FF) && !vF(FF) && !WF(FF)) throw new TypeError(zF);
+       var jF = !1,
+         pF = !1;
+       oF(FF) ? jF = !0 : vF(FF) && (pF = !0, FF = new Uint8Array(FF));
+       var HF, tF, CF, qF = new KF(FF),
+         gF = qF.maxCompressedLength();
+       if (jF ? (HF = new Uint8Array(gF), CF = qF.compressToBuffer(HF)) : pF ? (HF = new ArrayBuffer(gF), tF = new Uint8Array(HF), CF = qF.compressToBuffer(tF)) : (HF = Buffer.alloc(gF), CF = qF.compressToBuffer(HF)), !HF.slice) {
+         var iF = new Uint8Array(Array.prototype.slice.call(HF, 0, CF));
+         if (jF) return iF;
+         if (pF) return iF.buffer;
+         throw new Error("Not implemented")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L188` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L44) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L188)

```diff
-       return "number" === typeof CC && Number.isFinite(CC) && CC > 0 ? CC : DC
+       return 506832829 * FF >>> jF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L192-L205` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L48) · [Before (L192-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L192-L205)

```diff
-       const lC = kC(CC.size, 1);
-       let oC = kC(CC.width, kC(2.5 * lC, 2.5)),
-         aC = kC(CC.height, kC(3.75 * lC, 3.75));
-       Number.isFinite(PC * aC / oC) && Number.isFinite(AC * oC / aC) || (oC = 2.5, aC = 3.75);
-       const KC = aC / oC,
-         LC = Math.max(1, Math.min(PC, DC / KC));
-       return {
-         width: oC,
-         height: aC,
-         layoutWidth: Math.max(PC, AC / KC),
-         layoutHeight: Math.max(AC, PC * KC),
-         pixelWidth: Math.round(LC),
-         pixelHeight: Math.round(Math.max(1, Math.min(DC, LC * KC)))
-       }
+       return FF[jF] + (FF[jF + 1] << 8) + (FF[jF + 2] << 16) + (FF[jF + 3] << 24)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L208-L303` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L51-L52) · [Before (L208-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L208-L303)

```diff
-     function rC(CC, DC, lC, AC, bC, cC) {
-       CC.setTransform(1, 0, 0, 1, 0, 0), CC.fillStyle = aC.I.defaultNameTagBackground, CC.fillRect(0, 0, DC, lC), CC.scale(DC / AC.layoutWidth, lC / AC.layoutHeight), CC.translate((AC.layoutWidth - PC) / 2, 0),
-         function(CC, DC, lC, PC) {
-           var AC, bC, cC, hC;
-           const {
-             top: kC,
-             around: QC,
-             showPlayerText: rC,
-             localPlayerDbId: XC
-           } = lC, {
-             whiteUiText: RC,
-             grayUiText: EC,
-             yellowUiText: xC
-           } = aC.I;
-           CC.textBaseline = "middle";
-           const nC = function(DC, lC, oC, aC, PC, AC) {
- ... (80 more removed lines; see GitHub link above)
+     function vF(FF, jF, pF) {
+       return FF[jF] === FF[pF] && FF[jF + 1] === FF[pF + 1] && FF[jF + 2] === FF[pF + 2] && FF[jF + 3] === FF[pF + 3]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L306-L307` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L55-L60) · [Before (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L306-L307)

```diff
-     function yC(CC, DC) {
-       return Array.isArray(CC) ? CC.slice(0, DC).filter((CC => CC && Number.isFinite(CC.rank) && Number.isFinite(CC.value))) : []
+     function WF(FF, jF, pF, HF, oF) {
+       return pF <= 60 ? (HF[oF] = pF - 1 << 2, oF += 1) : pF < 256 ? (HF[oF] = 240, HF[oF + 1] = pF - 1, oF += 2) : (HF[oF] = 244, HF[oF + 1] = pF - 1 & 255, HF[oF + 2] = pF - 1 >>> 8, oF += 3),
+         function(FF, jF, pF, HF, oF) {
+           var vF;
+           for (vF = 0; vF < oF; vF++) pF[HF + vF] = FF[jF + vF]
+         }(FF, jF, HF, oF, pF), oF + pF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L310-L317` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L63-L64) · [Before (L310-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L310-L317)

```diff
-     function iC(CC, DC) {
-       const lC = [];
-       let oC = !1;
-       return CC.forEach(((aC, PC) => {
-         if (null !== DC && aC.value === DC.value) return void lC.push(DC.rank);
-         const AC = PC > 0 && aC.value === CC[PC - 1].value;
-         AC || (oC = 0 === PC && 1 !== aC.rank), lC.push(AC && !oC ? lC[PC - 1] : aC.rank)
-       })), lC
+     function tF(FF, jF, pF, HF) {
+       return HF < 12 && pF < 2048 ? (FF[jF] = 1 + (HF - 4 << 2) + (pF >>> 8 << 5), FF[jF + 1] = 255 & pF, jF + 2) : (FF[jF] = 2 + (HF - 1 << 2), FF[jF + 1] = 255 & pF, FF[jF + 2] = pF >>> 8, jF + 3)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L327-L328` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L67-L69) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L327-L328)

```diff
-     function aC(CC) {
-       return Array.from(CC).length
+     function KF(FF, jF, pF, HF) {
+       for (; HF >= 68;) jF = tF(FF, jF, pF, 64), HF -= 64;
+       return HF > 64 && (jF = tF(FF, jF, pF, 60), HF -= 60), tF(FF, jF, pF, HF)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L331-L346` → after: `L72-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L72-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L72-L105) · [Before (L331-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L331-L346)

```diff
-     function PC(CC) {
-       const DC = [""];
-       let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         aC = "";
-       const PC = () => {
-         DC.push(""), lC = 0, aC = ""
-       };
-       for (const AC of CC.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(AC)) PC();
-         else if (/^\s+$/.test(AC)) aC += AC;
-       else if (AC.length > 0) {
-         const CC = Array.from(AC);
-         lC > 0 && lC + aC.length + CC.length > oC && PC(), DC[DC.length - 1] += aC, lC += aC.length, aC = "";
-         for (const aC of CC) lC >= oC && PC(), DC[DC.length - 1] += aC, lC++
-       }
-       return DC[DC.length - 1] += aC, DC
+     function zF(FF, jF, tF, zF, CF) {
+       for (var qF = 1; 1 << qF <= tF && qF <= 14;) qF += 1;
+       var gF = 32 - (qF -= 1);
+       "undefined" === typeof pF[qF] && (pF[qF] = new Uint16Array(1 << qF));
+       var iF, lF = pF[qF];
+       for (iF = 0; iF < lF.length; iF++) lF[iF] = 0;
+       var sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF, XF = jF + tF,
+         QF = jF,
+         mF = jF,
+         IF = !0;
+       if (tF >= 15)
+         for (sF = XF - 15, yF = HF(oF(FF, jF += 1), gF); IF;) {
+           DF = 32, JF = jF;
+           do {
+             if (ZF = yF, hF = DF >>> 5, DF += 1, JF = (jF = JF) + hF, jF > sF) {
+               IF = !1;
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L396-L411` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L109) · [Before (L396-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L396-L411)

```diff
-       return `team-${CC.iconName}`
-     }
-     const uC = new Map;
-     for (const [UC, TC] of Object.entries(xC)) {
-       const CC = wC(TC),
-         DC = EC.I[UC];
-       DC && uC.set(DC.toLowerCase(), {
-         icon: CC,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
-       })
+       this.array = FF
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L413-L414` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L111-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L111-L129) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L413-L414)

```diff
-     let jC = !1;
-     const SC = new Set;
+     CF.prototype.maxCompressedLength = function() {
+       var FF = this.array.length;
+       return 32 + FF + Math.floor(FF / 6)
+     }, CF.prototype.compressToBuffer = function(FF) {
+       var jF, pF = this.array,
+         HF = pF.length,
+         oF = 0,
+         vF = 0;
+       for (vF = function(FF, jF, pF) {
+           do {
+             jF[pF] = 127 & FF, (FF >>>= 7) > 0 && (jF[pF] += 128), pF += 1
+           } while (FF > 0);
+           return pF
+         }(HF, FF, vF); oF < HF;) vF = zF(pF, oF, jF = Math.min(HF - oF, 65536), FF, vF), oF += jF;
+       return vF
+     }, jF.d = CF
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L416-L420` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L131-L133) · [Before (L416-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L416-L420)

```diff
-     function BC(CC) {
-       if (CC !== jC) {
-         jC = CC;
-         for (const CC of SC) CC()
-       }
+     function HF(FF, jF, pF, HF, oF) {
+       var vF;
+       for (vF = 0; vF < oF; vF++) pF[HF + vF] = FF[jF + vF]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L423` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L136) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L423)

```diff
-     function sC(CC) {
+     function oF(FF, jF, pF, HF) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L425` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L138) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L425)

```diff
-       return "string" === typeof CC && jC && null !== (DC = uC.get(CC.toLowerCase())) && void 0 !== DC ? DC : null
+       for (oF = 0; oF < HF; oF++) FF[jF + oF] = FF[jF - pF + oF]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L429-L430` → after: `L142-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L142-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L142-L198) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L429-L430)

```diff
-       return SC.add(CC), () => {
-         SC.delete(CC)
+       this.array = FF, this.pos = 0
+     }
+     vF.prototype.readUncompressedLength = function() {
+       for (var FF, jF, pF = 0, HF = 0; HF < 32 && this.pos < this.array.length;) {
+         if (FF = this.array[this.pos], this.pos += 1, (jF = 127 & FF) << HF >>> HF !== jF) return -1;
+         if (pF |= jF << HF, FF < 128) return pF;
+         HF += 7
+       }
+       return -1
+     }, vF.prototype.uncompressToBuffer = function(FF) {
+       for (var jF, vF, WF, tF, KF = this.array, zF = KF.length, CF = this.pos, qF = 0; CF < KF.length;)
+         if (jF = KF[CF], CF += 1, 0 === (3 & jF)) {
+           if ((vF = 1 + (jF >>> 2)) > 60) {
+             if (CF + 3 >= zF) return !1;
+             WF = vF - 60, vF = 1 + ((vF = KF[CF] + (KF[CF + 1] << 8) + (KF[CF + 2] << 16) + (KF[CF + 3] << 24)) & pF[WF]), CF += WF
+           }
+ ... (41 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L434` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L202) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L434)

```diff
-   38126: (CC, DC, lC) => {
+   42370: (FF, jF, pF) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L436-L439` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L204-L205) · [Before (L436-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L436-L439)

```diff
-       B: () => rC,
-       E: () => yC,
-       G: () => iC,
-       J: () => RC,
+       b: () => vF,
+       d: () => oF,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L448-L449` → after: `L374-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L374-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L374-L392) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L448-L449)

```diff
-       w: () => bC,
-       x: () => cC
+       x: () => hF,
+       A: () => EF,
+       D: () => uF,
+       H: () => UF,
+       G: () => RF,
+       I: () => mF,
+       L: () => lF,
+       P: () => QF,
+       T: () => BF,
+       W: () => gF,
+       _: () => iF,
+       $: () => PF,
+       ab: () => qj,
+       cb: () => pj,
+       eb: () => cF,
+       fb: () => GF,
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L451-L528` → after: `L394-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L394-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L394-L422) · [Before (L451-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L451-L528)

```diff
-     var oC = lC(2178);
-     const aC = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (62 more removed lines; see GitHub link above)
+     var HF = pF(42379),
+       oF = pF(42359),
+       vF = pF(42390);
+     const WF = [48e3, 44100, 32e3],
+       tF = [24e3, 22050, 16e3];
+     var KF, zF, CF = pF(42375),
+       qF = pF(42396);
+     ! function(FF) {
+       FF[FF.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", FF[FF.SLICE_DPA = 2] = "SLICE_DPA", FF[FF.SLICE_DPB = 3] = "SLICE_DPB", FF[FF.SLICE_DPC = 4] = "SLICE_DPC", FF[FF.IDR = 5] = "IDR", FF[FF.SEI = 6] = "SEI", FF[FF.SPS = 7] = "SPS", FF[FF.PPS = 8] = "PPS", FF[FF.AUD = 9] = "AUD", FF … [truncated]
+     }(KF || (KF = {})),
+     function(FF) {
+       FF[FF.RASL_N = 8] = "RASL_N", FF[FF.RASL_R = 9] = "RASL_R", FF[FF.BLA_W_LP = 16] = "BLA_W_LP", FF[FF.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", FF[FF.VPS_NUT = 32] = "VPS_NUT", FF[FF.SPS_NUT = 33] = "SPS_NUT", FF[FF.PPS_NUT = 34] = "PPS_NUT", FF[FF.AUD_NUT = 35] = "AUD_NUT",  … [truncated]
+     }(zF || (zF = {}));
+     const gF = function*(FF) {
+         let jF = 0,
+           pF = -1;
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L530-L533` → after: `L424-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L424-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L424-L433) · [Before (L530-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L530-L533)

```diff
-       RA: {
-         numLines: 1,
-         charsPerLine: 19,
-         uiFontSize: 1.95
+       iF = function*(FF, jF) {
+         let pF = 0;
+         const HF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
+         for (; pF + jF <= FF.length;) {
+           let FF;
+           1 === jF ? FF = HF.getUint8(pF) : 2 === jF ? FF = HF.getUint16(pF, !1) : 3 === jF ? FF = (0, oF.ub)(HF, pF, !1) : ((0, oF.K)(4 === jF), FF = HF.getUint32(pF, !1)), pF += jF, yield {
+             offset: pF,
+             length: FF
+           }, pF += FF
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L535-L556` → after: `L435-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L435-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L435-L963) · [Before (L535-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L535-L556)

```diff
-       nameTag: {
-         numLines: 1,
-         charsPerLine: 13,
-         uiFontSize: 4.6
-       }
-     };
- 
-     function EC(CC, DC) {
-       const {
-         numLines: lC,
-         charsPerLine: oC
-       } = RC[DC];
-       return xC(CC, lC, oC, !1)
-     }
- 
-     function xC(CC, DC, lC, oC, aC) {
- ... (6 more removed lines; see GitHub link above)
+       lF = FF => 31 & FF,
+       sF = FF => {
+         const jF = [],
+           pF = FF.length;
+         for (let HF = 0; HF < pF; HF++) HF + 2 < pF && 0 === FF[HF] && 0 === FF[HF + 1] && 3 === FF[HF + 2] ? (jF.push(0, 0), HF += 2) : jF.push(FF[HF]);
+         return new Uint8Array(jF)
+       },
+       ZF = new Uint8Array([0, 0, 0, 1]),
+       yF = FF => {
+         const jF = FF.reduce(((FF, jF) => FF + ZF.byteLength + jF.byteLength), 0),
+           pF = new Uint8Array(jF);
+         let HF = 0;
+         for (const oF of FF) pF.set(ZF, HF), HF += ZF.byteLength, pF.set(oF, HF), HF += oF.byteLength;
+         return pF
+       },
+       JF = (FF, jF) => {
+ ... (513 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L558` → after: `L965-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L965-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/251.js#L965-L8303) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/251.js#L558)

```diff
-       return PC.join("\n")
+       },
+       MF = FF => {
+         for (let jF = 0; jF < 4; jF++)
+           for (let pF = 0; pF < (3 === jF ? 2 : 6); pF++) {
+             if (FF.readBits(1)) {
+               const pF = Math.min(64, 1 << 4 + (jF << 1));
+               jF > 1 && (0, oF.Kc)(FF);
+               for (let jF = 0; jF < pF; jF++)(0, oF.Kc)(FF)
+             } else(0, oF.Jc)(FF)
+           }
+       },
+       TF = (FF, jF) => {
+         const pF = [];
+         for (let HF = 0; HF < jF; HF++) pF[HF] = LF(FF, HF, jF, pF)
+       },
+       LF = (FF, jF, pF, HF) => {
+ ... (7323 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/252.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/252.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/252.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/252.js#L4-L7)

```diff
-   41939: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => oC,
-       c: () => aC
+   43796: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       default: () => vF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L9-L260` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/252.js#L8-L9) · [Before (L9-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/252.js#L9-L260)

```diff
-     const oC = "The world isn't loaded, so no blocks can be seen.",
-       aC = "The world isn't loaded, so nothing in it can be seen."
-   },
-   41204: (CC, DC, lC) => {
-     function oC(CC) {
-       return !(!CC.lobbyLeaderboardInfo && !CC.lobbyManage)
-     }
-     lC.d(DC, {
-       d: () => oC
-     })
-   },
-   38862: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => aC,
-       e: () => oC
-     });
- ... (236 more removed lines; see GitHub link above)
+     var HF = pF(38235),
+       oF = pF.n(HF);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L263-L264` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/252.js#L12) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/252.js#L263-L264)

```diff
-       var CC, DC;
-       return null !== (CC = null === (DC = (0, oC.h)()) || void 0 === DC ? void 0 : DC.itemBridgeSources) && void 0 !== CC ? CC : PC.c
+       return oF()('/*! For license information please see replayMoments.worker.dd63be76.worker.js.LICENSE.txt */\n(()=>{var FF={7:(FF,jF,pF)=>{var HF=pF(10),oF=pF(31);FF.exports={Protocol:HF.Service,assemble:HF.assembleProtocol},oF.copyOwnProperties(HF,FF.exports)},10:(FF,jF,pF)= … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L562-L729` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/252.js#L15-L19) · [Before (L562-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/252.js#L562-L729)

```diff
-   43107: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => jC,
-       d: () => uC,
-       f: () => SC,
-       h: () => wC,
-       l: () => xC
-     });
-     var oC = lC(41366),
-       aC = lC(1355),
-       PC = lC(2238),
-       AC = lC(2250),
-       KC = lC(4738),
-       LC = lC(38868),
-       vC = lC(1541),
-       bC = lC(38313),
- ... (152 more removed lines; see GitHub link above)
+   38235: FF => {
+     FF.exports = function(FF, jF, pF, HF) {
+       var oF = self || window;
+       try {
+         try {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L731-L738` → after: `L21-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/252.js#L21-L31) · [Before (L731-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/252.js#L731-L738)

```diff
-           let {
-             pos: lC,
-             qA: oC
-           } = CC;
-           null === (DC = (0, bC.h)()) || void 0 === DC || DC.send(kC.b.OpenIronChest, (0, kC.y)({
-             RC: lC,
-             qA: oC
-           }))
+           try {
+             vF = new oF.Blob([FF])
+           } catch (zF) {
+             (vF = new(oF.BlobBuilder || oF.WebKitBlobBuilder || oF.MozBlobBuilder || oF.MSBlobBuilder)).append(FF), vF = vF.getBlob()
+           }
+           var WF = oF.URL || oF.webkitURL,
+             tF = WF.createObjectURL(vF),
+             KF = new oF[jF](tF, pF);
+           return WF.revokeObjectURL(tF), KF
+         } catch (zF) {
+           return new oF[jF]("data:application/javascript,".concat(encodeURIComponent(FF)), pF)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L816` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/252.js#L34-L35) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/252.js#L816)

```diff
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", lC)
+         if (!HF) throw Error("Inline worker is not supported");
+         return new oF[jF](HF, pF)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L9)

```diff
-   54445: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => yC,
-       d: () => KC,
-       h: () => AC,
-       k: () => vC
+   54924: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       loadGlbAsset: () => Qj,
+       loadGlbTree: () => Xj
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L11-L13` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L9-L11) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L11-L13)

```diff
-     var oC = lC(39266),
-       aC = lC(40844),
-       PC = lC(40840);
+     var HF = pF(40227),
+       oF = pF(121),
+       vF = pF(1329);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L15-L33` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L13-L14) · [Before (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L15-L33)

```diff
-     function AC(CC, DC, lC, oC) {
-       const aC = PC.v;
-       DC.fill(0), CC.gravity.toArray(DC, aC.gravity), CC.colorDead.toArray(DC, aC.colorDead), lC[aC.ramp] = CC.useRampGradients ? 1 : 0;
-       const AC = CC.getColorGradients(),
-         KC = hC(CC, AC, "colour", oC);
-       lC[aC.colorCount] = KC;
-       for (let PC = 0; PC < KC; PC++) {
-         var LC;
-         const CC = AC[kC(AC, PC)];
-         DC[aC.colorPositions + PC] = CC.gradient, CC.color1.toArray(DC, aC.color1 + 4 * PC), (null !== (LC = CC.color2) && void 0 !== LC ? LC : CC.color1).toArray(DC, aC.color2 + 4 * PC)
-       }
-       const vC = CC.getVelocityGradients(),
-         bC = hC(CC, vC, "Zy", oC);
-       lC[aC.velocityCount] = bC;
-       for (let PC = 0; PC < bC; PC++) XC(DC, aC.Zy + 4 * PC, vC[kC(vC, PC)]);
-       const cC = CC.useRampGradients ? CC.getColorRemapGradients() : null,
- ... (3 more removed lines; see GitHub link above)
+     function WF(FF) {
+       return (0, oF.isDiscordClient)() ? `https://${vF.b.discordDomain}/${FF.href}` : FF.href
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L37-L49` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L25) · [Before (L37-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L37-L49)

```diff
-       return {
-         key: [],
-         texels: new Uint8Array(4 * PC.k)
-       }
-     }
-     const LC = [];
- 
-     function vC(CC, DC) {
-       return bC(CC, LC), !iC(LC, DC.key) && (DC.key.length = 0, DC.key.push(...LC), DC.key.length > 0 && function(CC, DC) {
-         for (let lC = 0; lC < PC.k; lC++) aC.n.GetCurrentGradient(lC / PC.k, CC, ((CC, DC, lC) => {
-           oC.Color3.LerpToRef(CC.color, DC.color, lC, cC)
-         })), DC[4 * lC] = 255 * cC.r, DC[4 * lC + 1] = 255 * cC.g, DC[4 * lC + 2] = 255 * cC.b, DC[4 * lC + 3] = 255
-       }(CC.getRampGradients(), DC.texels), !0)
+       return CF()('(()=>{class FF extends Error{}function jF(jF,pF){const HF=jF._malloc(pF);if(0===HF)throw new FF(`Draco: the decoder\'s heap refused ${pF} bytes`);return HF}function pF(pF,HF,oF,vF){let WF=null,tF=null,KF=null;try{WF=new pF.Decoder,tF=new pF.DecoderBuffer,tF.Ini … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L52-L58` → after: `L44-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L44-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L44-L72) · [Before (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L52-L58)

```diff
-     function bC(CC, DC) {
-       DC.length = 0;
-       const lC = CC.useRampGradients ? CC.getRampGradients() : null;
-       if (null !== lC && void 0 !== lC && lC.length) {
-         DC.push(lC.length);
-         for (const CC of lC) DC.push(CC.gradient, CC.color.r, CC.color.g, CC.color.b)
-       }
+     function YF() {
+       if (!yF) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
+       const {
+         scriptUrl: FF,
+         wasmBinaryUrl: jF
+       } = yF;
+       return JF ??= (0, KF.J)(jF), JF.catch((() => {
+         JF = null
+       })), bF.workersStarted++, Promise.all([JF, (0, lF.n)()]).then((jF => {
+         let [pF] = jF;
+         return new Promise(((jF, HF) => {
+           const oF = new qF;
+           oF.onerror = FF => {
+             oF.onmessage = null, oF.onerror = null, oF.terminate(), HF(new Error("Draco: the decode worker failed to start" + (FF.message ? `: ${FF.message}` : " (its script did not load)")))
+           }, oF.onmessage = FF => {
+             let {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L62-L63` → after: `L75-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L75-L78) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L62-L63)

```diff
-     function hC(CC, DC, lC, oC) {
-       return DC ? DC.length > PC.e ? (oC(`particleStops:${lC}`, `GPU particles use the first 2 and last ${PC.e-2} of more than ${PC.e} ${lC} gradient stops (${CC.name})`), PC.e) : DC.length : 0
+     function XF(FF) {
+       const jF = RF.indexOf(FF); - 1 !== jF && RF.splice(jF, 1);
+       const pF = DF.shift();
+       pF && mF(pF)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L67-L73` → after: `L82-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L82-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L82-L117) · [Before (L67-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L67-L73)

```diff
-       return DC < 2 || CC.length <= PC.e ? DC : CC.length - PC.e + DC
-     }
-     const QC = new Float32Array(PC.p),
-       rC = new Uint32Array(QC.buffer);
- 
-     function yC(CC, DC, lC) {
-       return AC(CC, QC, rC, lC), DC && iC(rC, DC) ? null : rC.slice()
+       FF.busy = !0, FF.releaseTimer && (clearTimeout(FF.releaseTimer), FF.releaseTimer = null);
+       FF.worker.then((pF => {
+         const HF = hF++;
+         pF.onmessage = oF => {
+           let {
+             data: vF
+           } = oF;
+           if (("decoded" === vF.id || "decodeError" === vF.id) && vF.seq === HF) {
+             if (pF.onmessage = null, pF.onerror = null, "decoded" === vF.id) return bF.decodes++, jF.resolve({
+               indices: vF.indices,
+               attributes: vF.attributes,
+               totalVertices: vF.totalVertices
+             }), void(() => {
+               const jF = DF.shift();
+               jF ? QF(FF, jF) : (FF.busy = !1, FF.releaseTimer = setTimeout((() => {
+                 const jF = RF.indexOf(FF); - 1 !== jF && RF.splice(jF, 1), FF.worker.then((FF => {
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L76-L80` → after: `L120-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L120-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L120-L136) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L76-L80)

```diff
-     function iC(CC, DC) {
-       if (CC.length !== DC.length) return !1;
-       for (let lC = 0; lC < CC.length; lC++)
-         if (CC[lC] !== DC[lC]) return !1;
-       return !0
+     function mF(FF) {
+       const jF = RF.find((FF => !FF.busy));
+       if (jF) QF(jF, FF);
+       else {
+         if (OF ??= (0, iF.i)() ? 1 : function(FF, jF) {
+             const pF = FF ? Math.max(1, Math.min(Math.floor(.5 * FF), 4)) : 1;
+             return jF ? Math.min(pF, sF) : pF
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, gF.isMobile)()), RF.length < OF) {
+           const jF = {
+             worker: YF(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return RF.push(jF), bF.mostWorkers = Math.max(bF.mostWorkers, RF.length), void QF(jF, FF)
+         }
+         DF.push(FF)
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L84-L108` → after: `L140-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L140-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L140-L146) · [Before (L84-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L84-L108)

```diff
-       var oC;
-       CC[DC] = lC.gradient, CC[DC + 1] = lC.factor1, CC[DC + 2] = null !== (oC = lC.factor2) && void 0 !== oC ? oC : lC.factor1
-     }
-   },
-   43488: (CC, DC, lC) => {
-     function oC(CC, DC, lC) {
-       const oC = DC * DC * 4,
-         aC = CC[0].layers,
-         PC = aC * (CC.length - 1) + CC[CC.length - 1].layers,
-         AC = new Uint8Array(PC * oC);
-       CC.forEach(((DC, lC) => {
-         const PC = lC + 1 < CC.length ? Math.min(DC.layers, aC) : DC.layers;
-         AC.set(new Uint8Array(DC.pixels.buffer, DC.pixels.byteOffset, PC * oC), lC * aC * oC)
-       }));
-       const KC = Math.max(1, Math.min(PC, lC || PC));
-       if (KC === PC) return [{
- ... (9 more removed lines; see GitHub link above)
+       return new Promise(((HF, oF) => {
+         mF({
+           data: new Int8Array(FF.buffer, FF.byteOffset, FF.byteLength).slice(),
+           attributeIds: jF,
+           expected: pF,
+           resolve: HF,
+           reject: oF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L110-L111` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L148) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L110-L111)

```diff
-       }
-       return LC
+       }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L113-L117` → after: `L150-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L150-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L150-L160) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L113-L117)

```diff
-     lC.d(DC, {
-       c: () => oC,
-       d: () => PC
-     });
-     const aC = new WeakMap;
+     var MF = pF(39676),
+       TF = pF(39687),
+       LF = pF(36246),
+       xF = pF(36242);
+     const fF = {
+       index: -1,
+       magFilter: void 0,
+       minFilter: void 0,
+       wrapS: void 0,
+       wrapT: void 0
+     };
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L119-L141` → after: `L162-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L162-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L162-L338) · [Before (L119-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L119-L141)

```diff
-     function PC(CC, DC, lC) {
-       var oC, PC;
-       const AC = null !== (oC = aC.get(CC)) && void 0 !== oC ? oC : new Map;
-       aC.set(CC, AC);
-       const KC = null !== (PC = AC.get(DC[0])) && void 0 !== PC ? PC : [];
-       AC.set(DC[0], KC);
-       const LC = KC.find((CC => CC.urls.length === DC.length && CC.urls.every(((CC, lC) => CC === DC[lC]))));
-       if (LC) return LC.built;
-       const vC = {
-         urls: [...DC],
-         built: lC()
-       };
-       return KC.push(vC), vC.built.catch((() => {
-         KC.splice(KC.indexOf(vC), 1)
-       })), vC.built
-     }
- ... (7 more removed lines; see GitHub link above)
+     function aF(FF) {
+       const jF = (0, xF.j)(FF.byteLength);
+       if (jF) throw new LF.m(jF);
+       const {
+         json: pF,
+         bin: HF
+       } = (0, LF.z)(FF), oF = (0, xF.f)(pF, HF);
+       if (oF) throw new LF.m(oF);
+       try {
+         return function(FF, jF) {
+           var pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF;
+           const yF = new Map,
+             JF = pF => {
+               let HF = yF.get(pF);
+               if (!HF) {
+                 var oF;
+ ... (161 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L144-L181` → after: `L341-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L341-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L341-L349) · [Before (L144-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L144-L181)

```diff
-     lC.d(DC, {
-       d: () => oC
-     })
-   },
-   54496: (CC, DC, lC) => {
-     lC.d(DC, {
-       createLiteRendererAsync: () => tL,
-       liteBabylonBackend: () => FC,
-       setPipelineFailureHook: () => KD
-     });
-     var oC = lC(39266),
-       aC = lC(39601),
-       PC = lC(39998),
-       AC = lC(39324),
-       KC = lC(40010);
-     class LC extends KC.e {
- ... (22 more removed lines; see GitHub link above)
+     async function VF(FF, jF) {
+       var pF, HF;
+       const oF = FF.draco;
+       if (!oF) throw new LF.l("not a Draco primitive");
+       let vF;
+       try {
+         vF = await jF(oF.bufferView.bytes, oF.attributeIds, oF.expected)
+       } catch (zF) {
+         throw new LF.l(`Draco decoding failed: ${zF instanceof Error?zF.message:String(zF)}`)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L183-L184` → after: `L351-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L351-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L351-L359) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L183-L184)

```diff
-       getClassName() {
-         return "LinesMesh"
+       const {
+         vertices: WF,
+         indices: tF,
+         components: KF
+       } = oF.expected;
+       if (vF.totalVertices !== WF || (null !== (pF = null === (HF = vF.indices) || void 0 === HF ? void 0 : HF.length) && void 0 !== pF ? pF : 0) !== tF || vF.attributes.some((FF => FF.size !== KF[FF.kind] || FF.data.length !== WF * FF.size))) throw new LF.l("Draco decoding gave  … [truncated]
+       for (const CF of vF.attributes) {
+         const FF = oF.normalized[CF.kind];
+         void 0 !== FF && (CF.normalized = FF)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L187-L199` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L363) · [Before (L187-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L187-L199)

```diff
-     const vC = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
-       bC = CC => 1 << vC.indexOf(CC),
-       cC = bC("VERTEXCOLOR"),
-       hC = bC("INSTANCES"),
-       kC = bC("THIN_INSTANCES"),
-       QC = bC("INSTANCESCOLOR"),
-       rC = bC("FOG"),
-       yC = bC("LITE_FRONT_LAYER");
- 
-     function iC(CC, DC, lC, oC) {
-       let aC = 0;
-       return CC.isVerticesDataPresent("color") && (aC |= cC), "none" !== DC && (aC |= hC), "thin" === DC && (aC |= kC, CC.isVerticesDataPresent("instanceColor") && (aC |= QC)), oC.fogEnabled && CC.applyFog && 0 !== oC.fogMode && (aC |= rC), lC >= 1 && (aC |= yC), aC
-     }
+     const EF = new WeakMap;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L202-L410` → after: `L366-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L366-L368) · [Before (L202-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L202-L410)

```diff
-       CC.updateColor4("color", DC.color, DC.alpha)
-     }
-     var RC = lC(39947),
-       EC = lC(39408);
-     var xC = lC(39332),
-       nC = lC(39279),
-       wC = lC(39933),
-       uC = lC(39942),
-       jC = lC(39313),
-       SC = lC(39319),
-       BC = lC(39327);
-     const sC = nC.d.GLSL;
-     class ZC {
-       constructor(CC, DC) {
-         this.name = CC, this.mr = DC, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.DH = {
-           addOnce: CC => {
- ... (193 more removed lines; see GitHub link above)
+       var pF;
+       const HF = null !== (pF = EF.get(FF)) && void 0 !== pF ? pF : jF(FF);
+       return EF.set(FF, HF), HF
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L416-L426` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L372-L376) · [Before (L416-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L416-L426)

```diff
-       return Math.max(4, 4 * Math.ceil(CC / 4))
-     }
- 
-     function GC(CC, DC, lC, oC) {
-       const aC = CC.createBuffer({
-         label: oC,
-         size: fC(DC.byteLength),
-         usage: lC,
-         mappedAtCreation: !0
-       });
-       return new Uint8Array(aC.getMappedRange(), 0, DC.byteLength).set(new Uint8Array(DC.buffer, DC.byteOffset, DC.byteLength)), aC.unmap(), aC
+       const jF = FF.bufferView,
+         pF = 5125 === FF.componentType ? Uint32Array : Uint16Array,
+         HF = jF.bytes.buffer,
+         oF = jF.bytes.byteOffset + (FF.byteOffset || 0);
+       return oF % pF.BYTES_PER_ELEMENT !== 0 ? new pF(HF.slice(oF, oF + FF.count * pF.BYTES_PER_ELEMENT), 0) : new pF(HF, oF, FF.count)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L430-L489` → after: `L380-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L380-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L380-L388) · [Before (L430-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L430-L489)

```diff
-       return Math.floor(Math.log2(Math.max(CC, DC))) + 1
-     }
- 
-     function zC(CC, DC, lC, oC, aC, PC) {
-       const AC = CC.createTexture({
-           label: PC,
-           size: {
-             width: lC,
-             height: oC,
-             depthOrArrayLayers: aC
-           },
-           format: "rgba8unorm",
-           mipLevelCount: gC(lC, oC),
-           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
-         }),
-         KC = (DC, lC, oC, PC) => {
- ... (44 more removed lines; see GitHub link above)
+       if (FF.min && FF.max) return [new Float64Array(FF.min), new Float64Array(FF.max)];
+       const pF = jF.find((FF => {
+           let {
+             kind: jF
+           } = FF;
+           return "position" === jF
+         })),
+         HF = pF ? (0, TF.j)(pF, FF.count) : new Float32Array(0);
+       return (0, TF.t)(HF.length / 3, ((FF, jF) => HF[3 * FF + jF]))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L497-L547` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L392-L393) · [Before (L497-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L497-L547)

```diff
-       if (CC.startsWith("data:")) {
-         const DC = CC.search(/[;,]/);
-         return `data:${DC>5?CC.slice(5,DC):""} URL of ${CC.length} characters`
-       }
-       return CC.length > 80 ? `${CC.slice(0,80)}...` : CC
-     }
-     async function pC(CC) {
-       const DC = await fetch(CC);
-       if (!DC.ok) throw new Error(`${NC(CC)}: ${DC.status} ${DC.statusText}`);
-       return createImageBitmap(await DC.blob(), YC)
-     }
-     async function CD(CC) {
-       const DC = await pC(CC),
-         lC = new OffscreenCanvas(DC.width, DC.height),
-         oC = lC.getContext("2d", {
-           willReadFrequently: !0
- ... (35 more removed lines; see GitHub link above)
+       const jF = FF.attributes.map((FF => {
+           var jF, pF;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L549-L550` → after: `L395-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L395-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L395-L400) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L549-L550)

```diff
-             pixels: PC,
-             layers: AC
+             kind: HF,
+             accessor: oF
+           } = FF;
+           const {
+             bufferView: vF,
+             numComponents: WF
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L553-L555` → after: `L415-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L415-L421) · [Before (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L553-L555)

```diff
-             texture: zC(CC, PC, oC, oC, AC, `atlas-${aC}-${NC(DC.urls[0])}`),
-             layerWidth: oC,
-             layers: AC
+             kind: HF,
+             data: vF.bytes,
+             offset: null !== (pF = oF.byteOffset) && void 0 !== pF ? pF : 0,
+             stride: tF,
+             components: WF,
+             glType: oF.componentType,
+             isNormalized: oF.normalized
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L557-L558` → after: `L423-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L423-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L423-L427) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L557-L558)

```diff
-         }))
-       }))
+         })),
+         pF = FF.indices,
+         HF = pF && dF(pF, nF),
+         oF = FF.position;
+       return new TF.g(jF, HF, oF.count, ...BF(oF, jF))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L560-L589` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L429) · [Before (L560-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L560-L589)

```diff
-     const lD = new Map([
-         [0, "zero"],
-         [1, "one"],
-         [768, "src"],
-         [769, "one-minus-src"],
-         [770, "src-alpha"],
-         [771, "one-minus-src-alpha"],
-         [772, "dst-alpha"],
-         [773, "one-minus-dst-alpha"],
-         [774, "dst"],
-         [775, "one-minus-dst"],
-         [776, "src-alpha-saturated"]
-       ]),
-       oD = new Map([
-         [1, [770, 1, "add"]],
-         [2, [770, 771, "add"]],
- ... (14 more removed lines; see GitHub link above)
+     const UF = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L591-L594` → after: `L431-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L431-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L431-L451) · [Before (L591-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L591-L594)

```diff
-     function aD(CC) {
-       for (const DC of (0, mC.n)(CC))
-         if (!oD.has((0, mC.l)(DC))) return !1;
-       return !0
+     function eF(FF, jF) {
+       const pF = jF.attributes.map((FF => {
+         let {
+           kind: jF,
+           data: pF,
+           size: HF,
+           byteOffset: oF,
+           byteStride: vF,
+           normalized: WF
+         } = FF;
+         return {
+           kind: jF,
+           data: pF,
+           offset: oF,
+           stride: vF,
+           components: HF,
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L598-L605` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L455-L456) · [Before (L598-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L598-L605)

```diff
-       const DC = oD.get(CC);
-       if (!DC) return null;
-       const [lC, oC, aC] = DC;
-       return {
-         srcFactor: lD.get(lC),
-         dstFactor: lD.get(oC),
-         operation: aC
-       }
+       const jF = FF.lastIndexOf("/");
+       return jF < 0 ? FF : FF.substring(jF + 1)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L610` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L460-L461) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L610)

```diff
-       AD = CC
+       const jF = FF.lastIndexOf("/");
+       return jF < 0 ? "" : FF.substring(0, jF + 1)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L615` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L465) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L615)

```diff
-       return LD.has(CC)
+       return FF.name || `node${FF.index}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L618-L735` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L487-L490) · [Before (L618-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L618-L735)

```diff
-     function bD(CC, DC, lC, oC) {
-       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       var PC;
-       vD(CC) || (null === (PC = AD) || void 0 === PC || PC(DC, lC, oC, aC))
-     }
-     class cD {
-       constructor(CC) {
-         this.resources = CC, this.matrixKey = {
-           mc: 0
-         }, this.attributesKey = {
-           mc: 0
-         }, this.inputs = Object.create(null);
-         for (let DC = 0; DC < 4; DC++) this.inputs[`world${DC}`] = new QD(this.matrixKey, 16 * DC, 64, 4)
-       }
-       release() {
-         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
- ... (102 more removed lines; see GitHub link above)
+     function kF(FF) {
+       var jF, pF, HF, oF;
+       const vF = null !== (jF = FF.minFilter) && void 0 !== jF ? jF : 9987;
+       return 9729 === (null !== (pF = FF.magFilter) && void 0 !== pF ? pF : 9729) ? null !== (HF = uF[vF]) && void 0 !== HF ? HF : 3 : null !== (oF = rF[vF]) && void 0 !== oF ? oF : 4
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1627-L1630` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L493-L494) · [Before (L1627-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L1627-L1630)

```diff
-       jc: "material.anim.x",
-       stride: "material.anim.y",
-       count: "material.anim.z",
-       perTexture: CC => `animDataPerTex[${CC}]`
+       33071: 0,
+       33648: 2
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L1633-L7944` → after: `L497-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L497-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L497-L512) · [Before (L1633-L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L1633-L7944)

```diff
-     function No(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yo;
-       return `\n\tlet atlasIdxIn = ${CC};\n\tlet animTick = ${lC.jc};\n\tlet animTickStride = ${lC.stride};\n\tlet numAnimTextures = ${lC.count};\n\t${(0,wC.d)(nC.d.WGSL,lC.perTexture)}\n\t${DC}animLayer;\n`
-     }
- 
-     function po(CC) {
-       const DC = (DC, lC) => {
-         const oC = DC > 0 ? `fragmentInputs.texAtlasIndex - ${CC.atlasLayers.toFixed(1)} * ${DC.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
-         return `${lC?"textureSampleLevel":"textureSample"}(textureAtlas${DC}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${oC}))${lC?", atlasLod":""})`
-       };
-       if (1 === CC.atlasCount) return `baseColor = ${DC(0,!1)};`;
-       let lC = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,fD.Bb)(CC.QCC)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
-       for (let oC = 0; oC < CC.atlasCount; oC++) {
-         const aC = CC.atlasLayers * (oC + 1) - .5;
-         lC += `${oC>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,fD.Bb)(aC)}) {\n\t\tbaseColor = ${DC(oC,!0)};\n\t}`
-       }
- ... (6296 more removed lines; see GitHub link above)
+     function NF(FF) {
+       var jF;
+       return null !== (jF = PF[null !== FF && void 0 !== FF ? FF : 10497]) && void 0 !== jF ? jF : 1
+     }
+ 
+     function Fj(FF) {
+       return 9728 === FF.minFilter || 9729 === FF.minFilter
+     }
+ 
+     function jj(FF) {
+       var jF, pF, HF;
+       const oF = Float64Array.from(null !== (jF = FF.scale) && void 0 !== jF ? jF : [1, 1, 1]);
+       return FF.hasCamera && (oF[0] = -1), {
+         translation: Float64Array.from(null !== (pF = FF.translation) && void 0 !== pF ? pF : [0, 0, 0]),
+         rotation: Float64Array.from(null !== (HF = FF.rotation) && void 0 !== HF ? HF : [0, 0, 0, 1]),
+         scale: oF
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L7954-L7955` → after: `L516-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L516-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L516-L523) · [Before (L7954-L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L7954-L7955)

```diff
-     function BL(CC, DC, lC, oC) {
-       CC.drawOffset(DC, oC + wL), DC[oC + uL] = CC.drawTime(), lC[oC + jL] = CC.ring.drawStart(), lC[oC + SL] = CC.ring.drawCount()
+     function pj(FF, jF) {
+       let {
+         translation: pF,
+         rotation: HF,
+         scale: oF
+       } = FF;
+       const vF = new Float32Array(16);
+       return (0, MF.d)(oF, 0, HF, 0, pF, 0, vF), jF && (0, MF.m)(vF, jF, 0, vF), vF
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L7961-L8021` → after: `L527-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L527-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L527-L552) · [Before (L7961-L8021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L7961-L8021)

```diff
-         this.device = CC, this.system = DC, this.frameIndex = lC, this.bindings = oC, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, ZL.d)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.bou … [truncated]
-           this.device.queue.writeBuffer(this.ring, CC * nL.h * 4, this.system.ring.records, CC * nL.h, (DC - CC) * nL.h)
-         };
-         const {
-           name: aC
-         } = DC;
-         this.ring = CC.createBuffer({
-           label: `particles-${aC}`,
-           size: DC.ring.records.byteLength,
-           usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
-         }), this.uniforms = CC.createBuffer({
-           label: `particles-uniforms-${aC}`,
-           size: 4 * nL.p,
-           usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
-         })
-       }
- ... (45 more removed lines; see GitHub link above)
+         this.model = FF, this.decode = jF, this.fileInfo = pF, this.uniqueRootUrl = HF, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const oF = new Set,
+           vF = (jF, pF) => {
+             const HF = FF.nodes[jF];
+             if (this.parents.has(HF)) throw new LF.l(`/nodes/${jF}: Invalid recursive node hierarchy`);
+             this.parents.set(HF, pF);
+             const WF = null === HF.mesh ? [] : FF.meshes[HF.mesh].primitives,
+               tF = WF.map((FF => {
+                 const jF = WF.length > 1;
+                 return {
+                   name: jF ? `${wF(HF)}_primitive${FF.index}` : wF(HF),
+                   node: HF,
+                   primitive: FF,
+                   part: jF,
+                   geometry: null
+                 }
+ ... (10 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8024-L8026` → after: `L555-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L555-L563) · [Before (L8024-L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8024-L8026)

```diff
-       destroy() {
-         var CC;
-         this.ring.destroy(), this.uniforms.destroy(), null === (CC = this.ramp) || void 0 === CC || CC.destroy()
+       decodeGeometries() {
+         const FF = new Map;
+         return Promise.all(this.primitives.map((async jF => {
+           const {
+             primitive: pF
+           } = jF, HF = pF.draco;
+           let oF = HF ? FF.get(HF.bufferView.index) : Promise.resolve(AF(pF));
+           oF || (oF = VF(pF, this.decode).then((FF => eF(pF, FF))), FF.set(HF.bufferView.index, oF)), jF.geometry = await oF
+         })))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8028-L8040` → after: `L565-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L565-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L565-L567) · [Before (L8028-L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8028-L8040)

```diff
-     }
-     class TL {
-       constructor(CC, DC) {
-         this.device = CC, this.resources = DC, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(409 … [truncated]
-           order: 251,
-           isTransparent: !0,
-           _worldCenter: [0, 0, 0],
-           bind: (CC, DC) => (this.bindTarget(DC), {
-             renderable: this.renderable,
-             pipeline: sD(this.device, DC),
-             draw: CC => DC === this.preparedTarget ? this.draw(CC) : 0
-           })
-         }
+       parentOf(FF) {
+         var jF;
+         return null !== (jF = this.parents.get(FF)) && void 0 !== jF ? jF : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8042-L8047` → after: `L569-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L569-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L569-L574) · [Before (L8042-L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8042-L8047)

```diff
-       rebind(CC) {
-         this.device = CC, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
-         for (const [DC, lC] of this.systems) {
-           const oC = new UL(CC, DC, lC.frameIndex, this.bindings),
-             aC = DC.ring.drawCount();
-           aC > 0 && oC.upload(0, aC), this.systems.set(DC, oC)
+       meshesUnder(FF) {
+         const jF = this.model.nodes.filter((FF => this.uses.has(FF)));
+         for (const HF of jF) {
+           const jF = this.uses.get(HF),
+             pF = jF.find((jF => jF.name === FF));
+           if (pF) return 1 === jF.length ? this.subtree(HF) : this.own.get(HF).includes(pF) ? [pF] : []
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8050-L8135` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L579-L580) · [Before (L8050-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8050-L8135)

```diff
-       build() {
-         const {
-           device: CC
-         } = this, DC = CC.createBindGroupLayout({
-           label: "particles-system",
-           entries: [{
-             binding: 0,
-             visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
-             buffer: {
-               type: "uniform"
-             }
-           }, {
-             binding: 1,
-             visibility: GPUShaderStage.VERTEX,
-             buffer: {
-               type: "read-only-storage"
- ... (70 more removed lines; see GitHub link above)
+       subtree(FF) {
+         return [...this.own.get(FF), ...FF.children.flatMap((FF => this.subtree(this.model.nodes[FF])))]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8137-L8138` → after: `L582-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L582-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L582-L588) · [Before (L8137-L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8137-L8138)

```diff
-       describePendingWork() {
-         return (0, xL.f)(this.systems.keys(), "Lite")
+       worldMatrix(FF, jF, pF) {
+         let HF = pj(jj(jF ? cF : {}), null);
+         const oF = [];
+         for (let WF = FF.part ? FF.node : this.parentOf(FF.node); WF; WF = this.parentOf(WF)) oF.unshift(WF);
+         for (const WF of oF) HF = pj(jj(WF), HF);
+         const vF = jj(FF.part ? {} : FF.node);
+         return void 0 !== pF && vF.scale.fill(pF), pj(vF, HF)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8140-L8142` → after: `L590-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L590-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L590-L595) · [Before (L8140-L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8140-L8142)

```diff
-       gH(CC, DC) {
-         const lC = new xL.b(CC, DC, this);
-         return this.systems.set(lC, new UL(this.device, lC, this.allocateFrameIndex(), this.bindings)), lC
+       floats(FF) {
+         const {
+           vertexAttributes: jF,
+           vertexCount: pF
+         } = FF.geometry;
+         return new Map(jF.map((FF => [FF.kind, (0, TF.j)(FF, pF)])))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8144-L8145` → after: `L597-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L597-L603) · [Before (L8144-L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8144-L8145)

```diff
-       sDC(CC, DC) {
-         for (const lC of this.systems.keys()) lC.sDC(CC, DC)
+       imageUrl(FF) {
+         return function(FF, jF, pF) {
+           let {
+             name: HF
+           } = jF;
+           return `data:${FF}${HF}#image${pF}`
+         }(this.uniqueRootUrl, this.fileInfo, FF)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8147-L8158` → after: `L605-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L605-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L605-L694) · [Before (L8147-L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8147-L8158)

```diff
-       canDraw(CC) {
-         const DC = this.systems.get(CC),
-           lC = CC.texture ? this.resources.boundTexture(CC.texture) : null;
-         if (!DC || !lC || !this.targetPipelines) return !1;
-         if (DC.texture = lC, DC.pipelines.length = 0, !aD(CC.blendMode)) return this.warnOnce(`blend:${CC.blendMode}`, `particle blend mode ${CC.blendMode} is not drawn (${CC.name})`), !0;
-         const oC = (0, mC.n)(CC.blendMode);
-         for (const aC of oC) {
-           const CC = this.pipelineFor(aC);
-           if (!1 === CC) return DC.pipelines.length = 0, !0;
-           CC && DC.pipelines.push(CC)
-         }
-         return DC.pipelines.length === oC.length
+       textureDesc(FF, jF) {
+         var pF;
+         let {
+           texture: HF,
+           transform: oF
+         } = FF;
+         const {
+           sampler: vF,
+           image: WF
+         } = this.model.textures[HF], {
+           bufferView: tF,
+           mimeType: KF,
+           name: zF
+         } = this.model.images[WF], CF = oF && {
+           ...oF.offset ? {
+             uOffset: oF.offset[0],
+ ... (74 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8160-L8161` → after: `L696-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L696-L715) · [Before (L8160-L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8160-L8161)

```diff
-       disposeStopped(CC) {
-         CC.dispose()
+     }
+     var vj = pF(39800),
+       Wj = pF(39661),
+       tj = pF(40217);
+ 
+     function Kj(FF) {
+       if (null === FF || void 0 === FF || !FF.min || !FF.max) return null;
+       const [jF, pF, HF] = FF.min, [oF, vF, WF] = FF.max, {
+         BoundingInfo: tF,
+         wl: KF
+       } = (0, vj.c)();
+       return new tF(new KF(jF, pF, HF), new KF(oF, vF, WF))
+     }
+ 
+     function zj(FF) {
+       (0, Wj.h)(FF) || (FF.geometry && FF.geometry.useBoundingInfoFromGeometry ? FF._updateBoundingInfo() : FF.refreshBoundingInfo(!0, !0))
+ ... (4 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8163-L8165` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/253.js#L717-L719) · [Before (L8163-L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/253.js#L8163-L8165)

```diff
-       remove(CC) {
-         const DC = this.systems.get(CC);
-         DC && (this.systems.delete(CC), DC.destroy(), this.freeFrameIndices.push(DC.frameIndex))
+       viewBytes(FF) {
+         let jF = this.viewData.get(FF.index);
+         return jF || (jF = this.bufferData.then((() => FF.bytes)), this.viewData.set(FF.index, jF)), jF
```
