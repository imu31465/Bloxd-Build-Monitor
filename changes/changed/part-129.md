# Changed — Bundle Modifications Report (Part 129 / 173)

- **Updated at**: `2026-12-04T02:09 JST`
- **Part**: `129 / 173` (**399** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 128](part-128.md) · [Part 130 →](part-130.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (324 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91)

#### 211. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1879` → after: `L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1879) · [Before (L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1879)

```diff
-     var tU = FU(25);
+     var WI = sI(35);
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1894` → after: `L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1894) · [Before (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1894)

```diff
-         }, this.maxHealth = null, this.pu = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = UU => {
+         }, this.maxHealth = null, this.MR = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = II => {
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1896` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1896) · [Before (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1896)

```diff
-           this.clearHits(), this.root = UU, this.lowLayer = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackLow")) && void 0 !== uU ? uU : null, this.arcLayer = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".Damag … [truncated]
+           this.clearHits(), this.root = II, this.lowLayer = null !== (RI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackLow")) && void 0 !== RI ? RI : null, this.arcLayer = null !== (sI = null === II || void 0 === II ? void 0 : II.querySelector(".Damag … [truncated]
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1901` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1901) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1901)

```diff
-         }, this.enabled = pU, this.token = tU.h.subscribe("damagedByOtherPlayer", (UU => {
+         }, this.enabled = eI, this.token = WI.m.subscribe("damagedByOtherPlayer", (II => {
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1904` → after: `L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1904) · [Before (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1904)

```diff
-             au: FU
+             eR: sI
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1917` → after: `L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1917) · [Before (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1917)

```diff
-         tU.h.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(aU)
+         WI.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(QI)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1930-L1931` → after: `L1930-L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1930-L1931) · [Before (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1930-L1931)

```diff
-         if (this.readHealth = UU, this.readShield = uU, this.readMaxHealth = FU, null === UU || void 0 === UU || !FU) return this.lastHealthPool = null, this.maxHealth = null, this.pu = 1, this.dead = !1, void this.drawLow();
-         const tU = UU + (null !== uU && void 0 !== uU ? uU : 0);
+         if (this.readHealth = II, this.readShield = RI, this.readMaxHealth = sI, null === II || void 0 === II || !sI) return this.lastHealthPool = null, this.maxHealth = null, this.MR = 1, this.dead = !1, void this.drawLow();
+         const WI = II + (null !== RI && void 0 !== RI ? RI : 0);
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1943` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1943) · [Before (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1943)

```diff
-         this.dead = UU <= 0, this.dead && this.clearHits(), this.lastHealthPool = tU, this.maxHealth = FU, this.pu = UU > 0 ? UU / FU : 1, this.drawLow()
+         this.dead = II <= 0, this.dead && this.clearHits(), this.lastHealthPool = WI, this.maxHealth = sI, this.MR = II > 0 ? II / sI : 1, this.drawLow()
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1963-L1966` → after: `L1963-L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1963-L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1963-L1966) · [Before (L1963-L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1963-L1966)

```diff
-         const UU = dU((gU - this.pu) / .25),
-           uU = dU((pU - this.pu) / .15000000000000002),
-           FU = this.pu < gU;
-         this.lowLayer.classList.toggle("Active", FU), this.lowLayer.classList.toggle("Critical", this.pu < pU), this.lowLayer.style.opacity = String(FU ? .55 + .3 * UU + .15 * uU : 0)
+         const II = OI((TI - this.MR) / .25),
+           RI = OI((eI - this.MR) / .15000000000000002),
+           sI = this.MR < TI;
+         this.lowLayer.classList.toggle("Active", sI), this.lowLayer.classList.toggle("Critical", this.MR < eI), this.lowLayer.style.opacity = String(sI ? .55 + .3 * II + .15 * RI : 0)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2018` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2018) · [Before (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2018)

```diff
-         (null === UU.drawnAngle || Math.abs(uU - UU.drawnAngle) > .005) && (UU.drawnAngle = uU, UU.element.style.rotate = `${uU}rad`)
+         (null === II.drawnAngle || Math.abs(RI - II.drawnAngle) > .005) && (II.drawnAngle = RI, II.element.style.rotate = `${RI}rad`)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2023` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2023) · [Before (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2023)

```diff
-         let gU = this.flashes.find((uU => null === uU.angle || null === UU ? uU.angle === UU : NU(uU.angle, UU) < .5));
+         let TI = this.flashes.find((RI => null === RI.angle || null === II ? RI.angle === II : MI(RI.angle, II) < .5));
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2073` → after: `L2073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2073) · [Before (L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2073)

```diff
-         gU.glow.classList.toggle("Everywhere", null === UU), xU.setProperty("--glowX", `${dU}px`), xU.setProperty("--glowY", `${oU}px`), xU.setProperty("--glowRx", `${WU}px`), xU.setProperty("--glowRy", `${KU}px`), gU.element.style.transformOrigin = `${dU}px ${oU}px`, null === (a … [truncated]
+         TI.glow.classList.toggle("Everywhere", null === II), JI.setProperty("--glowX", `${OI}px`), JI.setProperty("--glowY", `${AI}px`), JI.setProperty("--glowRx", `${cI}px`), JI.setProperty("--glowRy", `${zI}px`), TI.element.style.transformOrigin = `${OI}px ${AI}px`, null === (Q … [truncated]
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2125` → after: `L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2125) · [Before (L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2125)

```diff
-   42687: (UU, uU, FU) => {
+   42521: (II, RI, sI) => {
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2127` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2127) · [Before (L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2127)

```diff
-       b: () => pU
+       e: () => eI
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2129-L2131` → after: `L2129-L2131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2129-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2129-L2131) · [Before (L2129-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2129-L2131)

```diff
-     var tU = FU(2453),
-       aU = FU(42668),
-       gU = FU(1548);
+     var WI = sI(2488),
+       QI = sI(42509),
+       TI = sI(1575);
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2138-L2139` → after: `L2138-L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2138-L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2138-L2139) · [Before (L2138-L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2138-L2139)

```diff
-       const pU = (0, tU.h)("localPlayerAlive");
-       return (0, aU.p)() ? null : (0, gU.jsxs)(gU.Fragment, {
+       const eI = (0, WI.g)("localPlayerAlive");
+       return (0, QI.t)() ? null : (0, TI.jsxs)(TI.Fragment, {
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2144` → after: `L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2144) · [Before (L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2144)

```diff
-   42691: (UU, uU, FU) => {
+   42530: (II, RI, sI) => {
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2148-L2149` → after: `L2147-L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2147-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2147-L2149) · [Before (L2148-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2148-L2149)

```diff
-       f: () => KU,
-       i: () => eU
+       g: () => wI,
+       i: () => zI,
+       m: () => XI
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2151-L2152` → after: `L2151-L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2151-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2151-L2152) · [Before (L2151-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2151-L2152)

```diff
-     var tU = FU(55),
-       aU = FU(1331),
+     var WI = sI(73),
+       QI = sI(1368),
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2154-L2159` → after: `L2154-L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2154-L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2154-L2159) · [Before (L2154-L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2154-L2159)

```diff
-       pU = FU(1712),
-       nU = FU(36932),
-       NU = FU(39982),
-       dU = FU(22),
-       AU = FU(1424),
-       oU = FU(1548);
+       eI = sI(1747),
+       gI = sI(36787),
+       MI = sI(39796),
+       OI = sI(30),
+       lI = sI(1468),
+       AI = sI(1575);
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2196` → after: `L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2196) · [Before (L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2196)

```diff
-       } = (0, AU.C)(), aU = (0, NU.j)(uU ? 0 : FU);
+       } = (0, lI.H)(), QI = (0, MI.k)(RI ? 0 : sI);
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2210` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2210) · [Before (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2210)

```diff
-             children: (0, NU.d)(aU)
+             children: (0, MI.e)(QI)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2228` → after: `L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2228) · [Before (L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2228)

```diff
-       } = (0, AU.C)();
+       } = (0, lI.H)();
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2252` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2252) · [Before (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2252)

```diff
-       } = (0, AU.C)(), {
+       } = (0, lI.H)(), {
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2254` → after: `L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2254) · [Before (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2254)

```diff
-       } = (0, dU.m)(["isTouchScreen"]);
+       } = (0, OI.n)(["isTouchScreen"]);
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2268` → after: `L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2268) · [Before (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2268)

```diff
-       } = (0, AU.C)();
+       } = (0, lI.H)();
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2271` → after: `L2271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2271) · [Before (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2271)

```diff
-         children: [(0, oU.jsx)(pU.c, {
+         children: [(0, AI.jsx)(eI.b, {
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2280) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2280)

```diff
-   42654: (UU, uU, FU) => {
+   42490: (II, RI, sI) => {
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2282-L2283` → after: `L2282-L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2282-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2282-L2283) · [Before (L2282-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2282-L2283)

```diff
-       e: () => pU,
-       h: () => NU
+       b: () => eI,
+       e: () => MI
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2285-L2287` → after: `L2285-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2285-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2285-L2287) · [Before (L2285-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2285-L2287)

```diff
-     var tU = FU(42657),
-       aU = FU(41801),
-       gU = FU(25);
+     var WI = sI(42495),
+       QI = sI(41668),
+       TI = sI(35);
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2291` → after: `L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2291) · [Before (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2291)

```diff
-         this.ao = UU, this.api = uU, this.view = {
+         this.QA = II, this.api = RI, this.view = {
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2328` → after: `L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2328) · [Before (L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2328)

```diff
-         this.unsent && null !== UU && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(tU.c, {
+         this.unsent && null !== II && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(WI.d, {
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2337` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2337) · [Before (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2337)

```diff
-         }), aU.d))
+         }), QI.b))
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2343` → after: `L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2343) · [Before (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2343)

```diff
-         this.view = UU, this.ao(UU)
+         this.view = II, this.QA(II)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2349` → after: `L2349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2349) · [Before (L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2349)

```diff
-         gU.h.ao(pU, UU, !0)
+         TI.m.QA(eI, II, !0)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2353` → after: `L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2353) · [Before (L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2353)

```diff
-   42699: (UU, uU, FU) => {
+   42535: (II, RI, sI) => {
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2357-L2358` → after: `L2357-L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2357-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2357-L2358) · [Before (L2357-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2357-L2358)

```diff
-     var tU = FU(55),
-       aU = FU(1331),
+     var WI = sI(73),
+       QI = sI(1368),
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2360-L2379` → after: `L2360-L2379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2360-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2360-L2379) · [Before (L2360-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2360-L2379)

```diff
-       pU = FU(42657),
-       nU = FU(39947),
-       NU = FU(1712),
-       dU = FU(36751),
-       AU = FU(2489),
-       oU = FU(2473),
-       WU = FU(6513),
-       KU = FU(3763),
-       xU = FU(2365),
-       LU = FU(6053),
-       eU = FU(4199),
-       bU = FU(1789),
-       qU = FU(1565),
-       CU = FU(1576),
-       vU = FU(22),
-       iU = FU(2453),
- ... (4 more removed lines; see GitHub link above)
+       eI = sI(42495),
+       gI = sI(39761),
+       MI = sI(1747),
+       OI = sI(36615),
+       lI = sI(2526),
+       AI = sI(2510),
+       cI = sI(6546),
+       zI = sI(3742),
+       JI = sI(2412),
+       qI = sI(6036),
+       XI = sI(4157),
+       wI = sI(1825),
+       EI = sI(1587),
+       kI = sI(1605),
+       bI = sI(30),
+       xI = sI(2488),
+ ... (4 more added lines; see GitHub link above)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2385` → after: `L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2385) · [Before (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2385)

```diff
-     var SU = FU(1548);
+     var ZI = sI(1575);
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2390-L2391` → after: `L2390-L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2390-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2390-L2391) · [Before (L2390-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2390-L2391)

```diff
-       const UU = (0, qU.s)();
-       return 1 === UU.length && UU[0] === ZU && ((0, qU.w)(ZU), !0)
+       const II = (0, EI.o)();
+       return 1 === II.length && II[0] === LI && ((0, EI.r)(LI), !0)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2406` → after: `L2406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2406) · [Before (L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2406)

```diff
-       } = (0, sU.C)(), XU = iU > 1, RU = (0, AU.e)(), fU = !XU && RU, [lU, OU] = (0, tU.useState)(null), TU = (0, bU.h)(PU.e, jU.getView()), {
+       } = (0, SI.H)(), tI = xI > 1, fI = (0, lI.g)(), YI = !tI && fI, [UI, GI] = (0, WI.useState)(null), uI = (0, wI.i)(pI.b, CI.getView()), {
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2411` → after: `L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2411) · [Before (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2411)

```diff
-       } = (0, vU.m)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), VU = function(UU, uU) {
+       } = (0, bI.n)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), yI = function(II, RI) {
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2420` → after: `L2420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2420) · [Before (L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2420)

```diff
-                 return uU.width > 0 && uU.height > 0 && tU > FU.left && tU < FU.right && (0, hU.d)(UU) ? [uU] : []
+                 return RI.width > 0 && RI.height > 0 && WI > sI.left && WI < sI.right && (0, vI.b)(II) ? [RI] : []
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2424` → after: `L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2424) · [Before (L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2424)

```diff
-             for (const UU of tU(gU ? zU : cU)) pU = Math.max(pU, UU.bottom);
+             for (const II of WI(TI ? jI : dI)) eI = Math.max(eI, II.bottom);
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2431` → after: `L2431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2431) · [Before (L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2431)

```diff
-             aU((UU => (null === UU || void 0 === UU ? void 0 : UU.top) === NU.top && UU.bottom === NU.bottom ? UU : NU))
+             QI((II => (null === II || void 0 === II ? void 0 : II.top) === MI.top && II.bottom === MI.bottom ? II : MI))
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2439` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2439) · [Before (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2439)

```diff
-       }(lU, HU), DU = null !== mU || null !== wU, Uu = (0, eU.b)(), uu = !HU && !TU.hidden && !DU && !Uu;
+       }(UI, NI), hI = null !== aI || null !== oI, IR = (0, XI.e)(), RR = !NI && !uI.hidden && !hI && !IR;
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2446` → after: `L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2446) · [Before (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2446)

```diff
-           UU.isTrusted && "mouse" === UU.pointerType && UU.target === (null === (uU = (0, CU.O)().gameRender()) || void 0 === uU ? void 0 : uU.canvas) && QU() && jU.setHidden(!0)
+           II.isTrusted && "mouse" === II.pointerType && II.target === (null === (RI = (0, kI.ab)().gameRender()) || void 0 === RI ? void 0 : RI.canvas) && FI() && CI.setHidden(!0)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2458` → after: `L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2458) · [Before (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2458)

```diff
-         tu && (0, oU.f)()
+         WR && (0, AI.g)()
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2460-L2462` → after: `L2460-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2460-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2460-L2462) · [Before (L2460-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2460-L2462)

```diff
-       const au = null !== (uU = null !== (FU = TU.pending) && void 0 !== FU ? FU : null === (aU = qU.find((UU => UU[6]))) || void 0 === aU ? void 0 : aU[0]) && void 0 !== uU ? uU : null,
-         gu = null !== (WU = null === (KU = qU.find((UU => UU[0] === au))) || void 0 === KU ? void 0 : KU[1]) && void 0 !== WU ? WU : null;
-       return YU ? null : TU.hidden ? (0, SU.jsx)(nU.g, {
+       const QR = null !== (RI = null !== (sI = uI.pending) && void 0 !== sI ? sI : null === (QI = EI.find((II => II[6]))) || void 0 === QI ? void 0 : QI[0]) && void 0 !== RI ? RI : null,
+         TR = null !== (cI = null === (zI = EI.find((II => II[0] === QR))) || void 0 === zI ? void 0 : zI[1]) && void 0 !== cI ? cI : null;
+       return PI ? null : uI.hidden ? (0, ZI.jsx)(gI.d, {
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2467` → after: `L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2467) · [Before (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2467)

```diff
-           ...(0, GU.d)((() => {
+           ...(0, HI.c)((() => {
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2475` → after: `L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2475) · [Before (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2475)

```diff
-             children: null !== gu && void 0 !== gu ? gu : MU("clientGameLobby:notVoted")
+             children: null !== TR && void 0 !== TR ? TR : BI("clientGameLobby:notVoted")
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2478` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2478) · [Before (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2478)

```diff
-             children: [MU("clientGameLobby:voteInShop"), (0, SU.jsx)(xU.d, {
+             children: [BI("clientGameLobby:voteInShop"), (0, ZI.jsx)(JI.e, {
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2482` → after: `L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2482) · [Before (L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2482)

```diff
-           }), (0, SU.jsx)(NU.c, {
+           }), (0, ZI.jsx)(MI.b, {
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2510` → after: `L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2510) · [Before (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2510)

```diff
-               ...(0, GU.d)((() => {
+               ...(0, HI.c)((() => {
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2513` → after: `L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2513) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2513)

```diff
-               children: [MU("clientGameLobby:hide"), (0, SU.jsx)(NU.c, {
+               children: [BI("clientGameLobby:hide"), (0, ZI.jsx)(MI.b, {
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2527` → after: `L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2527) · [Before (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2527)

```diff
-               chance: (0, pU.d)(qU, uU),
+               chance: (0, eI.e)(EI, RI),
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2535` → after: `L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2535) · [Before (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2535)

```diff
-             }, UU[0]))), fU && (0, SU.jsx)(dU.d, {
+             }, II[0]))), YI && (0, ZI.jsx)(OI.c, {
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2544` → after: `L2544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2544) · [Before (L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2544)

```diff
-                 (0, oU.d)()
+                 (0, AI.c)()
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2564` → after: `L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2564) · [Before (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2564)

```diff
-       } = (0, sU.C)(), [KU, xU, LU, , eU, , , bU, qU] = uU, [CU, vU] = (0, tU.useState)(!1);
+       } = (0, SI.H)(), [zI, JI, qI, , XI, , , wI, EI] = RI, [kI, bI] = (0, WI.useState)(!1);
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2571` → after: `L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2571) · [Before (L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2571)

```diff
-         ...(0, GU.d)((() => {
+         ...(0, HI.c)((() => {
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2576` → after: `L2576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2576) · [Before (L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2576)

```diff
-           children: [null !== qU && (0, SU.jsx)(WU.b, {
+           children: [null !== EI && (0, ZI.jsx)(cI.e, {
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2582` → after: `L2582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2582) · [Before (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2582)

```diff
-             src: `/textures/games/${dU}/${LU}`,
+             src: `/textures/games/${OI}/${qI}`,
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2597` → after: `L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2597) · [Before (L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2597)

```diff
-             children: (0, SU.jsx)(NU.c, {
+             children: (0, ZI.jsx)(MI.b, {
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2608` → after: `L2608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2608) · [Before (L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2608)

```diff
-             children: [bU.length, (0, SU.jsx)(NU.c, {
+             children: [wI.length, (0, ZI.jsx)(MI.b, {
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2616` → after: `L2616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2616) · [Before (L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2616)

```diff
-               width: `${FU}%`
+               width: `${sI}%`
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2637` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2637) · [Before (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2637)

```diff
-       const FU = (0, iU.h)("players");
+       const sI = (0, xI.g)("players");
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2650` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2650) · [Before (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2650)

```diff
-   42665: (UU, uU, FU) => {
+   42502: (II, RI, sI) => {
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2653-L2654` → after: `L2653-L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2653-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2653-L2654) · [Before (L2653-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2653-L2654)

```diff
-       d: () => xU,
-       g: () => KU
+       e: () => JI,
+       i: () => zI
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2656` → after: `L2656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2656) · [Before (L2656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2656)

```diff
-     var tU = FU(1331),
+     var WI = sI(1368),
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2658-L2664` → after: `L2658-L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2658-L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2658-L2664) · [Before (L2658-L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2658-L2664)

```diff
-       gU = FU(1712),
-       pU = FU(1796),
-       nU = FU(6043),
-       NU = FU(6522),
-       dU = FU(3919),
-       AU = FU(42668),
-       oU = FU(1548);
+       TI = sI(1747),
+       eI = sI(1829),
+       gI = sI(6030),
+       MI = sI(6555),
+       OI = sI(3878),
+       lI = sI(42509),
+       AI = sI(1575);
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2677` → after: `L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2677) · [Before (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2677)

```diff
-         close: dU.o,
+         close: OI.p,
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2690` → after: `L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2690) · [Before (L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2690)

```diff
-               children: [(0, oU.jsx)(gU.c, {
+               children: [(0, AI.jsx)(TI.b, {
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2696` → after: `L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2696) · [Before (L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2696)

```diff
-             }), (0, oU.jsx)(pU.n, {
+             }), (0, AI.jsx)(eI.o, {
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2698` → after: `L2698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2698) · [Before (L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2698)

```diff
-               onClick: dU.o
+               onClick: OI.p
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2723` → after: `L2723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2723) · [Before (L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2723)

```diff
-         children: (0, oU.jsx)(NU.e, {
+         children: (0, AI.jsx)(MI.b, {
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2755` → after: `L2755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2755) · [Before (L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2755)

```diff
-             children: [nU, (0, oU.jsx)(AU.d, {
+             children: [gI, (0, AI.jsx)(lI.e, {
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2771` → after: `L2771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2771) · [Before (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2771)

```diff
-   42734: (UU, uU, FU) => {
+   42565: (II, RI, sI) => {
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2773` → after: `L2773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2773) · [Before (L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2773)

```diff
-       b: () => dU
+       e: () => OI
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2775` → after: `L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2775) · [Before (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2775)

```diff
-     var tU = FU(1331),
+     var WI = sI(1368),
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2777-L2778` → after: `L2777-L2778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2777-L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2777-L2778) · [Before (L2777-L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2777-L2778)

```diff
-       gU = FU(1712),
-       pU = FU(1548);
+       TI = sI(1747),
+       eI = sI(1575);
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2809` → after: `L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2809) · [Before (L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2809)

```diff
-           children: [tU && (0, pU.jsx)(gU.c, {
+           children: [WI && (0, eI.jsx)(TI.b, {
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2816` → after: `L2816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2816) · [Before (L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2816)

```diff
-   42730: (UU, uU, FU) => {
+   42558: (II, RI, sI) => {
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2820-L2823` → after: `L2820-L2823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2820-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2820-L2823) · [Before (L2820-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2820-L2823)

```diff
-     var tU = FU(1712),
-       aU = FU(42734),
-       gU = FU(42668),
-       pU = FU(1548);
+     var WI = sI(1747),
+       QI = sI(42565),
+       TI = sI(42509),
+       eI = sI(1575);
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2837` → after: `L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2837) · [Before (L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2837)

```diff
-           children: (0, pU.jsx)(gU.d, {
+           children: (0, eI.jsx)(TI.e, {
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2842` → after: `L2842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2842) · [Before (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2842)

```diff
-           children: (0, pU.jsx)(tU.c, {
+           children: (0, eI.jsx)(WI.b, {
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2857` → after: `L2857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2857) · [Before (L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2857)

```diff
-         }), (0, pU.jsx)(aU.b, {
+         }), (0, eI.jsx)(QI.e, {
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2865` → after: `L2865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2865) · [Before (L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2865)

```diff
-   42668: (UU, uU, FU) => {
+   42509: (II, RI, sI) => {
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2867-L2869` → after: `L2867-L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2867-L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2867-L2868) · [Before (L2867-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2867-L2869)

```diff
-       d: () => oU,
-       g: () => LU,
-       j: () => xU,
+       e: () => AI,
+       i: () => qI,
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2872` → after: `L2871-L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2871-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2871-L2872) · [Before (L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2872)

```diff
-       t: () => AU
+       t: () => zI,
+       x: () => lI
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2874-L2875` → after: `L2874-L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2874-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2874-L2875) · [Before (L2874-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2874-L2875)

```diff
-     var tU = FU(55),
-       aU = FU(1331),
+     var WI = sI(73),
+       QI = sI(1368),
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2877-L2880` → after: `L2877-L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2877-L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2877-L2880) · [Before (L2877-L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2877-L2880)

```diff
-       pU = FU(2453),
-       nU = FU(3763),
-       NU = FU(1512),
-       dU = FU(1548);
+       eI = sI(2488),
+       gI = sI(3742),
+       MI = sI(1535),
+       OI = sI(1575);
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2883-L2884` → after: `L2883-L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2883-L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2883-L2884) · [Before (L2883-L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2883-L2884)

```diff
-       const UU = (0, pU.h)("hiddenPlayerNames");
-       return (0, tU.useCallback)((uU => "" === uU ? "" : (0, NU.g)(uU, UU)), [UU])
+       const II = (0, eI.g)("hiddenPlayerNames");
+       return (0, WI.useCallback)((RI => "" === RI ? "" : (0, MI.e)(RI, II)), [II])
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2892` → after: `L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2892) · [Before (L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2892)

```diff
-       const tU = null === (uU = (0, pU.h)("players").byId[FU]) || void 0 === uU ? void 0 : uU.cosmetics;
+       const WI = null === (RI = (0, eI.g)("players").byId[sI]) || void 0 === RI ? void 0 : RI.cosmetics;
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2894` → after: `L2894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2894) · [Before (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2894)

```diff
-         cosmetics: null !== tU && void 0 !== tU ? tU : {}
+         cosmetics: null !== WI && void 0 !== WI ? WI : {}
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2899` → after: `L2899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2899) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2899)

```diff
-       return (0, pU.g)("players", (UU => UU.localId))
+       return (0, eI.e)("players", (II => II.localId))
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2903` → after: `L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2903) · [Before (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2903)

```diff
-       return (0, pU.g)("connectedGame", (UU => UU.replay))
+       return (0, eI.e)("connectedGame", (II => II.replay))
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2937` → after: `L2937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2937) · [Before (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2937)

```diff
-   42723: (UU, uU, FU) => {
+   42551: (II, RI, sI) => {
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2941-L2942` → after: `L2941-L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2941-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2941-L2942) · [Before (L2941-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2941-L2942)

```diff
-     var tU = FU(55),
-       aU = FU(3919);
+     var WI = sI(73),
+       QI = sI(3878);
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2947` → after: `L2947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2947) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2947)

```diff
-         const uU = (0, aU.H)(aU.E);
+         const RI = (0, QI.G)(QI.B);
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2949` → after: `L2949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2949) · [Before (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2949)

```diff
-           uU(), (0, aU.l)()
+           RI(), (0, QI.n)()
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2954` → after: `L2954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2954) · [Before (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2954)

```diff
-   42720: (UU, uU, FU) => {
+   42548: (II, RI, sI) => {
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2956-L2957` → after: `L2956-L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2956-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2956-L2957) · [Before (L2956-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2956-L2957)

```diff
-       c: () => gU,
-       d: () => pU
+       e: () => TI,
+       g: () => eI
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2959` → after: `L2959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2959) · [Before (L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2959)

```diff
-     var tU = FU(55);
+     var WI = sI(73);
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2978` → after: `L2978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2978) · [Before (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2978)

```diff
-   42705: (UU, uU, FU) => {
+   42539: (II, RI, sI) => {
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2980` → after: `L2980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2980) · [Before (L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2980)

```diff
-       c: () => NU
+       d: () => MI
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2982-L2984` → after: `L2982-L2984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2982-L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2982-L2984) · [Before (L2982-L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2982-L2984)

```diff
-     var tU = FU(55),
-       aU = FU(36932),
-       gU = FU(2155);
+     var WI = sI(73),
+       QI = sI(36787),
+       TI = sI(2200);
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2993` → after: `L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2993) · [Before (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2993)

```diff
-             FU = UU, null === UU ? document.body.style.removeProperty(pU) : document.body.style.setProperty(pU, `${UU}px`)
+             sI = II, null === II ? document.body.style.removeProperty(eI) : document.body.style.setProperty(eI, `${II}px`)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3000-L3001` → after: `L3000-L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3000-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3000-L3001) · [Before (L3000-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3000-L3001)

```diff
-               dU = pU.getBoundingClientRect().top - (null !== (uU = FU) && void 0 !== uU ? uU : NU);
-             tU(Math.max(Math.ceil(NU), Math.ceil(UU.getBoundingClientRect().bottom + aU.b - dU)))
+               OI = eI.getBoundingClientRect().top - (null !== (RI = sI) && void 0 !== RI ? RI : MI);
+             WI(Math.max(Math.ceil(MI), Math.ceil(II.getBoundingClientRect().bottom + QI.d - OI)))
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3005` → after: `L3005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3005) · [Before (L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3005)

```diff
-         const AU = document.querySelector(`.InGameUi .${aU.f}`);
+         const lI = document.querySelector(`.InGameUi .${QI.i}`);
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3012` → after: `L3012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3012) · [Before (L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3012)

```diff
-   42715: (UU, uU, FU) => {
+   42546: (II, RI, sI) => {
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3014` → after: `L3014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3014) · [Before (L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3014)

```diff
-       d: () => aU
+       e: () => QI
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3016` → after: `L3016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3016) · [Before (L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3016)

```diff
-     var tU = FU(55);
+     var WI = sI(73);
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3030` → after: `L3030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3030) · [Before (L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3030)

```diff
-   42657: (UU, uU, FU) => {
+   42495: (II, RI, sI) => {
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3032-L3033` → after: `L3032-L3033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3032-L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3032-L3033) · [Before (L3032-L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3032-L3033)

```diff
-       c: () => tU,
-       d: () => aU
+       d: () => WI,
+       e: () => QI
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-536fb9ddb5a84396943060d99eb7d00fea1e263d557b2f78a5a09e2a3f4267ec)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-536fb9ddb5a84396943060d99eb7d00fea1e263d557b2f78a5a09e2a3f4267ecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-536fb9ddb5a84396943060d99eb7d00fea1e263d557b2f78a5a09e2a3f4267ec) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L4)

```diff
-   43126: (UU, uU, FU) => {
+   42965: (II, RI, sI) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (98 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4)

```diff
-   6468: (UU, uU, FU) => {
+   6482: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6-L7)

```diff
-       c: () => eU,
-       d: () => bU
+       e: () => XI,
+       h: () => wI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9)

```diff
-     var tU = FU(1331),
+     var WI = sI(1368),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11-L17` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11-L17) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11-L17)

```diff
-       gU = FU(55),
-       pU = FU(1424),
-       nU = FU(6471),
-       NU = FU(2363),
-       dU = FU(3888),
-       AU = FU(6480),
-       oU = FU(1548);
+       TI = sI(73),
+       eI = sI(1468),
+       gI = sI(6491),
+       MI = sI(2405),
+       OI = sI(3850),
+       lI = sI(6493),
+       AI = sI(1575);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L35)

```diff
-           "--word-delay": `${uU.delayMs}ms`
+           "--word-delay": `${RI.delayMs}ms`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L38)

```diff
-           text: "icon" === uU.kind ? `[[${uU.icon}]]` : uU.text
+           text: "icon" === RI.kind ? `[[${RI.icon}]]` : RI.text
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L49)

```diff
-       } = (0, pU.C)(), tU = (0, gU.useMemo)((() => (0, AU.b)((0, AU.c)(uU).plan.pieces)), [uU, FU.code]);
+       } = (0, eI.H)(), WI = (0, TI.useMemo)((() => (0, lI.b)((0, lI.f)(RI).plan.pieces)), [RI, sI.code]);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L69)

```diff
-       const UU = (0, dU.i)("dialogue");
+       const II = (0, OI.f)("dialogue");
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L82)

```diff
-   6471: (UU, uU, FU) => {
+   6491: (II, RI, sI) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L86-L89)

```diff
-     var tU = FU(55),
-       aU = FU(371),
-       gU = FU(2539),
-       pU = FU(1548);
+     var WI = sI(73),
+       QI = sI(406),
+       TI = sI(2579),
+       eI = sI(1575);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L97-L98) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L97-L98)

```diff
-       return (0, aU.qc)(uU).forEach(((UU, uU) => {
-         if ("string" === typeof UU || !(0, gU.f)(UU.icon)) return void(nU += "string" === typeof UU ? UU : UU.icon);
+       return (0, QI.yc)(RI).forEach(((II, RI) => {
+         if ("string" === typeof II || !(0, TI.h)(II.icon)) return void(gI += "string" === typeof II ? II : II.icon);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L107)

```diff
-               children: (0, pU.jsx)(gU.e, {
+               children: (0, eI.jsx)(TI.d, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L119)

```diff
-   36733: (UU, uU, FU) => {
+   36594: (II, RI, sI) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L121)

```diff
-       e: () => gU
+       b: () => TI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L123-L124` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L123-L124) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L123-L124)

```diff
-     var tU = FU(6046),
-       aU = FU(6053);
+     var WI = sI(6034),
+       QI = sI(6036);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L135)

```diff
-       return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
+       return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L138)

```diff
-   6480: (UU, uU, FU) => {
+   6493: (II, RI, sI) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L141)

```diff
-       c: () => ZU
+       f: () => LI
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L143-L144` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L143-L144) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L143-L144)

```diff
-     var tU = FU(6484),
-       aU = FU(371);
+     var WI = sI(6500),
+       QI = sI(406);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L155-L157` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L155-L157) · [Before (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L155-L157)

```diff
-       LU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${xU}$`),
-       eU = new RegExp(`[?\uff1f]${xU}$`),
-       bU = new RegExp(`[!\uff01]${xU}$`),
+       qI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${JI}$`),
+       XI = new RegExp(`[?\uff1f]${JI}$`),
+       wI = new RegExp(`[!\uff01]${JI}$`),
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L160-L161` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L160-L161) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L160-L161)

```diff
-       vU = new RegExp(`[${CU}]`),
-       iU = new RegExp(`[${CU}]|[^${CU}]+`, "g"),
+       bI = new RegExp(`[${kI}]`),
+       xI = new RegExp(`[${kI}]|[^${kI}]+`, "g"),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L176)

```diff
-       const aU = null !== (uU = FU.match(sU)) && void 0 !== uU ? uU : [];
+       const QI = null !== (RI = sI.match(SI)) && void 0 !== RI ? RI : [];
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L179)

```diff
-         const UU = null !== (gU = null === (pU = FU.match(/\p{L}/gu)) || void 0 === pU ? void 0 : pU.length) && void 0 !== gU ? gU : 0;
+         const II = null !== (TI = null === (eI = sI.match(/\p{L}/gu)) || void 0 === eI ? void 0 : eI.length) && void 0 !== TI ? TI : 0;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L198-L199` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L198-L199) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L198-L199)

```diff
-       const KU = uU && (0, tU.k)(uU),
-         xU = null !== (FU = null === KU || void 0 === KU ? void 0 : KU.syllableMs) && void 0 !== FU ? FU : tU.c,
+       const zI = RI && (0, WI.o)(RI),
+         JI = null !== (sI = null === zI || void 0 === zI ? void 0 : zI.syllableMs) && void 0 !== sI ? sI : WI.e,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L202) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L202)

```diff
-           for (const tU of (0, aU.qc)(UU))
+           for (const WI of (0, QI.yc)(II))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L222)

```diff
-                 for (const aU of null !== (FU = UU.match(iU)) && void 0 !== FU ? FU : []) {
+                 for (const QI of null !== (sI = II.match(xI)) && void 0 !== sI ? sI : []) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L249` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L249) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L249)

```diff
-         const UU = null !== (JU = null === (SU = tU.at(-1)) || void 0 === SU ? void 0 : SU.text) && void 0 !== JU ? JU : "",
+         const II = null !== (nI = null === (ZI = WI.at(-1)) || void 0 === ZI ? void 0 : ZI.text) && void 0 !== nI ? nI : "",
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L263)

```diff
-             pU += GU(`${hU(bU.text)}|${aU}`) * gU.variationSemitones;
+             eI += HI(`${vI(wI.text)}|${QI}`) * TI.variationSemitones;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L275)

```diff
-           zU += tU * xU + (LU.test(bU.text) ? pU : qU.test(bU.text) ? gU : 0)
+           jI += WI * JI + (qI.test(wI.text) ? eI : EI.test(wI.text) ? TI : 0)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L279)

```diff
-         pieces: CU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
+         pieces: kI.map((II => "space" === II.kind ? II : "icon" === II.kind ? {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L291-L293` → after: `L291-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L291-L293) · [Before (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L291-L293)

```diff
-     var cU = FU(1424),
-       zU = FU(1498),
-       JU = FU(2406);
+     var dI = sI(1468),
+       jI = sI(1525),
+       nI = sI(2456);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L297-L298` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L297-L298) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L297-L298)

```diff
-       const uU = zU.h.get().getCurrentLanguageCode();
-       return (0, cU.t)(uU, UU.translationKey, (0, cU.r)(UU.params, JU.b.shown))
+       const RI = jI.e.get().getCurrentLanguageCode();
+       return (0, dI.v)(RI, II.translationKey, (0, dI.t)(II.params, nI.e.shown))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L302-L303` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L302-L303) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L302-L303)

```diff
-       const uU = void 0 === UU.voice ? null : (0, tU.m)(UU.voice),
-         FU = uU && (0, tU.k)(uU);
+       const RI = void 0 === II.voice ? null : (0, WI.q)(II.voice),
+         sI = RI && (0, WI.o)(RI);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L320)

```diff
-   41854: (UU, uU, FU) => {
+   41712: (II, RI, sI) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L356)

```diff
-       e: () => tU
+       d: () => WI
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L359) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L359)

```diff
-   10877: (UU, uU, FU) => {
+   10886: (II, RI, sI) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L361-L362` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L361-L362) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L361-L362)

```diff
-       d: () => nU,
-       g: () => NU
+       c: () => gI,
+       d: () => MI
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L364-L366` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L364-L366) · [Before (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L364-L366)

```diff
-     var tU = FU(22),
-       aU = FU(1646),
-       gU = FU(101);
+     var WI = sI(30),
+       QI = sI(1686),
+       TI = sI(117);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L426)

```diff
-           aU = null !== uU && void 0 !== uU ? uU : tU.pattern;
+           QI = null !== RI && void 0 !== RI ? RI : WI.pattern;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L429) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L429)

```diff
-         gU - this.lastAnyAt < 40 && tU.priority < this.playingPriority || gU - (null !== (FU = this.lastAt.get(UU)) && void 0 !== FU ? FU : -1 / 0) < tU.minGapMs || gU < this.playingUntil && tU.priority < this.playingPriority || (this.lastAt.set(UU, gU), this.lastAnyAt = gU, this … [truncated]
+         TI - this.lastAnyAt < 40 && WI.priority < this.playingPriority || TI - (null !== (sI = this.lastAt.get(II)) && void 0 !== sI ? sI : -1 / 0) < WI.minGapMs || TI < this.playingUntil && WI.priority < this.playingPriority || (this.lastAt.set(II, TI), this.lastAnyAt = TI, this … [truncated]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L436)

```diff
-       enabled: () => nU() && tU.d.get("isTouchScreen") && tU.d.get("clientEscMenuOptions").vibration && !(0, aU.g)()
+       enabled: () => gI() && WI.b.get("isTouchScreen") && WI.b.get("clientEscMenuOptions").vibration && !(0, QI.e)()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L439)

```diff
-   41784: (UU, uU, FU) => {
+   41656: (II, RI, sI) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L441)

```diff
-       d: () => xU
+       c: () => JI
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L443-L444` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L443-L444) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L443-L444)

```diff
-     var tU = FU(221),
-       aU = FU(40967);
+     var WI = sI(237),
+       QI = sI(40815);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L458-L459` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L458-L459) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L458-L459)

```diff
-         YA: .5,
-         CaU: !1
+         yl: .5,
+         EQI: !1
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L472-L473` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L472-L473) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L472-L473)

```diff
-         YA: .5,
-         CaU: !1
+         yl: .5,
+         EQI: !1
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L477-L478` → after: `L477-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L477-L478) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L477-L478)

```diff
-           width: tU.e.hb,
-           height: tU.e.Eb
+           width: WI.i.ew,
+           height: WI.i.gw
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L481-L482` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L481-L482) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L481-L482)

```diff
-           width: tU.e.hb + .4,
-           height: tU.e.Eb + .6
+           width: WI.i.ew + .4,
+           height: WI.i.gw + .6
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L484-L487` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L484-L487) · [Before (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L484-L487)

```diff
-         eyeHeight: tU.e.Eb * tU.e.playerEyeToHeightRatio,
-         rideHeight: tU.e.Eb - .3,
-         YA: .5,
-         CaU: !1
+         eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
+         rideHeight: WI.i.gw - .3,
+         yl: .5,
+         EQI: !1
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L500-L501` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L500-L501) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L500-L501)

```diff
-         YA: .5,
-         CaU: !1
+         yl: .5,
+         EQI: !1
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L514-L515` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L514-L515) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L514-L515)

```diff
-         YA: .5,
-         CaU: !1
+         yl: .5,
+         EQI: !1
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L528-L529` → after: `L528-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L528-L529) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L528-L529)

```diff
-         YA: .5,
-         CaU: !1
+         yl: .5,
+         EQI: !1
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L542-L543` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L542-L543) · [Before (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L542-L543)

```diff
-         YA: .5,
-         CaU: !1
+         yl: .5,
+         EQI: !1
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L549-L550` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L549-L550) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L549-L550)

```diff
-             width: tU.e.hb,
-             height: tU.e.Eb
+             width: WI.i.ew,
+             height: WI.i.gw
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L553-L554` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L553-L554) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L553-L554)

```diff
-             width: tU.e.hb + .4,
-             height: tU.e.Eb + .6
+             width: WI.i.ew + .4,
+             height: WI.i.gw + .6
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L556-L559` → after: `L556-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L556-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L556-L559) · [Before (L556-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L556-L559)

```diff
-           eyeHeight: tU.e.Eb * tU.e.playerEyeToHeightRatio,
-           rideHeight: tU.e.Eb - .1,
-           YA: aU.g.YA,
-           CaU: !0
+           eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
+           rideHeight: WI.i.gw - .1,
+           yl: QI.d.yl,
+           EQI: !0
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L575-L576` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L575-L576) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L575-L576)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L589-L590` → after: `L589-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L589-L590) · [Before (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L589-L590)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L603-L604` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L603-L604) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L603-L604)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L617-L618` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L617-L618) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L617-L618)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L632-L633` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L632-L633) · [Before (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L632-L633)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L646-L647` → after: `L646-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L646-L647) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L646-L647)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L663-L664` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L663-L664) · [Before (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L663-L664)

```diff
-             width: tU.e.hb,
-             height: tU.e.Eb
+             width: WI.i.ew,
+             height: WI.i.gw
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L667` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L667) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L667)

```diff
-             width: tU.e.hb + .4,
+             width: WI.i.ew + .4,
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L672-L673` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L672-L673) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L672-L673)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L688-L689` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L688-L689) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L688-L689)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L703-L704` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L703-L704) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L703-L704)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L718-L719` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L718-L719) · [Before (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L718-L719)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L739-L740` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L739-L740) · [Before (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L739-L740)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L754-L755` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L754-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L754-L755) · [Before (L754-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L754-L755)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L768-L769` → after: `L768-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L768-L769) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L768-L769)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L773-L774` → after: `L773-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L773-L774) · [Before (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L773-L774)

```diff
-             width: tU.e.hb,
-             height: tU.e.Eb
+             width: WI.i.ew,
+             height: WI.i.gw
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L777-L778` → after: `L777-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L777-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L777-L778) · [Before (L777-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L777-L778)

```diff
-             width: tU.e.hb + .4,
-             height: tU.e.Eb + .6
+             width: WI.i.ew + .4,
+             height: WI.i.gw + .6
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L780-L783` → after: `L780-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L780-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L780-L783) · [Before (L780-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L780-L783)

```diff
-           eyeHeight: tU.e.Eb * tU.e.playerEyeToHeightRatio,
-           rideHeight: tU.e.Eb - .1,
-           YA: .5,
-           CaU: !1
+           eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
+           rideHeight: WI.i.gw - .1,
+           yl: .5,
+           EQI: !1
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L796-L797` → after: `L796-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L796-L797) · [Before (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L796-L797)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L801-L802` → after: `L801-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L801-L802) · [Before (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L801-L802)

```diff
-             width: tU.e.hb,
-             height: tU.e.Eb
+             width: WI.i.ew,
+             height: WI.i.gw
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L805-L806` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L805-L806) · [Before (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L805-L806)

```diff
-             width: tU.e.hb + .4,
-             height: tU.e.Eb + .6
+             width: WI.i.ew + .4,
+             height: WI.i.gw + .6
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L808-L811` → after: `L808-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L808-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L808-L811) · [Before (L808-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L808-L811)

```diff
-           eyeHeight: tU.e.Eb * tU.e.playerEyeToHeightRatio,
-           rideHeight: tU.e.Eb - .1,
-           YA: .5,
-           CaU: !1
+           eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
+           rideHeight: WI.i.gw - .1,
+           yl: .5,
+           EQI: !1
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L824-L825` → after: `L824-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L824-L825) · [Before (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L824-L825)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L838-L839` → after: `L838-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L838-L839) · [Before (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L838-L839)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L852-L853` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L852-L853) · [Before (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L852-L853)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L866-L867` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L866-L867) · [Before (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L866-L867)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L880-L881` → after: `L880-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L880-L881) · [Before (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L880-L881)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L894-L895` → after: `L894-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L894-L895) · [Before (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L894-L895)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L908-L909` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L908-L909) · [Before (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L908-L909)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L922-L923` → after: `L922-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L922-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L922-L923) · [Before (L922-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L922-L923)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L945-L946` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L945-L946) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L945-L946)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L959-L960` → after: `L959-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L959-L960) · [Before (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L959-L960)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L973-L974` → after: `L973-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L973-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L973-L974) · [Before (L973-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L973-L974)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L987-L988` → after: `L987-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L987-L988) · [Before (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L987-L988)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1001-L1002` → after: `L1001-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1001-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1001-L1002) · [Before (L1001-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1001-L1002)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1016-L1017` → after: `L1016-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1016-L1017) · [Before (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1016-L1017)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1039-L1040` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1039-L1040) · [Before (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1039-L1040)

```diff
-           YA: .5,
-           CaU: !1
+           yl: .5,
+           EQI: !1
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1048` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1048) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1048)

```diff
-   40361: (UU, uU, FU) => {
+   40211: (II, RI, sI) => {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1212` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1212) · [Before (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1212)

```diff
-   6484: (UU, uU, FU) => {
+   6500: (II, RI, sI) => {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1214` → after: `L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1214) · [Before (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1214)

```diff
-       c: () => aU,
+       e: () => QI,
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1218` → after: `L1217-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1217-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1217-L1218) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1218)

```diff
-       m: () => pU
+       o: () => MI,
+       q: () => eI
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1362` → after: `L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1362) · [Before (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1362)

```diff
-       return "string" !== typeof UU ? UU : Object.hasOwn(gU, UU) ? gU[UU] : null
+       return "string" !== typeof II ? II : Object.hasOwn(TI, II) ? TI[II] : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L4-L5` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L4-L6) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L4-L5)

```diff
-   39947: (UU, uU, FU) => {
-     FU.d(uU, {
+   39761: (II, RI, sI) => {
+     sI.d(RI, {
+       b: () => XI,
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L7-L18` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L8-L18) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L7-L18)

```diff
-       g: () => bU,
-       j: () => WU,
-       m: () => oU
-     });
-     var tU = FU(36733),
-       aU = FU(3919),
-       gU = FU(3925),
-       pU = FU(10709),
-       nU = FU(1789),
-       NU = FU(55),
-       dU = FU(76),
-       AU = FU(1548);
+       h: () => cI,
+       j: () => AI
+     });
+     var WI = sI(36594),
+       QI = sI(3878),
+       TI = sI(3880),
+       eI = sI(10712),
+       gI = sI(1825),
+       MI = sI(73),
+       OI = sI(95),
+       lI = sI(1575);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L22-L23` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L22-L23) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L22-L23)

```diff
-       return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
-         children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
+       return (0, gI.i)(QI.f, (0, QI.z)()), (0, lI.jsx)(lI.Fragment, {
+         children: null === (II = (0, QI.z)()) || void 0 === II ? void 0 : II.content
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L32-L33` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L32-L33) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L32-L33)

```diff
-       (0, nU.h)(aU.h, (0, aU.B)());
-       const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
+       (0, gI.i)(QI.f, (0, QI.z)());
+       const OI = null === (RI = (0, QI.z)()) || void 0 === RI ? void 0 : RI.menu;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L36-L37)

```diff
-         FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
-       }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
+         sI || (null === OI || void 0 === OI || null === (II = OI.onClose) || void 0 === II || II.call(OI), (0, TI.p)())
+       }), [sI, OI]), (0, MI.useEffect)((() => sI ? (0, eI.f)(TI.y, TI.h) : void 0), [sI]), (0, lI.jsx)(WI.b, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L63)

```diff
-         id: `clientGameHud-${uU}`,
+         id: `clientGameHud-${RI}`,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L77)

```diff
-         return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
+         return null !== (II = zI.get(sI)) && void 0 !== II ? II : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L82)

```diff
-           aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
+           QI(null !== (II = zI.get(sI)) && void 0 !== II ? II : null)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L90-L95` → after: `L90-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L90-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L90-L95) · [Before (L90-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L90-L95)

```diff
-   36733: (UU, uU, FU) => {
-     FU.d(uU, {
-       e: () => gU
-     });
-     var tU = FU(6046),
-       aU = FU(6053);
+   36594: (II, RI, sI) => {
+     sI.d(RI, {
+       b: () => TI
+     });
+     var WI = sI(6034),
+       QI = sI(6036);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L106-L112` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L106-L111) · [Before (L106-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L106-L112)

```diff
-       return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
-     }
-   },
-   36932: (UU, uU, FU) => {
-     FU.d(uU, {
-       b: () => nU,
-       e: () => NU,
+       return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
+     }
+   },
+   36787: (II, RI, sI) => {
+     sI.d(RI, {
+       d: () => gI,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L117-L120` → after: `L117-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L117-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L117-L120) · [Before (L117-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L117-L120)

```diff
-     var tU = FU(55),
-       aU = FU(5075),
-       gU = FU(4003),
-       pU = FU(25);
+     var WI = sI(73),
+       QI = sI(5031),
+       TI = sI(3969),
+       eI = sI(35);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L129-L130` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L129-L130) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L129-L130)

```diff
-         const uU = document.querySelector(`.${NU}`),
-           FU = document.querySelector(`.${dU}`),
+         const RI = document.querySelector(`.${MI}`),
+           sI = document.querySelector(`.${OI}`),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L146)

```diff
-     const oU = `.InGameUi .${NU}`,
+     const AI = `.InGameUi .${MI}`,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L177-L178` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L177-L178) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L177-L178)

```diff
-             eU = Math.max(null !== (gU = null === LU || void 0 === LU ? void 0 : LU.getBoundingClientRect().bottom) && void 0 !== gU ? gU : 0, ...xU.map((UU => UU.getBoundingClientRect().bottom))),
-             bU = null !== (pU = null === uU || void 0 === uU || null === (dU = uU.offsetParent) || void 0 === dU ? void 0 : dU.getBoundingClientRect().top) && void 0 !== pU ? pU : 0;
+             XI = Math.max(null !== (TI = null === qI || void 0 === qI ? void 0 : qI.getBoundingClientRect().bottom) && void 0 !== TI ? TI : 0, ...JI.map((II => II.getBoundingClientRect().bottom))),
+             wI = null !== (eI = null === RI || void 0 === RI || null === (OI = RI.offsetParent) || void 0 === OI ? void 0 : OI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L183)

```diff
-         const xU = (0, pU.j)(gU.e, dU);
+         const JI = (0, eI.o)(TI.c, OI);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L190-L192` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L190-L192) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L190-L192)

```diff
-   39982: (UU, uU, FU) => {
-     FU.d(uU, {
-       d: () => pU,
+   39796: (II, RI, sI) => {
+     sI.d(RI, {
+       e: () => eI,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L194-L196` → after: `L194-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L194-L196) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L194-L196)

```diff
-       j: () => gU
-     });
-     var tU = FU(55);
+       k: () => TI
+     });
+     var WI = sI(73);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L207)

```diff
-       return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
+       return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L216)

```diff
-           FU((uU => (null === uU || void 0 === uU ? void 0 : uU.endsAt) === UU && uU.value === tU ? uU : {
+           sI((RI => (null === RI || void 0 === RI ? void 0 : RI.endsAt) === II && RI.value === WI ? RI : {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L235-L238` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L235-L238) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L235-L238)

```diff
-   10709: (UU, uU, FU) => {
-     FU.d(uU, {
-       d: () => gU,
-       h: () => aU
+   10712: (II, RI, sI) => {
+     sI.d(RI, {
+       b: () => TI,
+       f: () => QI
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L255)

```diff
-   41887: (UU, uU, FU) => {
+   41742: (II, RI, sI) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L261)

```diff
-       } = FU, pU = null !== (tU = UU.text) && void 0 !== tU ? tU : UU, nU = (pU.x / 100 - .5) * aU, NU = (pU.y / 100 - .5) * gU, dU = aU / 2 - uU.x;
+       } = sI, eI = null !== (WI = II.text) && void 0 !== WI ? WI : II, gI = (eI.x / 100 - .5) * QI, MI = (eI.y / 100 - .5) * TI, OI = QI / 2 - RI.x;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L266)

```diff
-       const AU = Math.min(0 === nU ? 1 / 0 : dU / Math.abs(nU), NU > 0 ? (gU / 2 - uU.bottom) / NU : NU < 0 ? (uU.top - gU / 2) / NU : 1 / 0);
+       const lI = Math.min(0 === gI ? 1 / 0 : OI / Math.abs(gI), MI > 0 ? (TI / 2 - RI.bottom) / MI : MI < 0 ? (RI.top - TI / 2) / MI : 1 / 0);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L276)

```diff
-       e: () => tU
+       c: () => WI
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L279-L282` → after: `L279-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L279-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L279-L282) · [Before (L279-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L279-L282)

```diff
-   41820: (UU, uU, FU) => {
-     FU.d(uU, {
-       e: () => pU,
-       i: () => gU
+   41687: (II, RI, sI) => {
+     sI.d(RI, {
+       c: () => eI,
+       d: () => TI
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L302)

```diff
-       tU.x === uU && tU.y === FU || (tU.x = uU, tU.y = FU, UU.style.translate = `${uU}vw ${FU}vh`)
+       WI.x === RI && WI.y === sI || (WI.x = RI, WI.y = sI, II.style.translate = `${RI}vw ${sI}vh`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4)

```diff
-   43137: (UU, uU, FU) => {
+   42975: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8)

```diff
-     var tU = FU(36794);
+     var WI = sI(36657);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L12-L14` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14)

```diff
-       if ("parenthetical-seconds" === uU) return ` (${UU}s)`;
-       const tU = `${Math.floor(UU/60)}:${(UU%60).toString().padStart(2,"0")}`;
-       return FU ? `${FU}${tU}` : tU
+       if ("parenthetical-seconds" === RI) return ` (${II}s)`;
+       const WI = `${Math.floor(II/60)}:${(II%60).toString().padStart(2,"0")}`;
+       return sI ? `${sI}${WI}` : WI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22)

```diff
-       nU.content = [...null !== (pU = aU.baseNametag.content) && void 0 !== pU ? pU : [], {
+       gI.content = [...null !== (eI = QI.baseNametag.content) && void 0 !== eI ? eI : [], {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27)

```diff
-         str: `: ${(0,tU.d)(gU)}`
+         str: `: ${(0,WI.b)(TI)}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42)

```diff
-         Bo: UU => {
+         nA: II => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57)

```diff
-             if ("content" === aU.location) oU.content = [...null !== (FU = aU.baseNametag.content) && void 0 !== FU ? FU : [], AU];
+             if ("content" === QI.location) AI.content = [...null !== (sI = QI.baseNametag.content) && void 0 !== sI ? sI : [], lI];
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108)

```diff
-   36794: (UU, uU, FU) => {
+   36657: (II, RI, sI) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L110-L111) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L110-L111)

```diff
-       d: () => aU,
-       g: () => pU
+       b: () => QI,
+       d: () => eI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302)

```diff
-           return FU >= 10 ? `${uU}${FU.toFixed(1).replace(/\.0$/,"")}` : `${uU}${FU.toFixed(2).replace(/\.?0+$/,"")}`
+           return sI >= 10 ? `${RI}${sI.toFixed(1).replace(/\.0$/,"")}` : `${RI}${sI.toFixed(2).replace(/\.?0+$/,"")}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306)

```diff
-       const aU = uU < 0n ? -uU : uU,
+       const QI = RI < 0n ? -RI : RI,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309)

```diff
-       if (pU.length <= FU) return `${gU}${pU}`;
+       if (eI.length <= sI) return `${TI}${eI}`;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311)

```diff
-       if (nU < 3) return `${gU}${pU}`;
+       if (gI < 3) return `${TI}${eI}`;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315)

```diff
-         return `${gU}${uU?`${UU}.${uU}`:UU}e${pU.length-1}`
+         return `${TI}${RI?`${II}.${RI}`:II}e${eI.length-1}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322)

```diff
-       return KU = WU >= 100 ? Math.floor(WU).toString() : WU >= 10 ? WU.toFixed(1).replace(/\.0$/, "") : WU.toFixed(2).replace(/\.?0+$/, ""), `${gU}${KU}${dU}`
+       return zI = cI >= 100 ? Math.floor(cI).toString() : cI >= 10 ? cI.toFixed(1).replace(/\.0$/, "") : cI.toFixed(2).replace(/\.?0+$/, ""), `${TI}${zI}${OI}`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350)

```diff
-           if (UU >= 1e3) return `${FU}${uU.toExponential(2).replace("e+","e")}`;
+           if (II >= 1e3) return `${sI}${RI.toExponential(2).replace("e+","e")}`;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L352-L353` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353)

```diff
-           return gU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${FU}${gU}${aU}`
-         } return `${FU}${uU}`
+           return TI = II >= 100 ? Math.floor(II).toString() : II >= 10 ? II.toFixed(1).replace(/\.0$/, "") : II.toFixed(2).replace(/\.?0+$/, ""), `${sI}${TI}${QI}`
+         } return `${sI}${RI}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (128 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L4)

```diff
-   41397: (UU, uU, FU) => {
+   41226: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L7-L8` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L7-L9) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L7-L8)

```diff
-       i: () => tU,
-       j: () => AU,
+       g: () => WI,
+       h: () => lI,
+       l: () => QI,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L12-L14` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L12-L14) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L12-L14)

```diff
-       r: () => NU,
-       s: () => dU,
-       v: () => gU
+       t: () => MI,
+       u: () => OI,
+       x: () => TI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L47)

```diff
-   42538: (UU, uU, FU) => {
+   42382: (II, RI, sI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L75)

```diff
-       b: () => aU
+       d: () => QI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L78)

```diff
-   42536: (UU, uU, FU) => {
+   42380: (II, RI, sI) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L80-L81` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L80-L81) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L80-L81)

```diff
-       d: () => aU,
-       g: () => tU
+       e: () => QI,
+       h: () => WI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L233)

```diff
-   42500: (UU, uU, FU) => {
+   42349: (II, RI, sI) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L235-L238` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L235-L238) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L235-L238)

```diff
-       e: () => gU,
-       f: () => dU,
-       j: () => NU,
-       k: () => pU
+       c: () => TI,
+       g: () => OI,
+       i: () => MI,
+       m: () => eI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L240)

```diff
-     var tU = FU(229);
+     var WI = sI(252);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L249` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L249) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L249)

```diff
-       return null !== (uU = (0, tU.b)(pU, UU)) && void 0 !== uU ? uU : null
+       return null !== (RI = (0, WI.c)(eI, II)) && void 0 !== RI ? RI : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L254)

```diff
-       return null !== (uU = (0, tU.b)(nU, UU)) && void 0 !== uU ? uU : null
+       return null !== (RI = (0, WI.c)(gI, II)) && void 0 !== RI ? RI : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L257)

```diff
-   42531: (UU, uU, FU) => {
+   42373: (II, RI, sI) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L259-L262` → after: `L259-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L259-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L259-L262) · [Before (L259-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L259-L262)

```diff
-       b: () => nU,
-       f: () => dU,
-       g: () => NU,
-       i: () => oU
+       e: () => gI,
+       h: () => OI,
+       j: () => MI,
+       l: () => AI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L264-L266` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L264-L266) · [Before (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L264-L266)

```diff
-     var tU = FU(229),
-       aU = FU(3516),
-       gU = FU(42536);
+     var WI = sI(252),
+       QI = sI(3506),
+       TI = sI(42380);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L276)

```diff
-         }, this.Re = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
+         }, this.qX = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L286)

```diff
-           Re: nU,
+           qX: gI,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L309)

```diff
-         return this.started ? pU.yaw += ((bU = eU - pU.yaw) - 2 * Math.PI * Math.round(bU / (2 * Math.PI))) * Math.min(8 * gU, 1) : pU.yaw = eU, this.started = !0, pU.seated = "perched" === AU && this.perchLocked, pU.clip = null === (uU = aU.clips) || void 0 === uU ? void 0 : uU[ … [truncated]
+         return this.started ? eI.yaw += ((wI = XI - eI.yaw) - 2 * Math.PI * Math.round(wI / (2 * Math.PI))) * Math.min(8 * TI, 1) : eI.yaw = XI, this.started = !0, eI.seated = "perched" === lI && this.perchLocked, eI.clip = null === (RI = QI.clips) || void 0 === RI ? void 0 : RI[ … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L324)

```diff
-       let FU = gU.g;
+       let sI = TI.h;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L328-L329` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L328-L329) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L328-L329)

```diff
-         const NU = (0, tU.b)(gU.d[nU], pU);
-         void 0 !== NU && NU > FU && !AU((0, tU.b)(aU.g[nU], pU), uU) && (FU = NU)
+         const MI = (0, WI.c)(TI.e[gI], eI);
+         void 0 !== MI && MI > sI && !lI((0, WI.c)(QI.f[gI], eI), RI) && (sI = MI)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L331)

```diff
-       return (FU - gU.g) / 64
+       return (sI - TI.h) / 64
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L336) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L336)

```diff
-       const tU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.attachments) && void 0 !== FU ? FU : [];
+       const WI = null !== (sI = null === II || void 0 === II ? void 0 : II.attachments) && void 0 !== sI ? sI : [];
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L348)

```diff
-   6480: (UU, uU, FU) => {
+   6493: (II, RI, sI) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L351` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L351) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L351)

```diff
-       c: () => ZU
+       f: () => LI
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L353-L354` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L353-L354) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L353-L354)

```diff
-     var tU = FU(6484),
-       aU = FU(371);
+     var WI = sI(6500),
+       QI = sI(406);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L365-L367` → after: `L365-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L365-L367) · [Before (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L365-L367)

```diff
-       LU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${xU}$`),
-       eU = new RegExp(`[?\uff1f]${xU}$`),
-       bU = new RegExp(`[!\uff01]${xU}$`),
+       qI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${JI}$`),
+       XI = new RegExp(`[?\uff1f]${JI}$`),
+       wI = new RegExp(`[!\uff01]${JI}$`),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L370-L371` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L370-L371) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L370-L371)

```diff
-       vU = new RegExp(`[${CU}]`),
-       iU = new RegExp(`[${CU}]|[^${CU}]+`, "g"),
+       bI = new RegExp(`[${kI}]`),
+       xI = new RegExp(`[${kI}]|[^${kI}]+`, "g"),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L386) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L386)

```diff
-       const aU = null !== (uU = FU.match(sU)) && void 0 !== uU ? uU : [];
+       const QI = null !== (RI = sI.match(SI)) && void 0 !== RI ? RI : [];
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L389)

```diff
-         const UU = null !== (gU = null === (pU = FU.match(/\p{L}/gu)) || void 0 === pU ? void 0 : pU.length) && void 0 !== gU ? gU : 0;
+         const II = null !== (TI = null === (eI = sI.match(/\p{L}/gu)) || void 0 === eI ? void 0 : eI.length) && void 0 !== TI ? TI : 0;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L408-L409` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L408-L409) · [Before (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L408-L409)

```diff
-       const KU = uU && (0, tU.k)(uU),
-         xU = null !== (FU = null === KU || void 0 === KU ? void 0 : KU.syllableMs) && void 0 !== FU ? FU : tU.c,
+       const zI = RI && (0, WI.o)(RI),
+         JI = null !== (sI = null === zI || void 0 === zI ? void 0 : zI.syllableMs) && void 0 !== sI ? sI : WI.e,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L412) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L412)

```diff
-           for (const tU of (0, aU.qc)(UU))
+           for (const WI of (0, QI.yc)(II))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L432` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L432) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L432)

```diff
-                 for (const aU of null !== (FU = UU.match(iU)) && void 0 !== FU ? FU : []) {
+                 for (const QI of null !== (sI = II.match(xI)) && void 0 !== sI ? sI : []) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L459) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L459)

```diff
-         const UU = null !== (JU = null === (SU = tU.at(-1)) || void 0 === SU ? void 0 : SU.text) && void 0 !== JU ? JU : "",
+         const II = null !== (nI = null === (ZI = WI.at(-1)) || void 0 === ZI ? void 0 : ZI.text) && void 0 !== nI ? nI : "",
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L473)

```diff
-             pU += GU(`${hU(bU.text)}|${aU}`) * gU.variationSemitones;
+             eI += HI(`${vI(wI.text)}|${QI}`) * TI.variationSemitones;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L485)

```diff
-           zU += tU * xU + (LU.test(bU.text) ? pU : qU.test(bU.text) ? gU : 0)
+           jI += WI * JI + (qI.test(wI.text) ? eI : EI.test(wI.text) ? TI : 0)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L489) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L489)

```diff
-         pieces: CU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
+         pieces: kI.map((II => "space" === II.kind ? II : "icon" === II.kind ? {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L501-L503` → after: `L501-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L501-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L501-L503) · [Before (L501-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L501-L503)

```diff
-     var cU = FU(1424),
-       zU = FU(1498),
-       JU = FU(2406);
+     var dI = sI(1468),
+       jI = sI(1525),
+       nI = sI(2456);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L507-L508` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L507-L508) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L507-L508)

```diff
-       const uU = zU.h.get().getCurrentLanguageCode();
-       return (0, cU.t)(uU, UU.translationKey, (0, cU.r)(UU.params, JU.b.shown))
+       const RI = jI.e.get().getCurrentLanguageCode();
+       return (0, dI.v)(RI, II.translationKey, (0, dI.t)(II.params, nI.e.shown))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L512-L513` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L512-L513) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L512-L513)

```diff
-       const uU = void 0 === UU.voice ? null : (0, tU.m)(UU.voice),
-         FU = uU && (0, tU.k)(uU);
+       const RI = void 0 === II.voice ? null : (0, WI.q)(II.voice),
+         sI = RI && (0, WI.o)(RI);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L530)

```diff
-   6489: (UU, uU, FU) => {
+   6506: (II, RI, sI) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L532-L533` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L532-L533) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L532-L533)

```diff
-       c: () => AU,
-       d: () => oU
+       d: () => lI,
+       h: () => AI
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L535-L536` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L535-L536) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L535-L536)

```diff
-     var tU = FU(6491),
-       aU = FU(22);
+     var WI = sI(6515),
+       QI = sI(30);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L593)

```diff
-       if (!gU || !pU || !aU.d.get("soundOnFromAd")) return () => {};
+       if (!TI || !eI || !QI.b.get("soundOnFromAd")) return () => {};
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L595)

```diff
-       return null === (FU = nU._autoResume) || void 0 === FU || FU.call(nU), AU(gU, pU, UU, uU, aU.d.get("soundVolume"), (() => {
+       return null === (sI = gI._autoResume) || void 0 === sI || sI.call(gI), lI(TI, eI, II, RI, QI.b.get("soundVolume"), (() => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L601)

```diff
-   42519: (UU, uU, FU) => {
+   42366: (II, RI, sI) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L606)

```diff
-     var tU = FU(384);
+     var WI = sI(421);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L625)

```diff
-               color: tU.I.redUiText
+               color: WI.L.redUiText
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L631-L632` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L631-L632) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L631-L632)

```diff
-     var gU = FU(3436),
-       pU = FU(1487);
+     var TI = sI(3432),
+       eI = sI(1511);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L657) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L657)

```diff
-         blendMode: gU.g.Standard
+         blendMode: TI.i.Standard
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L683) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L683)

```diff
-         blendMode: gU.g.Standard
+         blendMode: TI.i.Standard
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L744)

```diff
-           if (UU !== pU.v) return;
+           if (II !== eI.u) return;
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L766-L767` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L766-L767) · [Before (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L766-L767)

```diff
-     var qU = FU(6489),
-       CU = FU(6480);
+     var EI = sI(6506),
+       kI = sI(6493);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L788-L789` → after: `L788-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L788-L789) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L788-L789)

```diff
-           } = (0, CU.c)(gU);
-           nU && (tU = (0, qU.d)(nU, pU.blips))
+           } = (0, kI.f)(TI);
+           gI && (WI = (0, EI.h)(gI, eI.blips))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L794)

```diff
-     var iU = FU(42528);
+     var xI = sI(42371);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L808)

```diff
-       const nU = ((null !== (tU = UU.getMetaInfo(FU).rot) && void 0 !== tU ? tU : 1) - 1) * Math.PI / 2,
+       const gI = ((null !== (WI = II.getMetaInfo(sI).rot) && void 0 !== WI ? WI : 1) - 1) * Math.PI / 2,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L848` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L848) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L848)

```diff
-           blendMode: gU.g.Standard,
+           blendMode: TI.i.Standard,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L865` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L865) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L865)

```diff
-           blendMode: gU.g.Add,
+           blendMode: TI.i.Add,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L878) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L878)

```diff
-         let aU = this.smokes.find((UU => UU.pos[0] === uU[0] && UU.pos[1] === uU[1] && UU.pos[2] === uU[2] && UU.iA === FU));
+         let QI = this.smokes.find((II => II.pos[0] === RI[0] && II.pos[1] === RI[1] && II.pos[2] === RI[2] && II.Hl === sI));
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L881` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L881) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L881)

```diff
-             iA: FU,
+             Hl: sI,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L887) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L887)

```diff
-           const uU = this.smokes.reduce(((UU, uU) => uU.endMs < UU.endMs ? uU : UU));
+           const RI = this.smokes.reduce(((II, RI) => RI.endMs < II.endMs ? RI : II));
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L899` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L899) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L899)

```diff
-           const [tU, aU, gU] = uU.pos, pU = FU < uU.endMs && UU.getBlockId(tU, aU, gU) === uU.iA;
+           const [WI, QI, TI] = RI.pos, eI = sI < RI.endMs && II.getBlockId(WI, QI, TI) === RI.Hl;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L930` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L930) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L930)

```diff
-         for (const FU of null !== (uU = this.puffers) && void 0 !== uU ? uU : []) {
+         for (const sI of null !== (RI = this.puffers) && void 0 !== RI ? RI : []) {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L943) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L943)

```diff
-           return new iU.g(uU, Math.ceil(4 * tU), cU)
+           return new xI.d(RI, Math.ceil(4 * WI), dI)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L960` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L960) · [Before (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L960)

```diff
-           FU === pU.z && uU.start(UU, tU)
+           sI === eI.y && RI.start(II, WI)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L970-L973` → after: `L970-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L970-L973) · [Before (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L970-L973)

```diff
-     var jU = FU(221),
-       QU = FU(42500),
-       rU = FU(42531),
-       IU = FU(42538);
+     var CI = sI(237),
+       FI = sI(42349),
+       iI = sI(42373),
+       mI = sI(42382);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L976` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L976) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L976)

```diff
-         this.api = UU, this.wearer = uU, this.name = FU, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new rU.b, this.shown = !1, this.raised = 0, this.rise = 0
+         this.api = II, this.wearer = RI, this.name = sI, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new iI.e, this.shown = !1, this.raised = 0, this.rise = 0
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L980` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L980) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L980)

```diff
-         const FU = (0, QU.j)(this.name);
+         const sI = (0, FI.i)(this.name);
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L992-L993` → after: `L992-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L992-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L992-L993) · [Before (L992-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L992-L993)

```diff
-         this.model.setPose(tU.pos, tU.yaw + Math.PI), this.model.setClip(null !== (uU = tU.clip) && void 0 !== uU ? uU : null);
-         const aU = tU.seated ? FU : null;
+         this.model.setPose(WI.pos, WI.yaw + Math.PI), this.model.setClip(null !== (RI = WI.clip) && void 0 !== RI ? RI : null);
+         const QI = WI.seated ? sI : null;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1019) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1019)

```diff
-           yU: this.wearer,
+           rI: this.wearer,
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1033) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1033)

```diff
-         const uU = (0, QU.f)(this.name);
+         const RI = (0, FI.g)(this.name);
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1040) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1040)

```diff
-           if ((0, rU.i)(FU, UU.feet, uU.offset, Math.sin(UU.heading), Math.cos(UU.heading)), this.particles) this.particles.moveTo(FU, this.half);
+           if ((0, iI.l)(sI, II.feet, RI.offset, Math.sin(II.heading), Math.cos(II.heading)), this.particles) this.particles.moveTo(sI, this.half);
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1042` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1042) · [Before (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1042)

```diff
-             const UU = (0, IU.b)(uU);
+             const II = (0, mI.d)(RI);
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1062` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1062) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1062)

```diff
-       TU = 1 / jU.e.playerEyeToHeightRatio;
+       uI = 1 / CI.i.playerEyeToHeightRatio;
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1113-L1114` → after: `L1113-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1113-L1114) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1113-L1114)

```diff
-               const nU = void 0 !== gU.pet && (0, QU.j)(gU.pet) ? gU.pet : null,
-                 NU = void 0 !== gU.aura && (0, QU.f)(gU.aura) ? gU.aura : null;
+               const gI = void 0 !== TI.pet && (0, FI.i)(TI.pet) ? TI.pet : null,
+                 MI = void 0 !== TI.aura && (0, FI.g)(TI.aura) ? TI.aura : null;
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1122-L1124` → after: `L1122-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1122-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1122-L1124) · [Before (L1122-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1122-L1124)

```diff
-                 rise: null === nU ? 0 : (0, rU.f)(gU, (uU => UU.isArmourPartWorn(pU, uU))),
-                 petDist: null === nU ? 1 / 0 : dU - (null !== AU && void 0 !== AU && AU.pet ? RU : 0),
-                 auraDist: null === NU ? 1 / 0 : dU - (null !== AU && void 0 !== AU && AU.aura ? RU : 0)
+                 rise: null === gI ? 0 : (0, iI.h)(TI, (RI => II.isArmourPartWorn(eI, RI))),
+                 petDist: null === gI ? 1 / 0 : OI - (null !== lI && void 0 !== lI && lI.pet ? fI : 0),
+                 auraDist: null === MI ? 1 / 0 : OI - (null !== lI && void 0 !== lI && lI.aura ? fI : 0)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1138` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1138) · [Before (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1138)

```diff
-               const FU = null !== (dU = uU.get(aU)) && void 0 !== dU ? dU : {
+               const sI = null !== (OI = RI.get(QI)) && void 0 !== OI ? OI : {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1143-L1144` → after: `L1143-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1143-L1144) · [Before (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1143-L1144)

```diff
-                 tU = gU.has(aU) ? pU : null,
-                 qU = nU.has(aU) ? eU : null;
+                 WI = TI.has(QI) ? eI : null,
+                 EI = gI.has(QI) ? XI : null;
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1158` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1158) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1158)

```diff
-     var wU = FU(10721);
+     var oI = sI(10726);
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1161` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1161) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1161)

```diff
-     var DU = FU(2056);
+     var hI = sI(2104);
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1187` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1187) · [Before (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1187)

```diff
-         blendMode: gU.g.OneOne
+         blendMode: TI.i.OneOne
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1210` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1210) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1210)

```diff
-         blendMode: gU.g.OneOne
+         blendMode: TI.i.OneOne
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1252)

```diff
-           pU.seen = !0, NU[0] = nU[0], NU[1] = nU[1], NU[2] = nU[2], dU && (pU.lastMovingAt = uU), null !== pU.particles && (!AU || uU - pU.lastMovingAt > 500) && (pU.particles.stop(), pU.particles = null, tU--), dU && AU && null === pU.particles && tU < 32 && (pU.particles = UU. … [truncated]
+           eI.seen = !0, MI[0] = gI[0], MI[1] = gI[1], MI[2] = gI[2], OI && (eI.lastMovingAt = RI), null !== eI.particles && (!lI || RI - eI.lastMovingAt > 500) && (eI.particles.stop(), eI.particles = null, WI--), OI && lI && null === eI.particles && WI < 32 && (eI.particles = II. … [truncated]
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1275` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1275) · [Before (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1275)

```diff
-           if (FU === YU) uU.ro(UU, tU);
+           if (sI === PI) RI.rA(II, WI);
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1278-L1279` → after: `L1278-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1278-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1278-L1279) · [Before (L1278-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1278-L1279)

```diff
-               uU = `${UU.id}|${UU.value}`;
-             Nu.has(uU) || (Nu.add(uU), (0, DU.h)({
+               RI = `${II.id}|${II.value}`;
+             MR.has(RI) || (MR.add(RI), (0, hI.e)({
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1285-L1286` → after: `L1285-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1285-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1285-L1286) · [Before (L1285-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1285-L1286)

```diff
-         Bo() {
-           uU.Bo(UU)
+         nA() {
+           RI.nA(II)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1293` → after: `L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1293) · [Before (L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1293)

```diff
-     var Au = FU(41100);
+     var lR = sI(40951);
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1309` → after: `L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1309) · [Before (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1309)

```diff
-         blendMode: gU.g.Add,
+         blendMode: TI.i.Add,
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1324` → after: `L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1324) · [Before (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1324)

```diff
-         blendMode: gU.g.Add,
+         blendMode: TI.i.Add,
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1339` → after: `L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1339) · [Before (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1339)

```diff
-         blendMode: gU.g.Standard,
+         blendMode: TI.i.Standard,
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1364-L1365` → after: `L1364-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1364-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1364-L1365) · [Before (L1364-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1364-L1365)

```diff
-         this.localPlayerId = UU, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Au.o)(), this.embers = new iU.g(xu, iu, bu), this.pops = new iU.g(Lu, su, qu), this.popSmoke = new iU.g(eu, Gu, Cu), this.live = Pu(), this.count = 0, this.next = Pu(), this.seen = 0, this. … [truncated]
-         for (const uU of (0, Au.i)("lava")) this.lava[uU] = 1
+         this.localPlayerId = II, this.lava = new Uint8Array(65536), this.fluidColumn = (0, lR.t)(), this.embers = new xI.d(JR, xR, wR), this.pops = new xI.d(qR, SR, ER), this.popSmoke = new xI.d(XR, HR, kR), this.live = pR(), this.count = 0, this.next = pR(), this.seen = 0, this. … [truncated]
+         for (const RI of (0, lR.n)("lava")) this.lava[RI] = 1
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1448` → after: `L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1448) · [Before (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1448)

```diff
-     var yu = FU(40203);
+     var rR = sI(40052);
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1450-L1451` → after: `L1450-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1450-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1450-L1451) · [Before (L1450-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1450-L1451)

```diff
-     var zu = FU(41397),
-       Ju = FU(41856);
+     var jR = sI(41226),
+       nR = sI(41718);
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1463` → after: `L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1463) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1463)

```diff
-       ru = (zu.m + Zu) / zu.m,
+       iR = (jR.l + LR) / jR.l,
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1470) · [Before (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1470)

```diff
-         alpha: zu.n
+         alpha: jR.m
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1473` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1473) · [Before (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1473)

```diff
-         alpha: zu.n
+         alpha: jR.m
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1487` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1487) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1487)

```diff
-         }) : tU && (FU[uU] = (0, Ju.p)(UU, Iu, ku[uU], tU))
+         }) : WI && (sI[RI] = (0, nR.q)(II, mR, VR[RI], WI))
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1501-L1502` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1501-L1502) · [Before (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1501-L1502)

```diff
-               } = (0, tU.ec)(gU, pU), nU = [aU[0] + 1, aU[1] + 1, aU[2] + 1], NU = [(FU[0] + nU[0]) / 2, (FU[1] + nU[1]) / 2, (FU[2] + nU[2]) / 2], dU = [nU[0] - FU[0] + 2 * Zu, nU[1] - FU[1] + 2 * Zu, nU[2] - FU[2] + 2 * Zu];
-               uU = [(0, Ju.m)(UU, [
+               } = (0, WI.jc)(TI, eI), gI = [QI[0] + 1, QI[1] + 1, QI[2] + 1], MI = [(sI[0] + gI[0]) / 2, (sI[1] + gI[1]) / 2, (sI[2] + gI[2]) / 2], OI = [gI[0] - sI[0] + 2 * LR, gI[1] - sI[1] + 2 * LR, gI[2] - sI[2] + 2 * LR];
+               RI = [(0, nR.o)(II, [
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1504` → after: `L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1504) · [Before (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1504)

```diff
-               ], Qu), (0, Ju.m)(UU, (0, Ju.t)(FU, nU, Su), ju)]
+               ], FR), (0, nR.o)(II, (0, nR.s)(sI, gI, ZR), CR)]
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1520` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1520) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1520)

```diff
-         localBlockBroken: (0, wU.d)(),
+         localBlockBroken: (0, oI.e)(),
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1527` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1527) · [Before (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1527)

```diff
-       for (const aU of [UU, ...null !== uU && void 0 !== uU ? uU : []]) try {
+       for (const QI of [II, ...null !== RI && void 0 !== RI ? RI : []]) try {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1535` → after: `L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1535) · [Before (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1535)

```diff
-   41856: (UU, uU, FU) => {
+   41718: (II, RI, sI) => {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1537-L1538` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1537) · [Before (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1537-L1538)

```diff
-       d: () => NU,
-       e: () => pU,
+       c: () => MI,
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1540` → after: `L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1539) · [Before (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1540)

```diff
-       j: () => dU,
+       i: () => gI,
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1542-L1543` → after: `L1541-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1541-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1541-L1543) · [Before (L1542-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1542-L1543)

```diff
-       p: () => WU,
-       t: () => AU
+       o: () => AI,
+       q: () => cI,
+       s: () => lI
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1634) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1634)

```diff
-   10721: (UU, uU, FU) => {
+   10726: (II, RI, sI) => {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1636-L1637` → after: `L1636-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1636-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1636-L1637) · [Before (L1636-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1636-L1637)

```diff
-       d: () => gU,
-       g: () => aU
+       e: () => TI,
+       f: () => QI
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1639) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1639)

```diff
-     var tU = FU(25);
+     var WI = sI(35);
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1645` → after: `L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1645) · [Before (L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1645)

```diff
-           "Air" === nU && tU.h.ao(aU)
+           "Air" === gI && WI.m.QA(QI)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1650` → after: `L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1650) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1650)

```diff
-   42528: (UU, uU, FU) => {
+   42371: (II, RI, sI) => {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1652-L1653` → after: `L1652-L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1652-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1652-L1653) · [Before (L1652-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1652-L1653)

```diff
-       e: () => tU,
-       g: () => gU
+       c: () => WI,
+       d: () => TI
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1671` → after: `L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1671) · [Before (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1671)

```diff
-             texture: UU.soft ? aU : "square_particle",
+             texture: II.soft ? QI : "square_particle",
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1705` → after: `L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1705) · [Before (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1705)

```diff
-   40203: (UU, uU, FU) => {
+   40052: (II, RI, sI) => {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1707) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1707)

```diff
-       return null === UU || null === uU ? UU === uU : UU[0] === uU[0] && UU[1] === uU[1] && UU[2] === uU[2]
+       return null === II || null === RI ? II === RI : II[0] === RI[0] && II[1] === RI[1] && II[2] === RI[2]
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1714` → after: `L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1714) · [Before (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1714)

```diff
-       b: () => aU,
+       e: () => QI,
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1718` → after: `L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1718) · [Before (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1718)

```diff
-   41100: (UU, uU, FU) => {
+   40951: (II, RI, sI) => {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1723-L1725` → after: `L1722-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1722-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1722-L1723) · [Before (L1723-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1723-L1725)

```diff
-       i: () => KU,
-       k: () => oU,
-       l: () => nU,
+       j: () => kI,
+       n: () => zI,
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1727-L1728` → after: `L1725-L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1725-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1725-L1728) · [Before (L1727-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1727-L1728)

```diff
-       p: () => NU,
-       r: () => WU
+       s: () => gI,
+       t: () => wI,
+       u: () => MI,
+       y: () => cI
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1730-L1731` → after: `L1730-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1730-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1730-L1731) · [Before (L1730-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1730-L1731)

```diff
-     var tU = FU(11412),
-       aU = FU(11314);
+     var WI = sI(11388),
+       QI = sI(11309);
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1733` → after: `L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1733) · [Before (L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1733)

```diff
-         const uU = (0, tU.j)(UU.source, UU.reach).map((UU => aU.j[UU].id)),
+         const RI = (0, WI.h)(II.source, II.reach).map((II => QI.l[II].id)),
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1741-L1742` → after: `L1741-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1741-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1741-L1742) · [Before (L1741-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1741-L1742)

```diff
-           sourceId: aU.j[UU.source].id,
-           fallingId: aU.j[(0, tU.f)(UU.source)].id,
+           sourceId: QI.l[II.source].id,
+           fallingId: QI.l[(0, WI.e)(II.source)].id,
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1745` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1745) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1745)

```diff
-           stillId: aU.j[UU.still].id
+           stillId: QI.l[II.still].id
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1779` → after: `L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1779) · [Before (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1779)

```diff
-       return null !== (uU = null === (FU = NU(UU)) || void 0 === FU ? void 0 : FU.kind.family) && void 0 !== uU ? uU : WU(UU)
+       return null !== (RI = null === (sI = MI(II)) || void 0 === sI ? void 0 : sI.kind.family) && void 0 !== RI ? RI : cI(II)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1784` → after: `L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1784) · [Before (L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1784)

```diff
-       return null === UU ? null : null !== (uU = AU.get(UU)) && void 0 !== uU ? uU : null
+       return null === II ? null : null !== (RI = lI.get(II)) && void 0 !== RI ? RI : null
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1786` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1786) · [Before (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1786)

```diff
-     aU.j.Obsidian.id, aU.j["Messy Stone"].id;
+     QI.l.Obsidian.id, QI.l["Messy Stone"].id;
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1816` → after: `L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1816) · [Before (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1816)

```diff
-   6484: (UU, uU, FU) => {
+   6500: (II, RI, sI) => {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1818) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1818)

```diff
-       c: () => aU,
+       e: () => QI,
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1822` → after: `L1821-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1821-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1821-L1822) · [Before (L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1822)

```diff
-       m: () => pU
+       o: () => MI,
+       q: () => eI
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1966) · [Before (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1966)

```diff
-       return "string" !== typeof UU ? UU : Object.hasOwn(gU, UU) ? gU[UU] : null
+       return "string" !== typeof II ? II : Object.hasOwn(TI, II) ? TI[II] : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/controller.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/controller.js` (958 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L4)

```diff
-   10194: (UU, uU, FU) => {
+   10233: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6-L51` → after: `L6-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L6-L51) · [Before (L6-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L6-L51)

```diff
-       "./nintendo/A.svg": 10199,
-       "./nintendo/B.svg": 10203,
-       "./nintendo/Down.svg": 10207,
-       "./nintendo/Home.svg": 10214,
-       "./nintendo/LB.svg": 10220,
-       "./nintendo/LS.svg": 10227,
-       "./nintendo/LT.svg": 10233,
-       "./nintendo/Left.svg": 10241,
-       "./nintendo/LeftStick.svg": 10243,
-       "./nintendo/Menu.svg": 10251,
-       "./nintendo/RB.svg": 10260,
-       "./nintendo/RS.svg": 10268,
-       "./nintendo/RT.svg": 10277,
-       "./nintendo/Right.svg": 10286,
-       "./nintendo/RightStick.svg": 10290,
-       "./nintendo/Up.svg": 10296,
- ... (30 more removed lines; see GitHub link above)
+       "./nintendo/A.svg": 10239,
+       "./nintendo/B.svg": 10245,
+       "./nintendo/Down.svg": 10253,
+       "./nintendo/Home.svg": 10259,
+       "./nintendo/LB.svg": 10264,
+       "./nintendo/LS.svg": 10267,
+       "./nintendo/LT.svg": 10274,
+       "./nintendo/Left.svg": 10277,
+       "./nintendo/LeftStick.svg": 10279,
+       "./nintendo/Menu.svg": 10283,
+       "./nintendo/RB.svg": 10286,
+       "./nintendo/RS.svg": 10288,
+       "./nintendo/RT.svg": 10296,
+       "./nintendo/Right.svg": 10299,
+       "./nintendo/RightStick.svg": 10305,
+       "./nintendo/Up.svg": 10307,
+ ... (30 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L53-L67` → after: `L53-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L53-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L53-L67) · [Before (L53-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L53-L67)

```diff
-       "./steamdeck/Menu.svg": 10485,
-       "./steamdeck/RB.svg": 10488,
-       "./steamdeck/RS.svg": 10496,
-       "./steamdeck/RT.svg": 10500,
-       "./steamdeck/Right.svg": 10503,
-       "./steamdeck/RightStick.svg": 10505,
-       "./steamdeck/Up.svg": 10508,
-       "./steamdeck/View.svg": 10517,
-       "./steamdeck/X.svg": 10524,
-       "./steamdeck/Y.svg": 10531,
-       "./xbox/A.svg": 10534,
-       "./xbox/B.svg": 10540,
-       "./xbox/Down.svg": 10546,
-       "./xbox/Home.svg": 10553,
-       "./xbox/LB.svg": 10559,
+       "./steamdeck/Menu.svg": 10487,
+       "./steamdeck/RB.svg": 10494,
+       "./steamdeck/RS.svg": 10502,
+       "./steamdeck/RT.svg": 10505,
+       "./steamdeck/Right.svg": 10507,
+       "./steamdeck/RightStick.svg": 10515,
+       "./steamdeck/Up.svg": 10520,
+       "./steamdeck/View.svg": 10522,
+       "./steamdeck/X.svg": 10531,
+       "./steamdeck/Y.svg": 10537,
+       "./xbox/A.svg": 10541,
+       "./xbox/B.svg": 10548,
+       "./xbox/Down.svg": 10553,
+       "./xbox/Home.svg": 10559,
+       "./xbox/LB.svg": 10564,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L69-L81` → after: `L69-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L69-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L69-L81) · [Before (L69-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L69-L81)

```diff
-       "./xbox/LT.svg": 10570,
-       "./xbox/Left.svg": 10573,
-       "./xbox/LeftStick.svg": 10581,
-       "./xbox/Menu.svg": 10589,
-       "./xbox/RB.svg": 10593,
-       "./xbox/RS.svg": 10602,
-       "./xbox/RT.svg": 10604,
-       "./xbox/Right.svg": 10611,
-       "./xbox/RightStick.svg": 10616,
-       "./xbox/Up.svg": 10618,
-       "./xbox/View.svg": 10625,
-       "./xbox/X.svg": 10633,
-       "./xbox/Y.svg": 10640
+       "./xbox/LT.svg": 10571,
+       "./xbox/Left.svg": 10577,
+       "./xbox/LeftStick.svg": 10585,
+       "./xbox/Menu.svg": 10592,
+       "./xbox/RB.svg": 10594,
+       "./xbox/RS.svg": 10600,
+       "./xbox/RT.svg": 10603,
+       "./xbox/Right.svg": 10612,
+       "./xbox/RightStick.svg": 10617,
+       "./xbox/Up.svg": 10626,
+       "./xbox/View.svg": 10632,
+       "./xbox/X.svg": 10635,
+       "./xbox/Y.svg": 10643
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L98)

```diff
-     }, aU.resolve = gU, UU.exports = aU, aU.id = 10194
+     }, QI.resolve = TI, II.exports = QI, QI.id = 10233
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L100)

```diff
-   10797: (UU, uU, FU) => {
+   10811: (II, RI, sI) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L104)

```diff
-       h: () => cU
+       j: () => dI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L106-L120` → after: `L106-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L106-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L106-L120) · [Before (L106-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L106-L120)

```diff
-     var tU = FU(55),
-       aU = FU(6053),
-       gU = FU(1342),
-       pU = FU(1789),
-       nU = FU(25),
-       NU = FU(5429),
-       dU = FU(3523),
-       AU = FU(1487),
-       oU = FU(4089),
-       WU = FU(2400),
-       KU = FU(2453),
-       xU = FU(1424),
-       LU = FU(22),
-       eU = FU(1999),
-       bU = FU(1331),
+     var WI = sI(73),
+       QI = sI(6036),
+       TI = sI(1388),
+       eI = sI(1825),
+       gI = sI(35),
+       MI = sI(5363),
+       OI = sI(3515),
+       lI = sI(1511),
+       AI = sI(4055),
+       cI = sI(2452),
+       zI = sI(2488),
+       JI = sI(1468),
+       qI = sI(30),
+       XI = sI(2068),
+       wI = sI(1368),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L122-L128` → after: `L122-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L122-L128) · [Before (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L122-L128)

```diff
-       CU = FU(10802),
-       vU = FU(10804),
-       iU = FU(10806),
-       sU = FU(10706),
-       GU = FU(10809),
-       PU = FU(4461),
-       hU = (FU(10814), FU(1548));
+       kI = sI(10815),
+       bI = sI(10821),
+       xI = sI(10824),
+       SI = sI(10707),
+       HI = sI(10826),
+       pI = sI(4395),
+       vI = (sI(10829), sI(1575));
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L140)

```diff
-       return "inGame" === LU.d.get("gameState") && !(0, eU.n)()
+       return "inGame" === qI.b.get("gameState") && !(0, XI.k)()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L144) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L144)

```diff
-       return (0, vU.w)(UU, AU.k, vU.h, vU.j, vU.m)
+       return (0, bI.s)(II, lI.j, bI.c, bI.e, bI.h)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L149)

```diff
-       } = (0, xU.C)(), {
+       } = (0, JI.H)(), {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L158)

```diff
-         for (let tU = 0; tU < AU.k; tU++) {
+         for (let WI = 0; WI < lI.j; WI++) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L160)

```diff
-           uU.push(null !== (FU = UU[tU]) && void 0 !== FU ? FU : null)
+           RI.push(null !== (sI = II[WI]) && void 0 !== sI ? sI : null)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L163-L165` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/controller.js#L163-L165) · [Before (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/controller.js#L163-L165)

```diff
-       }((0, oU.j)(uU.getPlayerCosmetics().emote))), [uU, rU]);
-       (0, KU.c)("cosmeticsUpdated", (UU => {
-         UU.some((UU => UU.local && "emote" === UU.hU)) && IU((UU => UU + 1))
+       }((0, AI.k)(RI.getPlayerCosmetics().emote))), [RI, iI]);
+       (0, zI.b)("cosmeticsUpdated", (II => {
+         II.some((II => II.local && "emote" === II.vI)) && mI((II => II + 1))
```
