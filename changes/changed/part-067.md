# Changed — Bundle Modifications Report (Part 067 / 087)

- **Updated at**: `2026-12-24T23:15 JST`
- **Part**: `67 / 87` (**395** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 066](part-066.md) · [Part 068 →](part-068.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (376 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d)

#### 55. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L435-L436` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L435-L436) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L435-L436)

```diff
-           if (GV <= this.parameters.ol && GV >= -this.parameters.ol) {
-             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Yl) return void this.complete(!0)
+           if (ui <= this.parameters.Wm && ui >= -this.parameters.Wm) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Um) return void this.complete(!0)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L441)

```diff
-           this.misses++, this.lastClickResult = !1, !(0, fV.E)(this.parameters.Ol) && this.misses > this.parameters.Ol ? this.complete(!1) : this.shrinkStartTime = Date.now()
+           this.misses++, this.lastClickResult = !1, !(0, mi.C)(this.parameters.lm) && this.misses > this.parameters.lm ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L445)

```diff
-           this.getOuterCircleProgress() < -this.parameters.ol && this.handleMiss()
+           this.getOuterCircleProgress() < -this.parameters.Wm && this.handleMiss()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L448` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L448) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L448)

```diff
-           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.wl
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Rm
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L460)

```diff
-               Yl: this.parameters.Yl,
+               Um: this.parameters.Um,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L474)

```diff
-       (0, dV.l)(KV.w.Qte, eV ? KV.w.Qte : 0), eV ? iV.i.wX("qteStateUpdated", eV.getState()) : iV.i.wX("qteStateUpdated", {
+       (0, vi.g)(li.x.Qte, Qi ? li.x.Qte : 0), Qi ? Ri.h.dS("qteStateUpdated", Qi.getState()) : Ri.h.dS("qteStateUpdated", {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L541-L614` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L541) · [Before (L541-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L541-L614)

```diff
-   44317: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => jV,
-       g: () => LV,
-       h: () => dV,
-       l: () => XV,
-       m: () => yV,
-       n: () => IV,
-       r: () => KV
-     });
-     var kV = FV(1754),
-       iV = FV(27);
-     const lV = {
-       pageDraws: 0,
-       modelPageDraws: 0,
-       textureMs: 0,
- ... (58 more removed lines; see GitHub link above)
+   13623: (ii, ui, Ui) => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L616-L795` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L543) · [Before (L616-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L616-L795)

```diff
-       b: () => aV,
-       c: () => BV,
-       e: () => tV,
-       g: () => oV,
-       i: () => qV
-     });
-     var kV = FV(838),
-       iV = FV(116);
-     const lV = new(FV(41513).d)(new URL(FV.p + FV.u(2), FV.b), {
-       name: "blockIconWorker",
-       type: "module"
-     });
-     var fV = FV(1173),
-       KV = FV(3040),
-       yV = FV(44317);
-     const IV = 1e4,
- ... (164 more removed lines; see GitHub link above)
+       d: () => Wi
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L801` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L549) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L801)

```diff
-       return kV ??= FV.e(1).then((() => FV(44467))).then((VV => (iV = VV, VV)), (VV => {
+       return ei ??= Promise.all([Ui.e(307), Ui.e(1)]).then((() => Ui(44436))).then((ii => (Ri = ii, ii)), (ii => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L806` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L554) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L806)

```diff
-   12816: (VV, GV, FV) => {
+   13180: (ii, ui, Ui) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L808` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L556) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L808)

```diff
-       e: () => iV
+       b: () => Ri
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L810` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L558) · [Before (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L810)

```diff
-     var kV = FV(1625);
+     var ei = Ui(1529);
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L825` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L573) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L825)

```diff
-   44289: (VV, GV, FV) => {
+   44272: (ii, ui, Ui) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L830-L836` → after: `L578-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L578-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L578-L584) · [Before (L830-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L830-L836)

```diff
-     var kV = FV(2645),
-       iV = FV(42815),
-       lV = FV(7847),
-       fV = FV(41823),
-       KV = FV(44264),
-       yV = FV(4309),
-       IV = FV(2674);
+     var ei = Ui(2616),
+       Ri = Ui(42813),
+       Wi = Ui(8104),
+       mi = Ui(41913),
+       li = Ui(44255),
+       Gi = Ui(4547),
+       Ii = Ui(2633);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L839` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L587) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L839)

```diff
-       return (0, yV.e)(IV.b.get("_spectatorHud"), VV, IV.b.get(VV))
+       return (0, Gi.i)(Ii.e.get("_spectatorHud"), ii, Ii.e.get(ii))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L841-L843` → after: `L589-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L589-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L589-L591) · [Before (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L841-L843)

```diff
-     var XV = FV(27),
-       MV = FV(2682);
-     const LV = (0, MV.j)((function() {
+     var Si = Ui(31),
+       Pi = Ui(2640);
+     const Di = (0, Pi.m)((function() {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L846-L849` → after: `L594-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L594-L597) · [Before (L846-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L846-L849)

```diff
-           health: null !== (VV = dV("_health")) && void 0 !== VV ? VV : null,
-           maxHealth: null !== (GV = dV("_totalMaxHealth")) && void 0 !== GV ? GV : null,
-           shield: null !== (FV = dV("_shield")) && void 0 !== FV ? FV : null,
-           maxShield: null !== (kV = dV("maxShield")) && void 0 !== kV ? kV : null
+           health: null !== (ii = vi("_health")) && void 0 !== ii ? ii : null,
+           maxHealth: null !== (ui = vi("_totalMaxHealth")) && void 0 !== ui ? ui : null,
+           shield: null !== (Ui = vi("_shield")) && void 0 !== Ui ? Ui : null,
+           maxShield: null !== (ei = vi("maxShield")) && void 0 !== ei ? ei : null
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L851` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L599) · [Before (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L851)

```diff
-       }), [], (0, MV.h)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
+       }), [], (0, Pi.k)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L869` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L617) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L869)

```diff
-     const eV = (0, MV.j)((function() {
+     const Qi = (0, Pi.m)((function() {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L871-L872` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L619-L620) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L871-L872)

```diff
-       return null !== (VV = dV("_aura")) && void 0 !== VV ? VV : null
-     }), [], (0, MV.h)("_aura", "_spectatorHud"));
+       return null !== (ii = vi("_aura")) && void 0 !== ii ? ii : null
+     }), [], (0, Pi.k)("_aura", "_spectatorHud"));
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L887` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L635) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L887)

```diff
-         translationKey: `touchKeys:${VV}`
+         translationKey: `touchKeys:${ii}`
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L899-L906` → after: `L647-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L647-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L647-L654) · [Before (L899-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L899-L906)

```diff
-     var OV = FV(7867),
-       tV = FV(7861),
-       qV = FV(43974),
-       AV = FV(43996),
-       TV = FV(44293),
-       cV = FV(43980);
-     (0, cV.o)(OV.zc.Chat, (VV => {
-       if (VV.payloadKind !== tV.vc.Msgpack) return;
+     var Oi = Ui(8128),
+       ti = Ui(8120),
+       Ti = Ui(43952),
+       qi = Ui(43975),
+       gi = Ui(44279),
+       ri = Ui(43964);
+     (0, ri.l)(Oi.Dc.Chat, (ii => {
+       if (ii.payloadKind !== ti.Jc.Msgpack) return;
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L918-L919` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L666-L667) · [Before (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L918-L919)

```diff
-           serverChatMsgId: null !== GV && void 0 !== GV ? GV : void 0,
-           worldCodeLineId: null !== FV && void 0 !== FV ? FV : void 0,
+           serverChatMsgId: null !== ui && void 0 !== ui ? ui : void 0,
+           worldCodeLineId: null !== Ui && void 0 !== Ui ? Ui : void 0,
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L923` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L671) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L923)

```diff
-           worldCodeOutput: null !== fV && void 0 !== fV ? fV : void 0
+           worldCodeOutput: null !== mi && void 0 !== mi ? mi : void 0
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L925-L928` → after: `L673-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L673-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L673-L676) · [Before (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L925-L928)

```diff
-       }((0, qV.e)(VV.payload));
-       null !== GV && XV.i.wX("chat", GV, !0)
-     })), (0, cV.o)(OV.zc.ChatRemoved, (VV => {
-       if (VV.payloadKind === tV.vc.Msgpack) {
+       }((0, Ti.c)(ii.payload));
+       null !== ui && Si.h.dS("chat", ui, !0)
+     })), (0, ri.l)(Oi.Dc.ChatRemoved, (ii => {
+       if (ii.payloadKind === ti.Jc.Msgpack) {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L931-L932` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L679-L680) · [Before (L931-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L931-L932)

```diff
-         } = (0, qV.e)(VV.payload);
-         XV.i.wX("chatRemoved", GV, !0)
+         } = (0, Ti.c)(ii.payload);
+         Si.h.dS("chatRemoved", ui, !0)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L940-L942` → after: `L688-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L688-L690) · [Before (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L940-L942)

```diff
-           name: null !== (GV = TV.g.getName(VV)) && void 0 !== GV ? GV : null,
-           local: (0, AV.e)() === VV,
-           profileEffect: null !== (FV = null === (kV = (0, TV.h)(VV)) || void 0 === kV ? void 0 : kV.profileEffect) && void 0 !== FV ? FV : null
+           name: null !== (ui = gi.f.getName(ii)) && void 0 !== ui ? ui : null,
+           local: (0, qi.f)() === ii,
+           profileEffect: null !== (Ui = null === (ei = (0, gi.i)(ii)) || void 0 === ei ? void 0 : ei.profileEffect) && void 0 !== Ui ? Ui : null
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L945` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L693) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L945)

```diff
-         watch: VV => (0, XV.m)("chat", (GV => {
+         watch: ii => (0, Si.k)("chat", (ui => {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L955-L956` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L703-L704) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L955-L956)

```diff
-             serverChatMsgId: null !== FV && void 0 !== FV ? FV : null,
-             worldCodeLineId: null !== kV && void 0 !== kV ? kV : null,
+             serverChatMsgId: null !== Ui && void 0 !== Ui ? Ui : null,
+             worldCodeLineId: null !== ei && void 0 !== ei ? ei : null,
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L970` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L718) · [Before (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L970)

```diff
-           Nd: kV,
+           Bv: ei,
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L973` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L721) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L973)

```diff
-         return null !== (GV = null === (FV = (0, fV.g)()) || void 0 === FV ? void 0 : FV.clientApi.sendChat(kV, iV)) && void 0 !== GV && GV
+         return null !== (ui = null === (Ui = (0, mi.k)()) || void 0 === Ui ? void 0 : Ui.clientApi.sendChat(ei, Ri)) && void 0 !== ui && ui
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L976-L978` → after: `L724-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L724-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L724-L726) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L976-L978)

```diff
-     var mV = FV(948),
-       DV = FV(43945),
-       CV = FV(2603);
+     var Vi = Ui(914),
+       Hi = Ui(43919),
+       Ei = Ui(2573);
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L983` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L731) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L983)

```diff
-           const FV = (0, fV.g)();
+           const Ui = (0, mi.k)();
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L986-L987` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L734-L735) · [Before (L986-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L986-L987)

```diff
-           if (0 !== (DV.w.playerFlags(kV.apiView, 0) & DV.ud.Crouching)) return !1;
-           const iV = kV.queries.directorEntity(kV.localId) >= DV.yb.BYTES ? kV.memoryData(kV.scratch(), DV.yb.BYTES, 8, "the local player's DirectorEntity") : null;
+           if (0 !== (Hi.v.playerFlags(ei.apiView, 0) & Hi.yd.Crouching)) return !1;
+           const Ri = ei.queries.directorEntity(ei.localId) >= Hi.Ab.BYTES ? ei.memoryData(ei.scratch(), Hi.Ab.BYTES, 8, "the local player's DirectorEntity") : null;
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L989-L990` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L737-L738) · [Before (L989-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L989-L990)

```diff
-           for (let lV = 0; lV < 3; lV++) UV[lV] = DV.yb.feet(iV, 0, lV);
-           return UV[1] += DV.yb.eyeHeight(iV, 0),
+           for (let Wi = 0; Wi < 3; Wi++) fi[Wi] = Hi.Ab.feet(Ri, 0, Wi);
+           return fi[1] += Hi.Ab.eyeHeight(Ri, 0),
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L992-L993` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L740-L741) · [Before (L992-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L992-L993)

```diff
-               return (0, CV.l)(VV, GV) < FV
-             }(UV, VV, null !== (GV = IV.b.get("blockReach")) && void 0 !== GV ? GV : mV.h.Xj)
+               return (0, Ei.m)(ii, ui) < Ui
+             }(fi, ii, null !== (ui = Ii.e.get("blockReach")) && void 0 !== ui ? ui : Vi.e.xD)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L999` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L747) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L999)

```diff
-           null === (GV = (0, fV.g)()) || void 0 === GV || GV.clickCodeBlock(VV)
+           null === (ui = (0, mi.k)()) || void 0 === ui || ui.clickCodeBlock(ii)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1002-L1004` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L750-L752) · [Before (L1002-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1002-L1004)

```diff
-     var uV = FV(43961),
-       rV = FV(44296),
-       ZV = FV(167);
+     var Ki = Ui(43935),
+       ci = Ui(44288),
+       oi = Ui(162);
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1006-L1009` → after: `L754-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L754-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L754-L757) · [Before (L1006-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1006-L1009)

```diff
-     var vV = FV(7840),
-       SV = FV(43966),
-       PV = FV(43954),
-       HV = FV(43970);
+     var xi = Ui(8095),
+       ai = Ui(43943),
+       Ai = Ui(43931),
+       Mi = Ui(43950);
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1016` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L764) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1016)

```diff
-         if ("ui" === VV) {
+         if ("Te" === ii) {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1021` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L769) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1021)

```diff
-           } = FV.ui, lV = Object.keys(VV)[0], fV = VV[lV];
+           } = Ui.Te, Wi = Object.keys(ii)[0], mi = ii[Wi];
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1034` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L782) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1034)

```diff
-         return null !== (GV = null === (FV = (0, fV.g)()) || void 0 === FV ? void 0 : FV.renderFrame.projectWorldPosToScreenPos(VV)) && void 0 !== GV ? GV : {
+         return null !== (ui = null === (Ui = (0, mi.k)()) || void 0 === Ui ? void 0 : Ui.renderFrame.projectWorldPosToScreenPos(ii)) && void 0 !== ui ? ui : {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1043-L1051` → after: `L791-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L791-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L791-L799) · [Before (L1043-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1043-L1051)

```diff
-       sV || (sV = !0, (0, cV.o)(OV.zc.ProgressBarUpdate, (VV => {
-         const GV = (0, HV.i)(VV);
-         (0, HV.d)(GV) && XV.i.wX("progressBarUpdate", GV, !0)
-       })), (0, cV.o)(SV.w, (VV => {
-         const GV = (0, HV.h)(SV.w, VV);
-         GV && XV.i.wX("middleScreenBarInitiate", {
-           duration: GV.IV,
-           dV: GV.dV,
-           horizBarRemOffset: GV.XV
+       wi || (wi = !0, (0, ri.l)(Oi.Dc.ProgressBarUpdate, (ii => {
+         const ui = (0, Mi.l)(ii);
+         (0, Mi.e)(ui) && Si.h.dS("progressBarUpdate", ui, !0)
+       })), (0, ri.l)(ai.u, (ii => {
+         const ui = (0, Mi.h)(ai.u, ii);
+         ui && Si.h.dS("middleScreenBarInitiate", {
+           duration: ui.dR,
+           sR: ui.sR,
+           horizBarRemOffset: ui.tR
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1053-L1056` → after: `L801-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L801-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L801-L804) · [Before (L1053-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1053-L1056)

```diff
-       })), (0, cV.o)(OV.zc.RemoveMiddleScreenBar, (() => {
-         XV.i.wX("middleScreenBarRemove")
-       })), (0, cV.o)(SV.W, (VV => {
-         const GV = (0, HV.h)(SV.W, VV);
+       })), (0, ri.l)(Oi.Dc.RemoveMiddleScreenBar, (() => {
+         Si.h.dS("middleScreenBarRemove")
+       })), (0, ri.l)(ai.ab, (ii => {
+         const ui = (0, Mi.h)(ai.ab, ii);
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1059-L1061` → after: `L807-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L807-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L807-L809) · [Before (L1059-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1059-L1061)

```diff
-           const VV = GV.FV ? null === (FV = (0, fV.g)()) || void 0 === FV ? void 0 : FV.renderFrame.projectDirectionToScreenPos(GV.FV) : void 0;
-           XV.i.wX("sendHitmarker", {
-             GV: GV.GV,
+           const ii = ui.Mu ? null === (Ui = (0, mi.k)()) || void 0 === Ui ? void 0 : Ui.renderFrame.projectDirectionToScreenPos(ui.Mu) : void 0;
+           Si.h.dS("sendHitmarker", {
+             kR: ui.kR,
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1065-L1066` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L813-L814) · [Before (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1065-L1066)

```diff
-       })), (0, cV.o)(SV.Y, (VV => {
-         const GV = (0, HV.h)(SV.Y, VV);
+       })), (0, ri.l)(ai.fb, (ii => {
+         const ui = (0, Mi.h)(ai.fb, ii);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1072-L1073` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L820-L821) · [Before (L1072-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1072-L1073)

```diff
-             Ql: iV,
-             Gf: lV
+             te: Ri,
+             ge: Wi
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1075` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L823) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1075)

```diff
-           XV.i.wX("setDirectionArrow", {
+           Si.h.dS("setDirectionArrow", {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1080` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L828) · [Before (L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1080)

```diff
-             Gf: lV
+             ge: Wi
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1083-L1085` → after: `L831-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L831-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L831-L833) · [Before (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1083-L1085)

```diff
-       })), (0, cV.o)(SV.g, (VV => {
-         const GV = (0, HV.h)(SV.g, VV);
-         GV && XV.i.wX("clearDirectionArrow", {
+       })), (0, ri.l)(ai.d, (ii => {
+         const ui = (0, Mi.h)(ai.d, ii);
+         ui && Si.h.dS("clearDirectionArrow", {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1088-L1093` → after: `L836-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L836-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L836-L841) · [Before (L1088-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1088-L1093)

```diff
-       })), (0, cV.o)(SV.p, (VV => {
-         const GV = (0, HV.h)(SV.p, VV);
-         GV && XV.i.wX("flyingMiddleMessage", {
-           content: nV(GV.Ei),
-           Zi: GV.Zi,
-           Wi: GV.Wi
+       })), (0, ri.l)(ai.q, (ii => {
+         const ui = (0, Mi.h)(ai.q, ii);
+         ui && Si.h.dS("flyingMiddleMessage", {
+           content: bi(ui.HR),
+           ER: ui.ER,
+           fR: ui.fR
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1095-L1096` → after: `L843-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L843-L844) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1095-L1096)

```diff
-       })), (0, cV.o)(OV.zc.WorldVariation, (VV => {
-         const GV = (0, HV.i)(VV);
+       })), (0, ri.l)(Oi.Dc.WorldVariation, (ii => {
+         const ui = (0, Mi.l)(ii);
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1098-L1099` → after: `L846-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L846-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L846-L847) · [Before (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1098-L1099)

```diff
-           const VV = GV === ZV.d ? null : {
-             message: `Currently loaded as variation: ${GV}`,
+           const ii = ui === oi.h ? null : {
+             message: `Currently loaded as variation: ${ui}`,
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1102` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L850) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1102)

```diff
-           XV.i.wX("showPermanentBottomMessage", VV, !0)
+           Si.h.dS("showPermanentBottomMessage", ii, !0)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1104-L1105` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L852-L853) · [Before (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1104-L1105)

```diff
-       })), (0, cV.o)(SV.F, (VV => {
-         const GV = (0, HV.h)(SV.F, VV);
+       })), (0, ri.l)(ai.G, (ii => {
+         const ui = (0, Mi.h)(ai.G, ii);
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1122` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L870) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1122)

```diff
-             "boolean" === typeof GV && (null === (FV = (0, fV.g)()) || void 0 === FV || FV.send(PV.e.QteResponse, {
+             "boolean" === typeof ui && (null === (Ui = (0, mi.k)()) || void 0 === Ui || Ui.send(Ai.e.QteResponse, {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1127-L1129` → after: `L875-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L875-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L875-L877) · [Before (L1127-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1127-L1129)

```diff
-         }(GV.id, GV.xi)
-       })), (0, cV.o)(SV.R, (VV => {
-         const GV = (0, HV.h)(SV.R, VV);
+         }(ui.id, ui.nW)
+       })), (0, ri.l)(ai.W, (ii => {
+         const ui = (0, Mi.h)(ai.W, ii);
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1131` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L879) · [Before (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1131)

```diff
-       })), (0, cV.i)((() => {
+       })), (0, ri.f)((() => {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1133` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L881) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1133)

```diff
-       })), (0, cV.l)((() => {
+       })), (0, ri.j)((() => {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1135-L1137` → after: `L883-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L883-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L883-L885) · [Before (L1135-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1135-L1137)

```diff
-       })), (0, cV.o)(OV.zc.EditItemCraftingRecipes, (VV => {
-         const GV = (0, HV.i)(VV);
-         (0, HV.d)(GV) && XV.i.wX("craftingRecipesEdited", {
+       })), (0, ri.l)(Oi.Dc.EditItemCraftingRecipes, (ii => {
+         const ui = (0, Mi.l)(ii);
+         (0, Mi.e)(ui) && Si.h.dS("craftingRecipesEdited", {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1141-L1144` → after: `L889-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L889-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L889-L892) · [Before (L1141-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1141-L1144)

```diff
-       })), (0, cV.o)(SV.P, (VV => {
-         const GV = (0, HV.h)(SV.P, VV);
-         GV && XV.i.wX("craftingRecipesEdited", {
-           itemName: GV.VV,
+       })), (0, ri.l)(ai.S, (ii => {
+         const ui = (0, Mi.h)(ai.S, ii);
+         ui && Si.h.dS("craftingRecipesEdited", {
+           itemName: ui.Gm,
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1149` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L897) · [Before (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1149)

```diff
-     var zV = FV(21);
+     var Li = Ui(22);
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1165` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L913) · [Before (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1165)

```diff
-       return DV.w.playerFlags(VV.api.apiView, 0)
+       return Hi.v.playerFlags(ii.api.apiView, 0)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1169-L1170` → after: `L917-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L917-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L917-L918) · [Before (L1169-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1169-L1170)

```diff
-           const GV = VV.isSessionLive && 0 !== (hV(VV) & DV.ud.FreeCamMoves),
-             FV = VV.freeCameraAllowed() && null === zV.e.get("scriptedCameraFacing");
+           const ui = ii.isSessionLive && 0 !== (iu(ii) & Hi.yd.FreeCamMoves),
+             Ui = ii.freeCameraAllowed() && null === Li.c.get("scriptedCameraFacing");
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1172` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L920) · [Before (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1172)

```diff
-         }), bV[0], (VV => (0, lV.s)(VV)))
+         }), Ci[0], (ii => (0, Wi.w)(ii)))
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1177` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L925) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1177)

```diff
-           null === (GV = (0, fV.g)()) || void 0 === GV || GV.setFreeCameraMovesFly(VV)
+           null === (ui = (0, mi.k)()) || void 0 === ui || ui.setFreeCameraMovesFly(ii)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1182-L1183` → after: `L930-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L930-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L930-L931) · [Before (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1182-L1183)

```diff
-           const VV = (0, fV.g)();
-           return null !== VV && void 0 !== VV && VV.isSessionLive && VV.renderFrame.hasView && 0 !== (hV(VV) & DV.ud.FreeCam) ? VV.renderFrame.cameraPosition : null
+           const ii = (0, mi.k)();
+           return null !== ii && void 0 !== ii && ii.isSessionLive && ii.renderFrame.hasView && 0 !== (iu(ii) & Hi.yd.FreeCam) ? ii.renderFrame.cameraPosition : null
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1186` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L934) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1186)

```diff
-     var FG = FV(2619);
+     var Ru = Ui(2591);
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1191` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L939) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1191)

```diff
-       const VV = (0, fV.g)();
+       const ii = (0, mi.k)();
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1193` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L941) · [Before (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1193)

```diff
-       const GV = 0 !== (DV.w.playerFlags(VV.api.apiView, 0) & DV.ud.FreeCam);
+       const ui = 0 !== (Hi.v.playerFlags(ii.api.apiView, 0) & Hi.yd.FreeCam);
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1196-L1198` → after: `L944-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L944-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L944-L946) · [Before (L1196-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1196-L1198)

```diff
-         const kV = (0, FG.n)(null !== (GV = null === (FV = FG.y.toggleFreeCam) || void 0 === FV ? void 0 : FV[0]) && void 0 !== GV ? GV : null);
-         XV.i.wX("showBottomMessage", {
-           message: `Free Camera ${VV?"Enabled":"Disabled"}${kV?` - Press ${kV} to toggle`:""}`,
+         const ei = (0, Ru.m)(null !== (ui = null === (Ui = Ru.x.toggleFreeCam) || void 0 === Ui ? void 0 : Ui[0]) && void 0 !== ui ? ui : null);
+         Si.h.dS("showBottomMessage", {
+           message: `Free Camera ${ii?"Enabled":"Disabled"}${ei?` - Press ${ei} to toggle`:""}`,
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1204-L1207` → after: `L952-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L952-L955) · [Before (L1204-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1204-L1207)

```diff
-     var fG = FV(169),
-       KG = FV(9791);
-     var yG = FV(44299),
-       IG = FV(43988);
+     var Gu = Ui(171),
+       Iu = Ui(9997);
+     var vu = Ui(44291),
+       Su = Ui(43973);
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1218` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L966) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1218)

```diff
-         label: null !== (GV = (0, yG.e)(VV, "interactionPrompt")) && void 0 !== GV ? GV : null
+         label: null !== (ui = (0, vu.e)(ii, "interactionPrompt")) && void 0 !== ui ? ui : null
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1222` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L970) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1222)

```diff
-       [DV.oc.Open, {
+       [Hi.tc.Open, {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1225` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L973) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1225)

```diff
-       [DV.oc.Close, {
+       [Hi.tc.Close, {
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1228` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L976) · [Before (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1228)

```diff
-       [DV.oc.Milk, {
+       [Hi.tc.Milk, {
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1231` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L979) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1231)

```diff
-       [DV.oc.Shear, {
+       [Hi.tc.Shear, {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1234` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L982) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1234)

```diff
-       [DV.oc.Tame, {
+       [Hi.tc.Tame, {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1237` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L985) · [Before (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1237)

```diff
-       [DV.oc.Feed, {
+       [Hi.tc.Feed, {
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1240` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L988) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1240)

```diff
-       [DV.oc.Ride, {
+       [Hi.tc.Ride, {
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1246` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L994) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1246)

```diff
-         this.target = dG, this.Af = DV.Vc, this.optionName = null, this.pickaxe = new YV
+         this.target = Pu, this.ov = Hi.Wc, this.optionName = null, this.pickaxe = new Yi
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1250-L1252` → after: `L998-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L998-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L998-L1000) · [Before (L1250-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1250-L1252)

```diff
-         const FV = DV.w.targetBlockId(VV.api.apiView, 0);
-         FV !== this.Af && (this.Af = FV, this.optionName = FV === DV.Vc ? null : `${VV.tables.getMetaInfo(FV).rootName}CrosshairText`);
-         const kV = null === this.optionName ? null : null !== (GV = VV.tables.getClientOption(this.optionName)) && void 0 !== GV ? GV : null;
+         const Ui = Hi.v.targetBlockId(ii.api.apiView, 0);
+         Ui !== this.ov && (this.ov = Ui, this.optionName = Ui === Hi.Wc ? null : `${ii.tables.getMetaInfo(Ui).rootName}CrosshairText`);
+         const ei = null === this.optionName ? null : null !== (ui = ii.tables.getClientOption(this.optionName)) && void 0 !== ui ? ui : null;
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1255` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1003) · [Before (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1255)

```diff
-           if (0 === (DV.w.playerFlags(VV.api.apiView, 0) & DV.ud.Breaking) || GV === DV.Vc || 0 === GV) return null;
+           if (0 === (Hi.v.playerFlags(ii.api.apiView, 0) & Hi.yd.Breaking) || ui === Hi.Wc || 0 === ui) return null;
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1262-L1263` → after: `L1010-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1010-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1010-L1011) · [Before (L1262-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1262-L1263)

```diff
-             yV = null !== (kV = lV.getItemStat(fV, "harvestLevel")) && void 0 !== kV ? kV : 0;
-           return (0, fG.jc)({
+             Gi = null !== (ei = Wi.getItemStat(mi, "harvestLevel")) && void 0 !== ei ? ei : 0;
+           return (0, Gu.vc)({
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1269` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1017) · [Before (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1269)

```diff
-           }) && null !== (iV = KG.n[yV]) && void 0 !== iV ? iV : null
+           }) && null !== (Ri = Iu.p[Gi]) && void 0 !== Ri ? Ri : null
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1274` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1022) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1274)

```diff
-           return FV === DV.oc.Entity ? MG(VV.promptEntity) : FV === DV.oc.TameWith ? {
+           return Ui === Hi.tc.Entity ? Zu(ii.promptEntity) : Ui === Hi.tc.TameWith ? {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1280` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1028) · [Before (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1280)

```diff
-           } : null !== (GV = LG.get(FV)) && void 0 !== GV ? GV : null;
+           } : null !== (ui = Xu.get(Ui)) && void 0 !== ui ? ui : null;
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1283` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1031) · [Before (L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1283)

```diff
-         return this.target = (0, MV.m)(this.target, {
+         return this.target = (0, Pi.p)(this.target, {
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1294` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1042) · [Before (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1294)

```diff
-           return null !== (VV = null === (GV = RG) || void 0 === GV ? void 0 : GV.target) && void 0 !== VV ? VV : dG
+           return null !== (ii = null === (ui = zu) || void 0 === ui ? void 0 : ui.target) && void 0 !== ii ? ii : Pu
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1298` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1046) · [Before (L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1298)

```diff
-           const FV = (0, AV.f)((FV => {
+           const Ui = (0, qi.j)((Ui => {
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1303` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1051) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1303)

```diff
-             const fV = (0, lV.t)((() => {
+             const mi = (0, Wi.A)((() => {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1338-L1339` → after: `L1086-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1086-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1086-L1087) · [Before (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1338-L1339)

```diff
-         hotbar: IG.d.states.hotbar,
-         heldItemAim: IG.d.states.heldItemAim,
+         hotbar: Su.b.states.hotbar,
+         heldItemAim: Su.b.states.heldItemAim,
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1341` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1089) · [Before (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1341)

```diff
-           const GV = () => 0 !== (DV.w.playerFlags(VV.apiView, 0) & DV.ud.Crouching);
+           const ui = () => 0 !== (Hi.v.playerFlags(ii.apiView, 0) & Hi.yd.Crouching);
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1346` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1094) · [Before (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1346)

```diff
-               return (0, lV.s)((() => {
+               return (0, Wi.w)((() => {
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1352` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1100) · [Before (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1352)

```diff
-         }(VV.api).current), !1, (VV => (0, lV.s)(VV))),
+         }(ii.api).current), !1, (ii => (0, Wi.w)(ii))),
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1354-L1357` → after: `L1102-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1102-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1102-L1105) · [Before (L1354-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1354-L1357)

```diff
-           const GV = DV.w.playerFlags(VV.apiView, 0);
-           return RV(0 !== (GV & DV.ud.CanFly), 0 !== (GV & DV.ud.Flying))
-         }(VV.api)), RV(!1, !1), (VV => (0, lV.s)(VV))),
-         gliderBoostFuel: (0, AV.c)((VV => () => DV.w.gliderBoostFuel(VV.api.apiView, 0)), 0, (VV => (0, lV.s)(VV))),
+           const ui = Hi.v.playerFlags(ii.apiView, 0);
+           return Xi(0 !== (ui & Hi.yd.CanFly), 0 !== (ui & Hi.yd.Flying))
+         }(ii.api)), Xi(!1, !1), (ii => (0, Wi.w)(ii))),
+         gliderBoostFuel: (0, qi.c)((ii => () => Hi.v.gliderBoostFuel(ii.api.apiView, 0)), 0, (ii => (0, Wi.w)(ii))),
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1361-L1363` → after: `L1109-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1109-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1109-L1111) · [Before (L1361-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1361-L1363)

```diff
-         hotbarSlotRequested: IG.d.events.hotbarSlotRequested,
-         hotbarScrolled: IG.d.events.hotbarScrolled,
-         numberKeyPressed: IG.d.events.numberKeyPressed,
+         hotbarSlotRequested: Su.b.events.hotbarSlotRequested,
+         hotbarScrolled: Su.b.events.hotbarScrolled,
+         numberKeyPressed: Su.b.events.numberKeyPressed,
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1365` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1113) · [Before (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1365)

```diff
-           watch: VV => (0, XV.m)("shotPlayer", (GV => {
+           watch: ii => (0, Si.k)("shotPlayer", (ui => {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1382` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1130) · [Before (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1382)

```diff
-         selectHotbarSlot: IG.d.commands.selectHotbarSlot,
+         selectHotbarSlot: Su.b.commands.selectHotbarSlot,
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1390` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1138) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1390)

```diff
-           const kV = (0, fV.g)(),
+           const ei = (0, mi.k)(),
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1394-L1395` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1142-L1143) · [Before (L1394-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1394-L1395)

```diff
-             KV = 0 !== (DV.w.playerFlags(lV, 0) & DV.ud.Breaking);
-           return gG.read(performance.now(), KV, DV.w.momentumFrac(lV, 0))
+             li = 0 !== (Hi.v.playerFlags(Wi, 0) & Hi.yd.Breaking);
+           return du.read(performance.now(), li, Hi.v.momentumFrac(Wi, 0))
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1398` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1146) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1398)

```diff
-     var qG = FV(43949);
+     var hu = Ui(43924);
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1402` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1150) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1402)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.LobbyManage, VV)
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.LobbyManage, ii)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1405-L1410` → after: `L1153-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1153-L1158) · [Before (L1405-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1405-L1410)

```diff
-     var TG = FV(799),
-       cG = FV(42131),
-       pG = FV(12912),
-       aG = FV(2208),
-       BG = FV(4268),
-       mG = FV(7876);
+     var ru = Ui(780),
+       ku = Ui(42232),
+       ju = Ui(13291),
+       nu = Ui(2190),
+       Vu = Ui(4500),
+       Hu = Ui(8131);
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1418` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1166) · [Before (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1418)

```diff
-       "inGame" !== zV.e.get("gameState") || (0, aG.n)() || XV.i.wX("ctrlCrouchWithoutFullscreen")
+       "inGame" !== Li.c.get("gameState") || (0, nu.q)() || Si.h.dS("ctrlCrouchWithoutFullscreen")
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1424` → after: `L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1172) · [Before (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1424)

```diff
-             JG && (JG = !1, XV.i.wX("requestEmoteWheelHoldOpen"))
+             yu && (yu = !1, Si.h.dS("requestEmoteWheelHoldOpen"))
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1428` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1176) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1428)

```diff
-           XV.i.wX("toggleFullCoordinateOverlay")
+           Si.h.dS("toggleFullCoordinateOverlay")
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1431` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1179) · [Before (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1431)

```diff
-           (0, cG.e)() || XV.i.wX("YKeyPressed")
+           (0, ku.e)() || Si.h.dS("YKeyPressed")
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1434` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1182) · [Before (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1434)

```diff
-           (0, cG.e)() || XV.i.wX("XKeyPressed")
+           (0, ku.e)() || Si.h.dS("XKeyPressed")
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1438-L1439` → after: `L1186-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1186-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1186-L1187) · [Before (L1438-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1438-L1439)

```diff
-           XV.i.wX("mouseState", {
-             MK: TG.b.DownFirePrimary,
+           Si.h.dS("mouseState", {
+             lv: ru.d.DownFirePrimary,
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1444-L1445` → after: `L1192-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1192-L1193) · [Before (L1444-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1444-L1445)

```diff
-           XV.i.wX("mouseState", {
-             MK: TG.b.DownFireSecondary,
+           Si.h.dS("mouseState", {
+             lv: ru.d.DownFireSecondary,
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1450-L1451` → after: `L1198-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1198-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1198-L1199) · [Before (L1450-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1450-L1451)

```diff
-           XV.i.wX("mouseState", {
-             MK: TG.b.TouchDownLong,
+           Si.h.dS("mouseState", {
+             lv: ru.d.TouchDownLong,
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1458` → after: `L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1206) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1458)

```diff
-           CG(!1), JG ? (JG = !1, (0, pG.e)() || XV.i.wX("requestEmoteWheelHoldOpen")) : XV.i.wX("requestEmoteWheelHoldRelease")
+           fu(!1), yu ? (yu = !1, (0, ju.e)() || Si.h.dS("requestEmoteWheelHoldOpen")) : Si.h.dS("requestEmoteWheelHoldRelease")
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1462-L1463` → after: `L1210-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1210-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1210-L1211) · [Before (L1462-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1462-L1463)

```diff
-           XV.i.wX("mouseState", {
-             MK: TG.b.UpFirePrimary,
+           Si.h.dS("mouseState", {
+             lv: ru.d.UpFirePrimary,
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1468-L1469` → after: `L1216-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1216-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1216-L1217) · [Before (L1468-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1468-L1469)

```diff
-           XV.i.wX("mouseState", {
-             MK: TG.b.UpFireSecondary,
+           Si.h.dS("mouseState", {
+             lv: ru.d.UpFireSecondary,
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1474-L1475` → after: `L1222-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1222-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1222-L1223) · [Before (L1474-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1474-L1475)

```diff
-           XV.i.wX("mouseState", {
-             MK: TG.b.UpFirePrimary,
+           Si.h.dS("mouseState", {
+             lv: ru.d.UpFirePrimary,
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1483-L1485` → after: `L1231-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1231-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1231-L1233) · [Before (L1483-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1483-L1485)

```diff
-       rG || (rG = !0, (0, mG.h)((VV => {
-         if ((0, iV.d)()) return;
-         const GV = (0, mG.f)(VV) ? "primary-fire" : VV.action;
+       ou || (ou = !0, (0, Hu.f)((ii => {
+         if ((0, Ri.b)()) return;
+         const ui = (0, Hu.c)(ii) ? "primary-fire" : ii.action;
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1495-L1503` → after: `L1243-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1243-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1243-L1251) · [Before (L1495-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1495-L1503)

```diff
-     var WG = FV(481),
-       vG = FV(1422),
-       SG = FV(116),
-       PG = FV(4341),
-       HG = FV(36),
-       nG = FV(44135),
-       xG = FV(44304),
-       sG = FV(1837),
-       NG = FV(4295);
+     var xu = Ui(476),
+       au = Ui(1329),
+       Au = Ui(121),
+       Mu = Ui(4578),
+       bu = Ui(45),
+       Ju = Ui(44098),
+       wu = Ui(44294),
+       Bu = Ui(1771),
+       pu = Ui(4528);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1508` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1256) · [Before (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1508)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.CodeCollab, (0, PV.n)(VV), (0, NG.h)(VV))
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.CodeCollab, (0, Ai.r)(ii), (0, pu.j)(ii))
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1511-L1512` → after: `L1259-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1259-L1260) · [Before (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1511-L1512)

```diff
-     var hG = FV(4360),
-       QG = FV(12816);
+     var iU = Ui(4597),
+       uU = Ui(13180);
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1518` → after: `L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1266) · [Before (L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1518)

```diff
-       return "inGame" === zV.e.get("gameState") && !(0, cG.e)()
+       return "inGame" === Li.c.get("gameState") && !(0, ku.e)()
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1522` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1270) · [Before (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1522)

```diff
-           (0, aG.K)(VV, "inventory", (0, qG.s)())
+           (0, nu.M)(ii, "inventory", (0, hu.m)())
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1525` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1273) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1525)

```diff
-           VF && kF() && (0, aG.N)(VV, WG.j.SHOP, !VF.shopIsEmpty(IV.b.get("shopInfo")))
+           UU && WU() && (0, nu.T)(ii, xu.r.SHOP, !UU.shopIsEmpty(Ii.e.get("shopInfo")))
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1529-L1532` → after: `L1277-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1277-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1277-L1280) · [Before (L1529-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1529-L1532)

```diff
-           kF() && (0, aG.Q)(VV, (0, hG.b)({
-             lobbyLeaderboardInfo: IV.b.get("lobbyLeaderboardInfo"),
-             lobbyManage: IV.b.get("lobbyManage")
-           }), null !== (GV = null === (FV = VF) || void 0 === FV ? void 0 : FV.getClientGameLeaderboardKey()) && void 0 !== GV ? GV : null)
+           WU() && (0, nu.W)(ii, (0, iU.c)({
+             lobbyLeaderboardInfo: Ii.e.get("lobbyLeaderboardInfo"),
+             lobbyManage: Ii.e.get("lobbyManage")
+           }), null !== (ui = null === (Ui = UU) || void 0 === Ui ? void 0 : Ui.getClientGameLeaderboardKey()) && void 0 !== ui ? ui : null)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1537` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1285) · [Before (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1537)

```diff
-           FV ? (0, aG.T)(VV, !0, FV) : (0, aG.K)(VV, "retentionFeatures", !(!IV.b.get("_tasks") && !IV.b.get("_availableLeaderboards")))
+           Ui ? (0, nu._)(ii, !0, Ui) : (0, nu.M)(ii, "retentionFeatures", !(!Ii.e.get("_tasks") && !Ii.e.get("_availableLeaderboards")))
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1539` → after: `L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1287) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1539)

```diff
-         OpenInviteLink: PG.g,
+         OpenInviteLink: Mu.c,
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1542` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1290) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1542)

```diff
-             const GV = (0, fV.g)(),
+             const ui = (0, mi.k)(),
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1544-L1546` → after: `L1292-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1292-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1292-L1294) · [Before (L1544-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1544-L1546)

```diff
-               kV = FV ? FV.Yq(FV.localId) : null;
-             (0, aG.U)(VV, null !== kV && (0, NG.e)((0, sG.b)()), (() => {
-               (0, NG.l)(kV, "key")
+               ei = Ui ? Ui.bY(Ui.localId) : null;
+             (0, nu.$)(ii, null !== ei && (0, pu.f)((0, Bu.b)()), (() => {
+               (0, pu.p)(ei, "key")
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1551` → after: `L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1299) · [Before (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1551)

```diff
-           XV.i.wX("showUi", !1)
+           Si.h.dS("showUi", !1)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1556` → after: `L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1304) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1556)

```diff
-           XV.i.wX("showUi", !0)
+           Si.h.dS("showUi", !0)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1561` → after: `L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1309) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1561)

```diff
-       GF || (GF = !0, FV.e(227).then((() => FV(65160))).then((VV => {
+       eU || (eU = !0, Ui.e(229).then((() => Ui(65220))).then((ii => {
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1565-L1567` → after: `L1313-L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1313-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1313-L1315) · [Before (L1565-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1565-L1567)

```diff
-       })), (0, nG.K)((VV => {
-         VV || !(0, nG.g)() || (0, SG.isMobile)() || !HG.j.getItem("disableFullscreen") || (0, aG.n)() || (vG.f.openEscMenu(), (0, xG.j)())
-       })), (0, mG.h)((VV => {
+       })), (0, Ju.L)((ii => {
+         ii || !(0, Ju.i)() || (0, Au.isMobile)() || !bu.i.getItem("disableFullscreen") || (0, nu.q)() || (au.h.openEscMenu(), (0, wu.f)())
+       })), (0, Hu.f)((ii => {
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1574` → after: `L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1322) · [Before (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1574)

```diff
-         (0, iV.d)() || (FV ? null === (lV = iF[GV]) || void 0 === lV || lV.call(iF, function(VV) {
+         (0, Ri.b)() || (Ui ? null === (Wi = mU[ui]) || void 0 === Wi || Wi.call(mU, function(ii) {
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1579` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1327) · [Before (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1579)

```diff
-               event: (0, QG.e)("inputAction")
+               event: (0, uU.b)("inputAction")
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1595-L1596` → after: `L1343-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1343-L1344) · [Before (L1595-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1595-L1596)

```diff
-       const kV = IV.b.get("_tasks");
-       null !== kV && void 0 !== kV && kV[GV] && IV.b.apply({
+       const ei = Ii.e.get("_tasks");
+       null !== ei && void 0 !== ei && ei[ui] && Ii.e.apply({
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1606` → after: `L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1354) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1606)

```diff
-     XV.i.subscribe("clientTaskProgress", (VV => {
+     Si.h.subscribe("clientTaskProgress", (ii => {
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1609` → after: `L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1357) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1609)

```diff
-     var yF = FV(786),
+     var vU = Ui(764),
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1611-L1615` → after: `L1359-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1359-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1359-L1363) · [Before (L1611-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1611-L1615)

```diff
-       dF = FV(1832),
-       XF = FV(2043),
-       MF = FV(42107);
-     var LF = FV(1863),
-       jF = FV(1628);
+       PU = Ui(1755),
+       DU = Ui(2013),
+       ZU = Ui(42208);
+     var XU = Ui(1803),
+       QU = Ui(1537);
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1619` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1367) · [Before (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1619)

```diff
-       XV.i.wX("clearUiRequests");
+       Si.h.dS("clearUiRequests");
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1626` → after: `L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1374) · [Before (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1626)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.CompleteTask, (0, PV.p)(VV))
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.CompleteTask, (0, Ai.t)(ii))
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1634-L1636` → after: `L1382-L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1382-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1382-L1384) · [Before (L1634-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1634-L1636)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.GeneralCookieSet, (0, PV.z)({
-           wy: FV,
-           oy: kV
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.GeneralCookieSet, (0, Ai.C)({
+           wG: Ui,
+           pG: ei
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1641` → after: `L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1389) · [Before (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1641)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.AchievementRequest, (0, PV.g)(JSON.stringify(VV)))
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.AchievementRequest, (0, Ai.g)(JSON.stringify(ii)))
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1649-L1652` → after: `L1397-L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1397-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1397-L1400) · [Before (L1649-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1649-L1652)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.UiRequestResp, (0, PV._)({
-           sf: FV,
-           Nf: kV,
-           zf: 5
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.UiRequestResp, (0, Ai.hb)({
+           zv: Ui,
+           Yv: ei,
+           dv: 5
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1661` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1409) · [Before (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1661)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.UiRequestResponded, (0, PV.W)({
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.UiRequestResponded, (0, Ai.eb)({
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1668` → after: `L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1416) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1668)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.CreatorPurchaseAnswer, (0, PV.s)(VV))
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.CreatorPurchaseAnswer, (0, Ai.v)(ii))
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1677` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1425) · [Before (L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1677)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.LeaderboardRequest, {
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.LeaderboardRequest, {
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1687-L1689` → after: `L1435-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1435-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1435-L1437) · [Before (L1687-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1687-L1689)

```diff
-       YF || (YF = !0, (0, cV.o)(SV.m, (VV => {
-         const GV = (0, HV.h)(SV.m, VV);
-         "string" === typeof GV && Promise.resolve().then((() => FV(5372))).then((VV => {
+       sU || (sU = !0, (0, ri.l)(ai.j, (ii => {
+         const ui = (0, Mi.h)(ai.j, ii);
+         "string" === typeof ui && Promise.resolve().then((() => Ui(5493))).then((ii => {
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1695-L1700` → after: `L1443-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1443-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1443-L1448) · [Before (L1695-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1695-L1700)

```diff
-       })), (0, cV.o)(SV.X, (VV => {
-         const GV = (0, HV.h)(SV.X, VV);
-         "number" === typeof GV && XV.i.wX("serverUpdating", Date.now() + GV, !0)
-       })), (0, cV.o)(SV.E, (VV => {
-         const GV = (0, HV.h)(SV.E, VV);
-         if ((0, HV.d)(GV)) {
+       })), (0, ri.l)(ai.db, (ii => {
+         const ui = (0, Mi.h)(ai.db, ii);
+         "number" === typeof ui && Si.h.dS("serverUpdating", Date.now() + ui, !0)
+       })), (0, ri.l)(ai.F, (ii => {
+         const ui = (0, Mi.h)(ai.F, ii);
+         if ((0, Mi.e)(ui)) {
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1702-L1703` → after: `L1450-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1450-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1450-L1451) · [Before (L1702-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1702-L1703)

```diff
-             rG: VV,
-             ZG: FV
+             qi: ii,
+             gi: Ui
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1707-L1708` → after: `L1455-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1455-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1455-L1456) · [Before (L1707-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1707-L1708)

```diff
-               rG: GV,
-               ZG: FV
+               qi: ui,
+               gi: Ui
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1710-L1712` → after: `L1458-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1458-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1458-L1460) · [Before (L1710-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1710-L1712)

```diff
-             const kV = null !== GV && void 0 !== GV ? GV : (0, sG.b)().gameNameWithVariation;
-             (0, yF.A)(kV) && ((0, MF.j)(), (0, dF.sb)((() => {
-               console.log("Received matchmaking order from game server to game", GV), (0, zV.j)("inGameReplay"), (0, XF.navigatePreserveSearch)((0, IF.b)(kV, null !== FV && void 0 !== FV ? FV : void 0))
+             const ei = null !== ui && void 0 !== ui ? ui : (0, Bu.b)().gameNameWithVariation;
+             (0, vU.D)(ei) && ((0, ZU.l)(), (0, PU.jb)((() => {
+               console.log("Received matchmaking order from game server to game", ui), (0, Li.h)("inGameReplay"), (0, DU.navigatePreserveSearch)((0, SU.b)(ei, null !== Ui && void 0 !== Ui ? Ui : void 0))
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1715-L1716` → after: `L1463-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1463-L1464) · [Before (L1715-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1715-L1716)

```diff
-             rG: "string" === typeof VV ? VV : null,
-             ZG: "string" === typeof FV ? FV : null
+             qi: "string" === typeof ii ? ii : null,
+             gi: "string" === typeof Ui ? Ui : null
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1719-L1722` → after: `L1467-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1467-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1467-L1470) · [Before (L1719-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1719-L1722)

```diff
-       })), (0, cV.o)(OV.zc.NewUiRequest, (VV => {
-         const GV = (0, HV.i)(VV);
-         (0, HV.d)(GV) && "number" === typeof GV.id && (0, HV.d)(GV.clientParameters) && function(VV, GV) {
-           XV.i.wX("newUiRequest", {
+       })), (0, ri.l)(Oi.Dc.NewUiRequest, (ii => {
+         const ui = (0, Mi.l)(ii);
+         (0, Mi.e)(ui) && "number" === typeof ui.id && (0, Mi.e)(ui.clientParameters) && function(ii, ui) {
+           Si.h.dS("newUiRequest", {
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1727-L1728` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1475-L1476) · [Before (L1727-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1727-L1728)

```diff
-       })), (0, cV.o)(SV.S, (VV => {
-         const GV = (0, HV.h)(SV.S, VV);
+       })), (0, ri.l)(ai.Z, (ii => {
+         const ui = (0, Mi.h)(ai.Z, ii);
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1730` → after: `L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1478) · [Before (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1730)

```diff
-           XV.i.wX("removeUiRequest", VV, !0);
+           Si.h.dS("removeUiRequest", ii, !0);
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1734-L1736` → after: `L1482-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1482-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1482-L1484) · [Before (L1734-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1734-L1736)

```diff
-       })), (0, cV.l)(eF), (0, cV.o)(OV.zc.UiRequestPopup, (VV => {
-         const GV = (0, HV.i)(VV);
-         if ((0, HV.d)(GV) && "number" === typeof GV.id && ("string" === typeof GV.text || (0, HV.d)(GV.text) && "string" === typeof GV.text.translationKey)) {
+       })), (0, ri.j)(YU), (0, ri.l)(Oi.Dc.UiRequestPopup, (ii => {
+         const ui = (0, Mi.l)(ii);
+         if ((0, Mi.e)(ui) && "number" === typeof ui.id && ("string" === typeof ui.text || (0, Mi.e)(ui.text) && "string" === typeof ui.text.translationKey)) {
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1745` → after: `L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1493) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1745)

```diff
-                   title: (0, jF.h)(lV.params, kV.gameBridge.latest("hiddenPlayerNames"))
+                   title: (0, QU.m)(Wi.params, ei.gameBridge.latest("hiddenPlayerNames"))
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1762-L1767` → after: `L1510-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1510-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1510-L1515) · [Before (L1762-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1762-L1767)

```diff
-       })), (0, cV.o)(OV.zc.TopRightHelper, (VV => {
-         const GV = (0, HV.i)(VV);
-         void 0 !== GV && XV.i.wX("TopRightHelper", GV, !0)
-       })), (0, cV.o)(OV.zc.TaskProgress, (VV => {
-         const GV = (0, HV.i)(VV);
-         (0, HV.d)(GV) && "string" === typeof GV.taskId && "number" === typeof GV.progress && KF({
+       })), (0, ri.l)(Oi.Dc.TopRightHelper, (ii => {
+         const ui = (0, Mi.l)(ii);
+         void 0 !== ui && Si.h.dS("TopRightHelper", ui, !0)
+       })), (0, ri.l)(Oi.Dc.TaskProgress, (ii => {
+         const ui = (0, Mi.l)(ii);
+         (0, Mi.e)(ui) && "string" === typeof ui.taskId && "number" === typeof ui.progress && IU({
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1773` → after: `L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1521) · [Before (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1773)

```diff
-     const oF = mV.h.yj / 2,
+     const tU = Vi.e.cD / 2,
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1784` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1532) · [Before (L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1784)

```diff
-         const VV = (0, fV.g)();
+         const ii = (0, mi.k)();
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1800` → after: `L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1548) · [Before (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1800)

```diff
-           const MV = FV.Af(lV, yV, XV);
+           const Pi = Ui.ov(Wi, Gi, Si);
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1806-L1807` → after: `L1554-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1554-L1555) · [Before (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1806-L1807)

```diff
-         const VV = (0, fV.g)();
-         return null !== VV && 0 !== (DV.w.playerFlags(VV.api.apiView, 0) & DV.ud.DropAhead)
+         const ii = (0, mi.k)();
+         return null !== ii && 0 !== (Hi.v.playerFlags(ii.api.apiView, 0) & Hi.yd.DropAhead)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1810-L1813` → after: `L1558-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1558-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1558-L1561) · [Before (L1810-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1810-L1813)

```diff
-     var TF = FV(42650),
-       cF = FV(44102),
-       pF = FV(10234),
-       aF = FV(44004);
+     var rU = Ui(42631),
+       kU = Ui(44070),
+       jU = Ui(10475),
+       nU = Ui(43981);
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1835` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1583) · [Before (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1835)

```diff
-       const fV = () => (FV = (0, MV.m)(FV, VV()), FV);
+       const mi = () => (Ui = (0, Pi.p)(Ui, ii()), Ui);
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1843-L1845` → after: `L1591-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1591-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1591-L1593) · [Before (L1843-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1843-L1845)

```diff
-           let FV = (0, AV.e)();
-           const KV = (0, lV.t)((() => {
-             const GV = (0, AV.e)();
+           let Ui = (0, qi.f)();
+           const li = (0, Wi.A)((() => {
+             const ui = (0, qi.f)();
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1856` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1604) · [Before (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1856)

```diff
-           const VV = TV.g.ids(),
+           const ii = gi.f.ids(),
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1861-L1863` → after: `L1609-L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1609-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1609-L1611) · [Before (L1861-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1861-L1863)

```diff
-               name: null !== (FV = TV.g.getName(lV)) && void 0 !== FV ? FV : null,
-               ranks: null !== (kV = TV.g.getSetting(lV, "ranks")) && void 0 !== kV ? kV : CF,
-               cosmetics: null !== (iV = (0, TV.h)(lV)) && void 0 !== iV ? iV : null
+               name: null !== (Ui = gi.f.getName(Wi)) && void 0 !== Ui ? Ui : null,
+               ranks: null !== (ei = gi.f.getSetting(Wi, "ranks")) && void 0 !== ei ? ei : fU,
+               cosmetics: null !== (Ri = (0, gi.i)(Wi)) && void 0 !== Ri ? Ri : null
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1869` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1617) · [Before (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1869)

```diff
-             localId: (0, AV.e)()
+             localId: (0, qi.f)()
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1877` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1625) · [Before (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1877)

```diff
-           for (const iV of TV.g.ids()) {
+           for (const Ri of gi.f.ids()) {
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1880-L1882` → after: `L1628-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1628-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1628-L1630) · [Before (L1880-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1880-L1882)

```diff
-               colour: null !== (GV = TV.g.getSetting(iV, "colorInLobbyLeaderboard")) && void 0 !== GV ? GV : null,
-               values: null !== (FV = TV.g.getSetting(iV, "lobbyLeaderboardValues")) && void 0 !== FV ? FV : null,
-               tags: null !== (kV = TV.g.getSetting(iV, "lobbyLeaderboardTags")) && void 0 !== kV ? kV : null
+               colour: null !== (ui = gi.f.getSetting(Ri, "colorInLobbyLeaderboard")) && void 0 !== ui ? ui : null,
+               values: null !== (Ui = gi.f.getSetting(Ri, "lobbyLeaderboardValues")) && void 0 !== Ui ? Ui : null,
+               tags: null !== (ei = gi.f.getSetting(Ri, "lobbyLeaderboardTags")) && void 0 !== ei ? ei : null
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1902` → after: `L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1650) · [Before (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1902)

```diff
-             const FV = (0, AV.e)();
+             const Ui = (0, qi.f)();
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1905-L1907` → after: `L1653-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1653-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1653-L1655) · [Before (L1905-L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1905-L1907)

```diff
-                 yi: GV,
-                 Ii: kV,
-                 di: iV
+                 mU: ui,
+                 lU: ei,
+                 GU: Ri
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1911-L1912` → after: `L1659-L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1659-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1659-L1660) · [Before (L1911-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1911-L1912)

```diff
-                 Ii: kV,
-                 di: iV
+                 lU: ei,
+                 GU: Ri
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1918-L1921` → after: `L1666-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1666-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1666-L1669) · [Before (L1918-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1918-L1921)

```diff
-     var uF = FV(5778),
-       rF = FV(2423),
-       ZF = FV(1257),
-       WF = FV(44188);
+     var cU = Ui(6083),
+       oU = Ui(2365),
+       FU = Ui(1198),
+       xU = Ui(44161);
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1924-L1925` → after: `L1672-L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1672-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1672-L1673) · [Before (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1924-L1925)

```diff
-     var PF = FV(39280),
-       HF = FV(42499);
+     var MU = Ui(39341),
+       bU = Ui(42478);
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1929` → after: `L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1677) · [Before (L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1929)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.ShopMenuChanged, (0, PV.R)(VV))
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.ShopMenuChanged, (0, Ai.Y)(ii))
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1938` → after: `L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1686) · [Before (L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1938)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.send(PV.e.ItemBought, {
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.send(Ai.e.ItemBought, {
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1941` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1689) · [Before (L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1941)

```diff
-           shopVersion: IV.b.get("_shopVersion"),
+           shopVersion: Ii.e.get("_shopVersion"),
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1950` → after: `L1698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1698) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1950)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.clientApi.sendMessageToServer(PF.e, {
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.clientApi.sendMessageToServer(MU.e, {
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1956` → after: `L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1704) · [Before (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1956)

```diff
-         null === (GV = (0, fV.g)()) || void 0 === GV || GV.clientApi.sendMessageToServer(HF.o, {
+         null === (ui = (0, mi.k)()) || void 0 === ui || ui.clientApi.sendMessageToServer(bU.j, {
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1962-L1963` → after: `L1710-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1710-L1711) · [Before (L1962-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1962-L1963)

```diff
-     var sF = FV(7735);
-     const NF = BG.w.LookFrozen | BG.w.ClicksSuppressed;
+     var BU = Ui(7912);
+     const pU = Vu.x.LookFrozen | Vu.x.ClicksSuppressed;
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1967-L1970` → after: `L1715-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1715-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1715-L1718) · [Before (L1967-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1967-L1970)

```diff
-       null !== (FV = (0, fV.g)()) && void 0 !== FV && FV.send(VV, GV) || console.warn(`[bloxd-wasm-client] message ${VV} not sent: no live game or the core's command ring is full`)
-     }(0, cV.o)(SV.$, (VV => {
-       const GV = (0, HV.h)(SV.$, VV);
-       void 0 !== GV && XV.i.wX("setDiscordReportKey", GV)
+       null !== (Ui = (0, mi.k)()) && void 0 !== Ui && Ui.send(ii, ui) || console.warn(`[bloxd-wasm-client] message ${ii} not sent: no live game or the core's command ring is full`)
+     }(0, ri.l)(ai.gb, (ii => {
+       const ui = (0, Mi.h)(ai.gb, ii);
+       void 0 !== ui && Si.h.dS("setDiscordReportKey", ui)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1974-L1975` → after: `L1722-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1722-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1722-L1723) · [Before (L1974-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1974-L1975)

```diff
-         zF(PV.e.IgnoreUser, (0, PV.A)({
-           Ff: VV
+         LU(Ai.e.IgnoreUser, (0, Ai.G)({
+           uI: ii
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1986-L1988` → after: `L1734-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1734-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1734-L1736) · [Before (L1986-L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1986-L1988)

```diff
-         zF(PV.e.UserReport, (0, PV.hb)({
-           GK: GV,
-           FK: FV,
+         LU(Ai.e.UserReport, (0, Ai.pb)({
+           xv: ui,
+           av: Ui,
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1990-L1991` → after: `L1738-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1738-L1739) · [Before (L1990-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1990-L1991)

```diff
-           Bf: lV,
-           kK: kV
+           GI: Wi,
+           Av: ei
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2000-L2002` → after: `L1748-L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1748-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1748-L1750) · [Before (L2000-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2000-L2002)

```diff
-         zF(PV.e.UserReport, (0, PV.hb)({
-           GK: "",
-           FK: GV,
+         LU(Ai.e.UserReport, (0, Ai.pb)({
+           xv: "",
+           av: ui,
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2004-L2005` → after: `L1752-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1752-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1752-L1753) · [Before (L2004-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2004-L2005)

```diff
-           Bf: kV,
-           kK: []
+           GI: ei,
+           Av: []
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2009` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1757) · [Before (L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2009)

```diff
-         zF(PV.e.ReqDiscordReportKey, (0, PV.M)(VV))
+         LU(Ai.e.ReqDiscordReportKey, (0, Ai.S)(ii))
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2017` → after: `L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1765) · [Before (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2017)

```diff
-         "customGame" === GV ? zF(PV.e.CustomGameReport, (0, PV.v)({
+         "customGame" === ui ? LU(Ai.e.CustomGameReport, (0, Ai.z)({
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2019-L2020` → after: `L1767-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1767-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1767-L1768) · [Before (L2019-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2019-L2020)

```diff
-           Bf: kV
-         })) : zF(PV.e.LobbyReport, (0, PV.D)({
+           GI: ei
+         })) : LU(Ai.e.LobbyReport, (0, Ai.K)({
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2022` → after: `L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1770) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2022)

```diff
-           Bf: kV
+           GI: ei
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2026` → after: `L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1774) · [Before (L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2026)

```diff
-         zF(PV.e.UpdateMyCosmetic, (0, PV.db)(VV))
+         LU(Ai.e.UpdateMyCosmetic, (0, Ai.nb)(ii))
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2029` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1777) · [Before (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2029)

```diff
-         !VV || DG ? (0, sF.l)(NF, VV ? NF : 0) : XV.i.wX("requestEmoteWheelHoldRelease")
+         !ii || Eu ? (0, BU.g)(pU, ii ? pU : 0) : Si.h.dS("requestEmoteWheelHoldRelease")
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2032-L2033` → after: `L1780-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1780-L1781) · [Before (L2032-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2032-L2033)

```diff
-     var hF = FV(44310),
-       QF = FV(9799);
+     var ie = Ui(44303),
+       ue = Ui(10003);
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2043` → after: `L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1791) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2043)

```diff
-           const kV = (0, fV.g)();
+           const ei = (0, mi.k)();
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2077` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1825) · [Before (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2077)

```diff
-           }((VV => DV.w.viewProj(KV.apiView, 0, VV)), GV, FV, Vk), 128, Gk, Fk) ? {
+           }((ii => Hi.v.viewProj(li.apiView, 0, ii)), ui, Ui, Ue), 128, ee, Re) ? {
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2087` → after: `L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1835) · [Before (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2087)

```diff
-           null === (GV = (0, fV.g)()) || void 0 === GV || GV.setBlockHighlight(VV)
+           null === (ui = (0, mi.k)()) || void 0 === ui || ui.setBlockHighlight(ii)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2090-L2095` → after: `L1838-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1838-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1838-L1843) · [Before (L2090-L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2090-L2095)

```diff
-     var lk = FV(2657),
-       fk = FV(44312),
-       Kk = FV(44163),
-       yk = FV(44326),
-       Ik = FV(2822),
-       dk = FV(971);
+     var le = Ui(2622),
+       Ge = Ui(44188),
+       Ie = Ui(44143),
+       ve = Ui(44311),
+       Se = Ui(2789),
+       Pe = Ui(952);
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2118` → after: `L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1866) · [Before (L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2118)

```diff
-       return ek && (0, fk.e)()
+       return Ye && (0, Ge.i)()
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2126` → after: `L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1874) · [Before (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2126)

```diff
-           if (null !== FV) ck(null !== (GV = FV.icon) && void 0 !== GV ? GV : FV.name, Xk)
+           if (null !== Ui) re(null !== (ui = Ui.icon) && void 0 !== ui ? ui : Ui.name, De)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2128` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1876) · [Before (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2128)

```diff
-         for (const VV of [...DV.N, ...Rk]) ck(VV, Mk);
+         for (const ii of [...Hi.L, ...ze]) re(ii, Ze);
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2145` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1893) · [Before (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2145)

```diff
-       !Yk || gk || null !== qk || 0 === Ok.length || tk >= jk || (qk = (0, dk.d)((() => {
+       !se || de || null !== qe || 0 === te.length || Te >= Qe || (qe = (0, Pe.f)((() => {
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2150-L2151` → after: `L1898-L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1898-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1898-L1899) · [Before (L2150-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2150-L2151)

```diff
-           if (await (0, fk.i)(), !Yk) return void GV.asked.delete(VV);
-           if (!(0, fk.e)()) return void(gk = !0);
+           if (await (0, Ge.t)(), !se) return void ui.asked.delete(ii);
+           if (!(0, Ge.i)()) return void(de = !0);
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2153` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1901) · [Before (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2153)

```diff
-             fV = null !== (FV = null === (iV = document.querySelector(GV.icon)) || void 0 === iV ? void 0 : iV.getBoundingClientRect().width) && void 0 !== FV ? FV : 0,
+             mi = null !== (Ui = null === (Ri = document.querySelector(ui.icon)) || void 0 === Ri ? void 0 : Ri.getBoundingClientRect().width) && void 0 !== Ui ? Ui : 0,
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2155` → after: `L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1903) · [Before (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2155)

```diff
-             yV = Math.round((fV > 0 ? fV : GV.fallbackRem * KV) * lV);
+             Gi = Math.round((mi > 0 ? mi : ui.fallbackRem * li) * Wi);
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2160` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1908) · [Before (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2160)

```diff
-               lineWidth: (0, Ik.e)(lV)
+               lineWidth: (0, Se.b)(Wi)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2172-L2173` → after: `L1920-L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1920-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1920-L1921) · [Before (L2172-L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2172-L2173)

```diff
-     var Bk = FV(9784),
-       mk = FV(7916);
+     var ne = Ui(9990),
+       Ve = Ui(8158);
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2175` → after: `L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1923) · [Before (L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2175)

```diff
-       Ck = new Set(mk.e);
+       Ee = new Set(Ve.d);
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2180-L2182` → after: `L1928-L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1928-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1928-L1930) · [Before (L2180-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2180-L2182)

```diff
-     var Jk = FV(44330),
-       Ek = FV(6317),
-       uk = FV(6319);
+     var Ne = Ui(44318),
+       ye = Ui(6599),
+       Ke = Ui(6602);
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2187-L2189` → after: `L1935-L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1935-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1935-L1937) · [Before (L2187-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2187-L2189)

```diff
-       const GV = VV.startsWith(uk.l),
-         FV = VV.startsWith(uk.n),
-         [kV, iV = kV, lV = kV] = (GV ? VV.slice(uk.l.length) : FV ? VV.slice(uk.n.length) : VV).split(uk.i);
+       const ui = ii.startsWith(Ke.i),
+         Ui = ii.startsWith(Ke.k),
+         [ei, Ri = ei, Wi = ei] = (ui ? ii.slice(Ke.i.length) : Ui ? ii.slice(Ke.k.length) : ii).split(Ke.g);
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2200` → after: `L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1948) · [Before (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2200)

```diff
-       const GV = null === rk ? void 0 : (0, Ek.b)(VV),
+       const ui = null === ce ? void 0 : (0, ye.c)(ii),
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2204-L2205` → after: `L1952-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1952-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1952-L1953) · [Before (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2204-L2205)

```diff
-     var Sk = FV(6310),
-       Pk = FV(13317);
+     var ae = Ui(6591),
+       Ae = Ui(13623);
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2211` → after: `L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1959) · [Before (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2211)

```diff
-       return null !== (GV = null === (FV = nk) || void 0 === FV ? void 0 : FV.drawnBlockModelIconUrl(VV)) && void 0 !== GV ? GV : null
+       return null !== (ui = null === (Ui = be) || void 0 === Ui ? void 0 : Ui.drawnBlockModelIconUrl(ii)) && void 0 !== ui ? ui : null
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2213-L2215` → after: `L1961-L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L1961-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L1961-L1962) · [Before (L2213-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2213-L2215)

```diff
-     var sk = FV(41607),
-       Nk = FV(41630);
-     const zk = "item:";
+     var we = Ui(44094),
+       Be = Ui(44195);
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2224-L2226` → after: `L2005-L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2005-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2005-L2007) · [Before (L2224-L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2224-L2226)

```diff
-       return Fi || (Fi = !0, (Hk ??= FV.e(3).then((() => FV(65179))).then((VV => (nk = VV, !0)), (VV => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", VV), !1))), Hk).then((VV => {
-         VV && (0, lk.c)()
-       }))), Qk ??= Promise.all([(0, Sk.f)(), (Zk ??= FV.e(0).then((() => FV(65174))).then((VV => {
+       return vR || (vR = !0, (Me ??= Ui.e(3).then((() => Ui(65235))).then((ii => (be = ii, !0)), (ii => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", ii), !1))), Me).then((ii => {
+         ii && (0, le.d)()
+       }))), IR ??= Promise.all([(0, ae.h)(), (oe ??= Ui.e(0).then((() => Ui(65233))).then((ii => {
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2233-L2234` → after: `L2014-L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2014-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2014-L2015) · [Before (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2233-L2234)

```diff
-           codes: (0, uk.F)(GV, kV + 1),
-           pool: FV.split(uk.w).map(Wk)
+           codes: (0, Ke.y)(ui, ei + 1),
+           pool: Ui.split(Ke.r).map(Fe)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2238` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2019) · [Before (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2238)

```diff
-       })), Zk), (0, Nk.f)(), FV.e(287).then((() => FV(39271)))]).then((VV => {
+       })), oe), (0, WR.e)(), Ui.e(288).then((() => Ui(39328)))]).then((ii => {
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2240` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2021) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2240)

```diff
-         GV.followBundledTextures(), bk = GV, hk = FV, (0, lk.c)()
+         ui.followBundledTextures(), lR = ui, GR = Ui, (0, le.d)()
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2248` → after: `L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2029) · [Before (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2248)

```diff
-       return null !== (GV = null === (FV = (0, sk.g)()) || void 0 === FV ? void 0 : FV.textureUrl(VV)) && void 0 !== GV ? GV : bk.itemSpriteUrl(VV)
+       return null !== (ui = null === (Ui = (0, RR.k)()) || void 0 === Ui ? void 0 : Ui.textureUrl(ii)) && void 0 !== ui ? ui : lR.itemSpriteUrl(ii)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2253` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2034) · [Before (L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2253)

```diff
-       return null !== (GV = null === (FV = (0, sk.g)()) || void 0 === FV ? void 0 : FV.textureUrl(VV)) && void 0 !== GV ? GV : bk.blockTextureUrl(VV)
+       return null !== (ui = null === (Ui = (0, RR.k)()) || void 0 === Ui ? void 0 : Ui.textureUrl(ii)) && void 0 !== ui ? ui : null
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2258` → after: `L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2039) · [Before (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2258)

```diff
-       return null !== (GV = (0, Sk.c)(VV)) && void 0 !== GV ? GV : VV
+       return null !== (ui = DR(ii)) && void 0 !== ui ? ui : lR.blockTextureUrl(ii)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2262` → after: `L2043-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2043-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2043-L2048) · [Before (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2262)

```diff
-       const GV = (0, sk.g)();
+       var ui;
+       return null !== (ui = (0, ae.e)(ii)) && void 0 !== ui ? ui : ii
+     }
+ 
+     function QR(ii) {
+       const ui = (0, RR.k)();
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2265` → after: `L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2051) · [Before (L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2265)

```diff
-         return null !== (GV = null === (FV = nk) || void 0 === FV ? void 0 : FV.blockModelIconModels(VV)) && void 0 !== GV ? GV : [VV]
+         return null !== (ui = null === (Ui = be) || void 0 === Ui ? void 0 : Ui.blockModelIconModels(ii)) && void 0 !== ui ? ui : [ii]
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2275` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2056) · [Before (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2275)

```diff
-       return void 0 !== (0, Ek.b)(VV) ? VV : /^[1-9][0-9]*$/.test(VV) ? (0, Ek.f)(Number(VV)) : void 0
+       return void 0 !== (0, ye.c)(ii) ? ii : /^[1-9][0-9]*$/.test(ii) ? (0, ye.d)(Number(ii)) : void 0
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2282-L2283` → after: `L2063-L2064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2063-L2064) · [Before (L2282-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2282-L2283)

```diff
-         const GV = (0, Sk.c)(VV.slice(5));
-         return null !== (FV = void 0 === GV ? null : ii(GV)) && void 0 !== FV ? FV : bk.notFoundUrl()
+         const ui = (0, ae.e)(ii.slice(5));
+         return null !== (Ui = void 0 === ui ? null : PR(ui)) && void 0 !== Ui ? Ui : lR.notFoundUrl()
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2285` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2066) · [Before (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2285)

```diff
-       return null !== (GV = bk.particleUrl(VV)) && void 0 !== GV ? GV : bk.notFoundUrl()
+       return null !== (ui = lR.particleUrl(ii)) && void 0 !== ui ? ui : lR.notFoundUrl()
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2293` → after: `L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2074) · [Before (L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2293)

```diff
-       return kV ? "PaneBlock" : "StairsBlock" === VV ? VV : FV ? "SlabBlock" : "CubeBlock"
+       return ei ? "PaneBlock" : "StairsBlock" === ii ? ii : Ui ? "SlabBlock" : "CubeBlock"
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2304` → after: `L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2085) · [Before (L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2304)

```diff
-           const fV = null !== (GV = Ii(kV)) && void 0 !== GV ? GV : kV,
+           const Wi = null !== (ui = zR(Ui)) && void 0 !== ui ? ui : Ui,
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2310` → after: `L2091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2091) · [Before (L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2310)

```diff
-             IV = (0, Ek.b)(fV),
+             Gi = (0, ye.c)(Wi),
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2313-L2317` → after: `L2094-L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2094-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2094-L2096) · [Before (L2313-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2313-L2317)

```diff
-           const XV = [yV.top, yV.left, yV.right].some((VV => null === li(VV))),
-             MV = XV ? await (Vi ??= FV.e(9).then((() => FV(39539))).then((VV => (Gi && (Gi = !1, (0, lk.c)()), {
-               rotated: VV.rotatedBlockTextures,
-               animated: VV.animatedBlockTextures
-             })), (VV => (Vi = null, Gi = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", VV), null))), Vi) : null;
+           const vi = await eR(),
+             Si = [li.top, li.left, li.right].some((ii => null === ZR(ii))),
+             Pi = Si ? await UR() : null;
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2319-L2322` → after: `L2098-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2098-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2098-L2111) · [Before (L2319-L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2319-L2322)

```diff
-           const LV = {
-               top: yi(yV.top, MV),
-               left: yi(yV.left, MV),
-               right: yi(yV.right, MV),
+           const Di = ii => {
+               var ui;
+               const Ui = DR(ii);
+               if (null !== Ui) return Ui;
+               const ei = function(ii, ui) {
+                 var Ui, ei, Ri;
+                 return null !== (Ui = null !== (ei = null !== (Ri = ZR(ii)) && void 0 !== Ri ? Ri : null === ui || void 0 === ui ? void 0 : ui.rotated[ii]) && void 0 !== ei ? ei : null === ui || void 0 === ui ? void 0 : ui.animated[ii]) && void 0 !== Ui ? Ui : lR.notFoundUrl()
+               }(ii, Pi);
+               return null !== (ui = null === vi || void 0 === vi ? void 0 : vi.cell(ii, ei)) && void 0 !== ui ? ui : ei
+             },
+             Zi = {
+               top: Di(li.top),
+               left: Di(li.left),
+               right: Di(li.right),
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2325-L2327` → after: `L2114-L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2114-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2114-L2116) · [Before (L2325-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2325-L2327)

```diff
-             jV = (0, sk.f)(),
-             RV = 0 === jV ? fV : `${fV}#${jV}`;
-           return (await (0, Pk.e)()).drawBlockIconUrl(RV, iV, lV, (() => LV))
+             Xi = (0, RR.i)(),
+             Qi = 0 === Xi ? Wi : `${Wi}#${Xi}`;
+           return (await (0, Ae.d)()).drawBlockIconUrl(Qi, ei, Ri, (() => Zi))
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2336` → after: `L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2125) · [Before (L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2336)

```diff
-             url: null !== (FV = null !== (iV = null === (lV = (0, sk.g)()) || void 0 === lV ? void 0 : lV.textureUrl(VV)) && void 0 !== iV ? iV : bk.ingameIconUrl(VV)) && void 0 !== FV ? FV : bk.notFoundUrl()
+             url: null !== (Ui = null !== (Ri = null === (Wi = (0, RR.k)()) || void 0 === Wi ? void 0 : Wi.textureUrl(ii)) && void 0 !== Ri ? Ri : lR.ingameIconUrl(ii)) && void 0 !== Ui ? Ui : lR.notFoundUrl()
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2342-L2344` → after: `L2131-L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2131-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2131-L2133) · [Before (L2342-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2342-L2344)

```diff
-           if (0 === (0, Ek.i)()) return (0, Jk.b)(), kV.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(VV);
-           const fV = null !== (GV = Ii(VV)) && void 0 !== GV ? GV : VV,
-             KV = (0, Ek.b)(fV),
+           if (0 === (0, ye.h)()) return (0, Ne.d)(), ei.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ii);
+           const mi = null !== (ui = zR(ii)) && void 0 !== ui ? ui : ii,
+             li = (0, ye.c)(mi),
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2351` → after: `L2140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2140) · [Before (L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2351)

```diff
-             return null !== (GV = ii(fi(VV))) && void 0 !== GV ? GV : bk.notFoundUrl()
+             return null !== (ui = PR(XR(ii))) && void 0 !== ui ? ui : lR.notFoundUrl()
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2364` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2153) · [Before (L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2364)

```diff
-           if (void 0 !== KV && "GrayscaleArmour" === hk.itemTypeOf(KV) || Object.hasOwn(Bk.b, fV)) {
+           if (void 0 !== li && "GrayscaleArmour" === GR.itemTypeOf(li) || Object.hasOwn(ne.d, mi)) {
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2366` → after: `L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2155) · [Before (L2366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2366)

```diff
-             const GV = null !== (dV = (0, Bk.d)(VV)) && void 0 !== dV ? dV : (0, Bk.d)(fV);
+             const ui = null !== (vi = (0, ne.f)(ii)) && void 0 !== vi ? vi : (0, ne.f)(mi);
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2390` → after: `L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2179) · [Before (L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2390)

```diff
-           setChunkAddDistance: Kk.m,
+           setChunkAddDistance: Ie.l,
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2397-L2398` → after: `L2186-L2187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2186-L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2186-L2187) · [Before (L2397-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2397-L2398)

```diff
-           bq: Kk.e,
-           drawCallStats: yk.j,
+           lT: Ie.e,
+           drawCallStats: ve.g,
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2401` → after: `L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2190) · [Before (L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2401)

```diff
-       }), (0, lk.c)(), ki(), (0, SG.isWebKit)() || (0, fk.i)(), ek || (ek = !0, XV.i.subscribe("gameJoined", (() => {
+       }), (0, le.d)(), SR(), (0, Au.isWebKit)() || (0, Ge.t)(), Ye || (Ye = !0, Si.h.subscribe("gameJoined", (() => {
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2409` → after: `L2198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2198) · [Before (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2409)

```diff
-       })), XV.i.subscribe("gamePlayable", (() => {
+       })), Si.h.subscribe("gamePlayable", (() => {
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2415-L2416` → after: `L2204-L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2204-L2205) · [Before (L2415-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2415-L2416)

```diff
-     var Ri = FV(460),
-       ei = FV(44338);
+     var TR = Ui(442),
+       qR = Ui(44325);
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2423` → after: `L2212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2212) · [Before (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2423)

```diff
-       return null === VV.amount || 1 === VV.amount ? VV.name : `${VV.amount} ${VV.name}`
+       return null === ii.amount || 1 === ii.amount ? ii.name : `${ii.amount} ${ii.name}`
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2425` → after: `L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2214) · [Before (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2425)

```diff
-     var wi = FV(44008);
+     var rR = Ui(43984);
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2438-L2440` → after: `L2227-L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2227-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2227-L2229) · [Before (L2438-L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2438-L2440)

```diff
-         null !== VV.game && GV.push(`Game: ${VV.game}.`);
-         const FV = null === VV.health ? "" : `, health ${Math.round(VV.health)}${null===VV.maxHealth?"":` of ${Math.round(VV.maxHealth)}`}`;
-         GV.push(`The player (the creator) stands at ${gi(VV.position)}${FV}, ${VV.creative?"in":"not in"} creative mode.`);
+         null !== ii.game && ui.push(`Game: ${ii.game}.`);
+         const Ui = null === ii.health ? "" : `, health ${Math.round(ii.health)}${null===ii.maxHealth?"":` of ${Math.round(ii.maxHealth)}`}`;
+         ui.push(`The player (the creator) stands at ${hR(ii.position)}${Ui}, ${ii.creative?"in":"not in"} creative mode.`);
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2442-L2444` → after: `L2231-L2233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2231-L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2231-L2233) · [Before (L2442-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2442-L2444)

```diff
-         GV.push(kV ? `Holding (slot ${VV.heldSlot}): ${Yi(kV)}.` : `Holding nothing (slot ${VV.heldSlot} is empty).`);
-         const iV = VV.slots.flatMap(((VV, GV) => VV ? [`slot ${GV}: ${Yi(VV)}`] : []));
-         GV.push(iV.length > 0 ? `Inventory: ${iV.join(", ")}.` : "Inventory: empty.");
+         ui.push(ei ? `Holding (slot ${ii.heldSlot}): ${gR(ei)}.` : `Holding nothing (slot ${ii.heldSlot} is empty).`);
+         const Ri = ii.slots.flatMap(((ii, ui) => ii ? [`slot ${ui}: ${gR(ii)}`] : []));
+         ui.push(Ri.length > 0 ? `Inventory: ${Ri.join(", ")}.` : "Inventory: empty.");
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2451` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2240) · [Before (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2451)

```diff
-             const FV = "player" === VV.kind ? `player "${VV.name||"?"}"` : VV.name && VV.name !== VV.kind ? `${VV.kind} "${VV.name}"` : VV.kind,
+             const Ui = "player" === ii.kind ? `player "${ii.name||"?"}"` : ii.name && ii.name !== ii.kind ? `${ii.kind} "${ii.name}"` : ii.kind,
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2453` → after: `L2242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2242) · [Before (L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2453)

```diff
-             GV.push(`- ${FV} at ${gi(VV.position)}, ${kV} block${1===kV?"":"s"} away`)
+             ui.push(`- ${Ui} at ${hR(ii.position)}, ${ei} block${1===ei?"":"s"} away`)
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2455` → after: `L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2244) · [Before (L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2455)

```diff
-           fV.length > 20 && GV.push(`- and ${fV.length-20} more further away`)
+           mi.length > 20 && ui.push(`- and ${mi.length-20} more further away`)
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2457` → after: `L2246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2246) · [Before (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2457)

```diff
-         return VV.droppedItems > 0 && GV.push(`${VV.droppedItems} dropped item${1===VV.droppedItems?" is":"s are"} on the ground nearby.`), GV.join("\n")
+         return ii.droppedItems > 0 && ui.push(`${ii.droppedItems} dropped item${1===ii.droppedItems?" is":"s are"} on the ground nearby.`), ui.join("\n")
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2459` → after: `L2248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2248) · [Before (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2459)

```diff
-         game: null !== (GV = (0, sG.b)().gameNameWithVariation) && void 0 !== GV ? GV : null,
+         game: null !== (ui = (0, Bu.b)().gameNameWithVariation) && void 0 !== ui ? ui : null,
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2461-L2463` → after: `L2250-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2250-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2250-L2252) · [Before (L2461-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2461-L2463)

```diff
-         health: null !== (FV = IV.b.get("_health")) && void 0 !== FV ? FV : null,
-         maxHealth: null !== (kV = IV.b.get("_totalMaxHealth")) && void 0 !== kV ? kV : null,
-         creative: !0 === IV.b.get("creative"),
+         health: null !== (Ui = Ii.e.get("_health")) && void 0 !== Ui ? Ui : null,
+         maxHealth: null !== (ei = Ii.e.get("_totalMaxHealth")) && void 0 !== ei ? ei : null,
+         creative: !0 === Ii.e.get("creative"),
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2481-L2482` → after: `L2270-L2271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2270-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2270-L2271) · [Before (L2481-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2481-L2482)

```diff
-           const VV = GV.Yq(GV.localId);
-           return null !== VV && void 0 !== VV && VV.every(Number.isFinite) ? VV : null
+           const ii = ui.bY(ui.localId);
+           return null !== ii && void 0 !== ii && ii.every(Number.isFinite) ? ii : null
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2484` → after: `L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2273) · [Before (L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2484)

```diff
-         chunkBlocks: VV => FV.isLoaded(VV[0], VV[1], VV[2]) ? (VV, GV, kV) => FV.Af(VV, GV, kV) : null,
+         chunkBlocks: ii => Ui.isLoaded(ii[0], ii[1], ii[2]) ? (ii, ui, ei) => Ui.ov(ii, ui, ei) : null,
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2500-L2502` → after: `L2289-L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2289-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2289-L2291) · [Before (L2500-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2500-L2502)

```diff
-             if (null === lV || GV.isLocal(fV) || KV >>> DV.e !== DV.t.Lifeform) continue;
-             const yV = GV.Yq(fV),
-               IV = Ri.g[KV & DV.h];
+             if (null === Wi || ui.isLocal(mi) || li >>> Hi.b !== Hi.r.Lifeform) continue;
+             const Gi = ui.bY(mi),
+               Ii = TR.f[li & Hi.f];
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2505` → after: `L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2294) · [Before (L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2505)

```diff
-               name: null !== (kV = VV.clientApi.getEntityName(lV)) && void 0 !== kV ? kV : null,
+               name: null !== (ei = ii.clientApi.getEntityName(Wi)) && void 0 !== ei ? ei : null,
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2513` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2302) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2513)

```diff
-           for (let FV = 0; FV < GV.idStr.length; FV++) null !== GV.idStr[FV] && GV.kinds[FV] >>> DV.e === DV.t.Item && VV++;
+           for (let Ui = 0; Ui < ui.idStr.length; Ui++) null !== ui.idStr[Ui] && ui.kinds[Ui] >>> Hi.b === Hi.r.Item && ii++;
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2523-L2524` → after: `L2312-L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2312-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2312-L2313) · [Before (L2523-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2523-L2524)

```diff
-           const kV = mV.h.UX,
-             iV = (0, ei.i)(null !== GV && void 0 !== GV ? GV : FV, kV),
+           const ei = Vi.e.HS,
+             Ri = (0, qR.e)(null !== ui && void 0 !== ui ? ui : Ui, ei),
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2526` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2315) · [Before (L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2526)

```diff
-           return lV ? (0, ei.d)(iV, kV, ((GV, FV, kV) => {
+           return Wi ? (0, qR.b)(Ri, ei, ((ui, Ui, ei) => {
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2529-L2531` → after: `L2318-L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2318-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2318-L2320) · [Before (L2529-L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2529-L2531)

```diff
-           }), FV) : `The chunk from ${iV.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${FV.map(Math.floor).join(" ")}.`
-         }(Oi((0, fV.g)()), VV)),
-         worldCodeAiGameState: () => Promise.resolve(oi(Oi((0, fV.g)())))
+           }), Ui) : `The chunk from ${Ri.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Ui.map(Math.floor).join(" ")}.`
+         }(jR((0, mi.k)()), ii)),
+         worldCodeAiGameState: () => Promise.resolve(kR(jR((0, mi.k)())))
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2540` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2329) · [Before (L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2540)

```diff
-             return null !== (GV = null === (FV = VV.runtime()) || void 0 === FV ? void 0 : FV.currentViewer) && void 0 !== GV ? GV : null
+             return null !== (ui = null === (Ui = ii.runtime()) || void 0 === Ui ? void 0 : Ui.currentViewer) && void 0 !== ui ? ui : null
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2562` → after: `L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2351) · [Before (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2562)

```diff
-             GV && FV && GV.seek(Math.max(0, Math.min(FV.totalTicks - 1, FV.PX + VV * tV.Jd)))
+             ui && Ui && ui.seek(Math.max(0, Math.min(Ui.totalTicks - 1, Ui.xS + ii * ti._d)))
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2568-L2569` → after: `L2357-L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2357-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2357-L2358) · [Before (L2568-L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2568-L2569)

```diff
-                 FV = null !== (VV = null === GV || void 0 === GV ? void 0 : GV.view) && void 0 !== VV ? VV : null;
-               return null === GV || null === FV || FV.state === tV.yd.None ? (KV = null, null) : (KV = (0, MV.m)(KV, {
+                 Ui = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.view) && void 0 !== ii ? ii : null;
+               return null === ui || null === Ui || Ui.state === ti.Jd.None ? (li = null, null) : (li = (0, Pi.p)(li, {
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2571` → after: `L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2360) · [Before (L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2571)

```diff
-                 PX: FV.PX,
+                 xS: Ui.xS,
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2573-L2574` → after: `L2362-L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2362-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2362-L2363) · [Before (L2573-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2573-L2574)

```diff
-                 qM: tV.Jd,
-                 playing: FV.state === tV.yd.Playing,
+                 ZP: ti._d,
+                 playing: Ui.state === ti.Jd.Playing,
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2583-L2584` → after: `L2372-L2373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2372-L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2372-L2373) · [Before (L2583-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2583-L2584)

```diff
-                 FV = null !== (VV = null === GV || void 0 === GV ? void 0 : GV.view) && void 0 !== VV ? VV : null;
-               return null === GV || null === FV || FV.state === tV.yd.None ? (yV = null, null) : (yV = (0, MV.m)(yV, {
+                 Ui = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.view) && void 0 !== ii ? ii : null;
+               return null === ui || null === Ui || Ui.state === ti.Jd.None ? (Gi = null, null) : (Gi = (0, Pi.p)(Gi, {
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2594` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2383) · [Before (L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2594)

```diff
-               return null !== (GV = null === (FV = VV.runtime()) || void 0 === FV ? void 0 : FV.recorder.current) && void 0 !== GV ? GV : aF.c.states.replayRecorder.current()
+               return null !== (ui = null === (Ui = ii.runtime()) || void 0 === Ui ? void 0 : Ui.recorder.current) && void 0 !== ui ? ui : nU.b.states.replayRecorder.current()
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2597-L2599` → after: `L2386-L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2386-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2386-L2388) · [Before (L2597-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2597-L2599)

```diff
-               current: cF.e,
-               watch: VV => (0, XV.m)("replayViewer|videoExportChanged", (() => {
-                 VV((0, cF.e)())
+               current: kU.c,
+               watch: ii => (0, Si.k)("replayViewer|videoExportChanged", (() => {
+                 ii((0, kU.c)())
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2612` → after: `L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2401) · [Before (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2612)

```diff
-             !0 === (null === (kV = fV()) || void 0 === kV ? void 0 : kV.isOpen) && Promise.all([FV.e(134), FV.e(92)]).then((() => FV(65167))).then((FV => {
+             !0 === (null === (ei = mi()) || void 0 === ei ? void 0 : ei.isOpen) && Promise.all([Ui.e(138), Ui.e(93)]).then((() => Ui(65224))).then((Ui => {
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2620` → after: `L2409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2409) · [Before (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2620)

```diff
-                   return null !== (GV = null === (FV = VV.canvas) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : null
+                   return null !== (ui = null === (Ui = ii.canvas) || void 0 === Ui ? void 0 : Ui.call(ii)) && void 0 !== ui ? ui : null
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2636` → after: `L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2425) · [Before (L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2636)

```diff
-               if ((0, cF.e)()) return;
+               if ((0, kU.c)()) return;
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2647` → after: `L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2436) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2647)

```diff
-                   null !== GV && void 0 !== GV && GV.view && GV.setSpeed((0, TF.l)(GV.view.speed, "replaySpeedUp" === VV ? "up" : "down"));
+                   null !== ui && void 0 !== ui && ui.view && ui.setSpeed((0, rU.g)(ui.view.speed, "replaySpeedUp" === ii ? "up" : "down"));
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2655` → after: `L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2444) · [Before (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2655)

```diff
-               (0, cF.e)() || (VV ? null === (GV = fV()) || void 0 === GV || GV.play() : null === (FV = fV()) || void 0 === FV || FV.pause())
+               (0, kU.c)() || (ii ? null === (ui = mi()) || void 0 === ui || ui.play() : null === (Ui = mi()) || void 0 === Ui || Ui.pause())
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2660` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2449) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2660)

```diff
-                 PX: FV,
+                 xS: Ui,
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2695-L2698` → after: `L2484-L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2484-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2484-L2485) · [Before (L2695-L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2695-L2698)

```diff
-               var VV, GV;
-               null === (VV = fV()) || void 0 === VV || VV.setMark(null, {
-                 edit: !1
-               }), null === (GV = fV()) || void 0 === GV || GV.seek(0, !0)
+               var ii;
+               null === (ii = mi()) || void 0 === ii || ii.playFromStart()
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2706` → after: `L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2493) · [Before (L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2706)

```diff
-               return !(0, cF.e)() && (null !== (GV = null === (FV = fV()) || void 0 === FV ? void 0 : FV.crop(kV, iV)) && void 0 !== GV && GV)
+               return !(0, kU.c)() && (null !== (ui = null === (Ui = mi()) || void 0 === Ui ? void 0 : Ui.crop(ei, Ri)) && void 0 !== ui && ui)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2711` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2498) · [Before (L2711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2711)

```diff
-                 FV.e(164).then((() => FV(42096))).then((GV => {
+                 Ui.e(166).then((() => Ui(42198))).then((ui => {
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2748` → after: `L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2535) · [Before (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2748)

```diff
-                 Zi: iV,
+                 ER: Ri,
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2750` → after: `L2537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2537) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2750)

```diff
-                 Wi: fV
+                 fR: mi
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2778` → after: `L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2565) · [Before (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2778)

```diff
-               kV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.view) && void 0 !== GV ? GV : null;
+               ei = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.view) && void 0 !== ui ? ui : null;
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2781` → after: `L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2568) · [Before (L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2781)

```diff
-             })(VV) : mF.has(VV) ? YV.replayAction(VV) : "replayPlayPause" === VV ? FV && kV && kV.state !== tV.yd.None && YV.setReplayPlaying(kV.state !== tV.yd.Playing) : "replayChangeCameraMode" === VV ? null === FV || void 0 === FV || FV.cycleCameraMode() : "replayExit" === VV … [truncated]
+             })(ii) : HU.has(ii) ? Yi.replayAction(ii) : "replayPlayPause" === ii ? Ui && ei && ei.state !== ti.Jd.None && Yi.setReplayPlaying(ei.state !== ti.Jd.Playing) : "replayChangeCameraMode" === ii ? null === Ui || void 0 === Ui || Ui.cycleCameraMode() : "replayExit" === ii … [truncated]
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2791` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2578) · [Before (L2791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2791)

```diff
-               return !0 !== (null === (GV = fV()) || void 0 === GV ? void 0 : GV.isOpen) ? null : null !== (FV = null === (kV = VV.cameraView) || void 0 === kV ? void 0 : kV.call(VV)) && void 0 !== FV ? FV : null
+               return !0 !== (null === (ui = mi()) || void 0 === ui ? void 0 : ui.isOpen) ? null : null !== (Ui = null === (ei = ii.cameraView) || void 0 === ei ? void 0 : ei.call(ii)) && void 0 !== Ui ? Ui : null
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2802` → after: `L2589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2589) · [Before (L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2802)

```diff
-               FV !== oV && (oV = FV, XV.i.wX("connectedGameChanged")), GV.fire()
+               Ui !== si && (si = Ui, Si.h.dS("connectedGameChanged")), ui.fire()
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2812` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2599) · [Before (L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2812)

```diff
-               }(0, cF.e)() || ("replayViewerOpen" !== VV ? VV.startsWith("replay") && ((0, cG.e)() || !0 === (null === (GV = fV()) || void 0 === GV ? void 0 : GV.inPlayback)) && wV(VV) : eV("toggle"))
+               }(0, kU.c)() || ("replayViewerOpen" !== ii ? ii.startsWith("replay") && ((0, ku.e)() || !0 === (null === (ui = mi()) || void 0 === ui ? void 0 : ui.inPlayback)) && di(ii) : Qi("toggle"))
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2820` → after: `L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2607) · [Before (L2820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2820)

```diff
-           const GV = null === (VV = (0, fV.g)()) || void 0 === VV ? void 0 : VV.renderFrame;
+           const ui = null === (ii = (0, mi.k)()) || void 0 === ii ? void 0 : ii.renderFrame;
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2830` → after: `L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2617) · [Before (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2830)

```diff
-           return null !== (VV = null === (GV = (FV = (0, lV.B)()).canvas) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : null
+           return null !== (ii = null === (ui = (Ui = (0, Wi.N)()).canvas) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : null
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2832` → after: `L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2619) · [Before (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2832)

```diff
-         freecam: iV.o
+         freecam: Ri.l
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2837` → after: `L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2624) · [Before (L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2837)

```diff
-           ...qG.o,
+           ...hu.j,
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2845` → after: `L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2632) · [Before (L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2845)

```diff
-           ...qG.g,
+           ...hu.f,
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2847` → after: `L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2634) · [Before (L2847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2847)

```diff
-           ...hF.g,
+           ...ie.l,
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2850` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2637) · [Before (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2850)

```diff
-           ...uV.g
+           ...Ki.j
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2856` → after: `L2643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2643) · [Before (L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2856)

```diff
-           ...qG.c,
+           ...hu.d,
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2859` → after: `L2646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2646) · [Before (L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2859)

```diff
-           ...uV.e,
+           ...Ki.h,
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2868` → after: `L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2655) · [Before (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2868)

```diff
-           ...qG.k,
+           ...hu.i,
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2874` → after: `L2661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2661) · [Before (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2874)

```diff
-           ...hF.k,
+           ...ie.o,
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2884` → after: `L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2671) · [Before (L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2884)

```diff
-       (0, KV.e)(cV.s), (0, iV.r)(qi.feed), (0, rV.g)(), wF(), xF || (xF = !0, (0, cV.o)(SV.r, (VV => {
+       (0, li.i)(ri.n), (0, Ri.r)(VR.feed), (0, ci.f)(), OU(), wU || (wU = !0, (0, ri.l)(ai.r, (ii => {
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2886-L2888` → after: `L2673-L2675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2673-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2673-L2675) · [Before (L2886-L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2886-L2888)

```diff
-         (0, HV.d)(GV) && XV.i.wX("showShopFromServer", {
-           toggle: GV.ml,
-           Dl: GV.Dl
+         (0, Mi.e)(ui) && Si.h.dS("showShopFromServer", {
+           toggle: ui.kW,
+           jW: ui.jW
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2890-L2895` → after: `L2677-L2682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2677-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2677-L2682) · [Before (L2890-L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2890-L2895)

```diff
-       })), (0, cV.o)(OV.zc.OverShopInfo, (VV => {
-         const GV = (0, HV.i)(VV);
-         (0, HV.d)(GV) && XV.i.wX("overShopInfo", GV.info, !0)
-       })), (0, cV.o)(OV.zc.ShowShopTutorial, (() => {
-         XV.i.wX("showShopTutorial", null, !0)
-       }))), vF || (vF = !0, (0, cV.i)((() => {
+       })), (0, ri.l)(Oi.Dc.OverShopInfo, (ii => {
+         const ui = (0, Mi.l)(ii);
+         (0, Mi.e)(ui) && Si.h.dS("overShopInfo", ui.info, !0)
+       })), (0, ri.l)(Oi.Dc.ShowShopTutorial, (() => {
+         Si.h.dS("showShopTutorial", null, !0)
+       }))), aU || (aU = !0, (0, ri.f)((() => {
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2897-L2899` → after: `L2684-L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2684-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2684-L2686) · [Before (L2897-L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2897-L2899)

```diff
-         (0, uF.resetLeaveEvents)(), null === (VV = SF) || void 0 === VV || VV(), SF = (0, cV.e)() ? (0, ZF.onVisitSessionGameServerConnected)(cV.e) : null, (0, cV.e)() || XV.i.wR()
-       })), (0, cV.o)(OV.zc.SetCookie, (VV => {
-         const GV = (0, HV.i)(VV),
+         (0, cU.resetLeaveEvents)(), null === (ii = AU) || void 0 === ii || ii(), AU = (0, ri.c)() ? (0, FU.onVisitSessionGameServerConnected)(ri.c) : null, (0, ri.c)() || Si.h.wZ()
+       })), (0, ri.l)(Oi.Dc.SetCookie, (ii => {
+         const ui = (0, Mi.l)(ii),
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2901-L2904` → after: `L2688-L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2688-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2688-L2691) · [Before (L2901-L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2901-L2904)

```diff
-         (0, HV.d)(GV) && "string" === typeof GV.key && null !== FV && (0, rF.setCookie)(FV, GV.key, GV.value)
-       })), (0, cV.o)(OV.zc.LeaveValues, (VV => {
-         const GV = (0, HV.i)(VV);
-         if ((0, HV.d)(GV) && "string" === typeof GV.leaveEventType) {
+         (0, Mi.e)(ui) && "string" === typeof ui.key && null !== Ui && (0, oU.setCookie)(Ui, ui.key, ui.value)
+       })), (0, ri.l)(Oi.Dc.LeaveValues, (ii => {
+         const ui = (0, Mi.l)(ii);
+         if ((0, Mi.e)(ui) && "string" === typeof ui.leaveEventType) {
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2918-L2920` → after: `L2705-L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2705-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2705-L2707) · [Before (L2918-L2920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2918-L2920)

```diff
-       })), (0, cV.o)(OV.zc.CustomAnalyticsEvent, (VV => {
-         const GV = (0, HV.i)(VV);
-         if ((0, HV.d)(GV) && "string" === typeof GV.cat1) {
+       })), (0, ri.l)(Oi.Dc.CustomAnalyticsEvent, (ii => {
+         const ui = (0, Mi.l)(ii);
+         if ((0, Mi.e)(ui) && "string" === typeof ui.cat1) {
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2934-L2936` → after: `L2721-L2723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2721-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2721-L2723) · [Before (L2934-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2934-L2936)

```diff
-       })), (0, cV.o)(OV.zc.ProgressionEvent, (VV => {
-         const GV = (0, HV.i)(VV);
-         if ((0, HV.d)(GV)) {
+       })), (0, ri.l)(Oi.Dc.ProgressionEvent, (ii => {
+         const ui = (0, Mi.l)(ii);
+         if ((0, Mi.e)(ui)) {
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2952-L2954` → after: `L2739-L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2739-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2739-L2741) · [Before (L2952-L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2952-L2954)

```diff
-       })), (0, cV.o)(OV.zc.ResourceEvent, (VV => {
-         const GV = (0, HV.i)(VV);
-         if ((0, HV.d)(GV)) {
+       })), (0, ri.l)(Oi.Dc.ResourceEvent, (ii => {
+         const ui = (0, Mi.l)(ii);
+         if ((0, Mi.e)(ui)) {
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2970-L2972` → after: `L2757-L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2757-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2757-L2759) · [Before (L2970-L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2970-L2972)

```diff
-       })), (0, cV.o)(OV.zc.LeaderboardResponse, (VV => {
-         const GV = (0, HV.i)(VV);
-         if ((0, HV.d)(GV)) {
+       })), (0, ri.l)(Oi.Dc.LeaderboardResponse, (ii => {
+         const ui = (0, Mi.l)(ii);
+         if ((0, Mi.e)(ui)) {
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2979` → after: `L2766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2766) · [Before (L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2979)

```diff
-           XV.i.wX("leaderboardResponse", {
+           Si.h.dS("leaderboardResponse", {
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2986` → after: `L2773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2773) · [Before (L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2986)

```diff
-       })), (0, cV.o)(SV.x, (VV => {
+       })), (0, ri.l)(ai.x, (ii => {
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2988-L2995` → after: `L2775-L2782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2775-L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2775-L2782) · [Before (L2988-L2995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2988-L2995)

```diff
-         "string" === typeof GV && (0, WF.b)(VV.conn, GV)
-       })), (0, cV.o)(SV.z, (VV => {
-         const GV = (0, HV.h)(SV.z, VV);
-         "string" === typeof GV && console.error(`[logErrorToConsole]: ${GV}`)
-       }))), NV(), (0, hF.b)(), zG || (zG = !0, (0, cV.o)(SV.k, (VV => {
-         const GV = (0, HV.h)(SV.k, VV);
-         void 0 !== GV && (0, NG.n)(GV)
-       }))), fF(), ZG(), iG || (iG = !0, (0, lV.s)(lG)), kV.gameBridge.attach(Ai), ji()
+         "string" === typeof ui && (0, xU.d)(ii.conn, ui)
+       })), (0, ri.l)(ai.A, (ii => {
+         const ui = (0, Mi.h)(ai.A, ii);
+         "string" === typeof ui && console.error(`[logErrorToConsole]: ${ui}`)
+       }))), Bi(), (0, ie.d)(), Lu || (Lu = !0, (0, ri.l)(ai.h, (ii => {
+         const ui = (0, Mi.h)(ai.h, ii);
+         void 0 !== ui && (0, pu.q)(ui)
+       }))), GU(), Fu(), mu || (mu = !0, (0, Wi.w)(lu)), ei.gameBridge.attach(HR), tR()
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2998` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2785) · [Before (L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2998)

```diff
-   41630: (VV, GV, FV) => {
+   41744: (ii, ui, Ui) => {
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3000-L3001` → after: `L2787-L2788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2787-L2788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2787-L2788) · [Before (L3000-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3000-L3001)

```diff
-       e: () => fV,
-       f: () => KV
+       b: () => mi,
+       e: () => li
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3003` → after: `L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2790) · [Before (L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3003)

```diff
-     var kV = FV(41633);
+     var ei = Ui(41748);
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3008` → after: `L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2795) · [Before (L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3008)

```diff
-       return iV ??= FV.e(85).then((() => FV(44587))).catch((VV => {
+       return Ri ??= Ui.e(86).then((() => Ui(44560))).catch((ii => {
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3022-L3104` → after: `L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2809) · [Before (L3022-L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3022-L3104)

```diff
-   41513: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => iV
-     });
-     const kV = {
-       wait: function(VV) {
-         return new Promise((GV => {
-           setTimeout(GV, VV)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class iV {
-       constructor(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kV;
- ... (67 more removed lines; see GitHub link above)
+   9990: (ii, ui, Ui) => {
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3116-L3117` → after: `L2821-L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2821-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2821-L2822) · [Before (L3116-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3116-L3117)

```diff
-       b: () => lV,
-       d: () => kV
+       d: () => Wi,
+       f: () => ei
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3145` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2850) · [Before (L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3145)

```diff
-   42499: (VV, GV, FV) => {
+   42478: (ii, ui, Ui) => {
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3147-L3151` → after: `L2852-L2856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2852-L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2852-L2856) · [Before (L3147-L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3147-L3151)

```diff
-       e: () => fV,
-       h: () => iV,
-       l: () => lV,
-       o: () => KV,
-       q: () => yV
+       c: () => mi,
+       f: () => Ri,
+       g: () => Wi,
+       j: () => li,
+       m: () => Gi
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3153` → after: `L2858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2858) · [Before (L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3153)

```diff
-     var kV = FV(799);
+     var ei = Ui(780);
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3162` → after: `L2867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2867) · [Before (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3162)

```diff
-       return (0, kV.F)(GV) ? {
+       return (0, ei.G)(ui) ? {
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3167` → after: `L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2872) · [Before (L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3167)

```diff
-   9951: (VV, GV, FV) => {
+   10161: (ii, ui, Ui) => {
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3331` → after: `L3036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR3036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3036) · [Before (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3331)

```diff
-   39280: (VV, GV, FV) => {
+   39341: (ii, ui, Ui) => {
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3334` → after: `L3039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR3039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3039) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3334)

```diff
-       f: () => iV
+       g: () => Ri
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3339` → after: `L3044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR3044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3044) · [Before (L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3339)

```diff
-   7916: (VV, GV, FV) => {
+   8158: (ii, ui, Ui) => {
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3341` → after: `L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR3046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3046) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3341)

```diff
-       e: () => kV
+       d: () => ei
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec)

#### 1. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L1-L2)

```diff
- export const id = 64;
- export const ids = [64];
+ export const id = 65;
+ export const ids = [65];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L4)

```diff
-   55246: (VV, GV, FV) => {
+   55540: (ii, ui, Ui) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L8-L9)

```diff
-     var kV = FV(44293),
-       iV = FV(1754);
+     var ei = Ui(44279),
+       Ri = Ui(1653);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L20-L21)

```diff
-       const VV = kV.g.ids().length;
-       0 !== VV && VV !== lV && (lV = VV, (0, iV.l)("playercount", `players ${VV}`))
+       const ii = ei.f.ids().length;
+       0 !== ii && ii !== Wi && (Wi = ii, (0, Ri.m)("playercount", `players ${ii}`))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L24)

```diff
-   44293: (VV, GV, FV) => {
+   44279: (ii, ui, Ui) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L27-L28)

```diff
-       g: () => yV,
-       h: () => dV
+       f: () => Gi,
+       i: () => vi
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L30-L34` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L30-L34) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L30-L34)

```diff
-     var kV = FV(2653),
-       iV = FV(1692),
-       lV = FV(43966),
-       fV = FV(43970),
-       KV = FV(43980);
+     var ei = Ui(2618),
+       Ri = Ui(1605),
+       Wi = Ui(43943),
+       mi = Ui(43950),
+       li = Ui(43964);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L45-L46` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L45-L46) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L45-L46)

```diff
-         for (const kV of VV.tV) {
-           let VV = this.members.get(kV.qV);
+         for (const ei of ii.KR) {
+           let ii = this.members.get(ei.cR);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L50-L51) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L50-L51)

```diff
-             }, this.members.set(kV.qV, VV), GV.added.push(kV.qV)), null !== kV.AV && (VV.name = kV.AV), null !== kV.TV || kV.cV.length > 0) {
-             const FV = null === kV.TV ? {} : JSON.parse(kV.TV);
+             }, this.members.set(ei.cR, ii), ui.added.push(ei.cR)), null !== ei.oR && (ii.name = ei.oR), null !== ei.FR || ei.xR.length > 0) {
+             const Ui = null === ei.FR ? {} : JSON.parse(ei.FR);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L53)

```diff
-             for (const GV of kV.cV) delete VV.settings[GV], FV[GV] = void 0;
+             for (const ui of ei.xR) delete ii.settings[ui], Ui[ui] = void 0;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L55)

```diff
-               playerId: kV.qV,
+               playerId: ei.cR,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L60)

```diff
-         for (const kV of VV.pV) {
+         for (const ei of ii.aR) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L65)

```diff
-             name: null !== (FV = VV.name) && void 0 !== FV ? FV : void 0
+             name: null !== (Ui = ii.name) && void 0 !== Ui ? Ui : void 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L78)

```diff
-         return null !== (GV = null === (FV = this.members.get(VV)) || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : void 0
+         return null !== (ui = null === (Ui = this.members.get(ii)) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : void 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L105-L106` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L105-L106) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L105-L106)

```diff
-     }(0, KV.o)(lV.T, (VV => {
-       const GV = (0, fV.h)(lV.T, VV);
+     }(0, li.l)(Wi._, (ii => {
+       const ui = (0, mi.h)(Wi._, ii);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L108)

```diff
-       const FV = GV.tV.some((VV => {
+       const Ui = ui.KR.some((ii => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L110-L111) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L110-L111)

```diff
-             qV: GV,
-             AV: FV
+             cR: ui,
+             oR: Ui
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L131)

```diff
-         kV.b.replaceAll(VV)
+         ei.d.replaceAll(ii)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L137-L138` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L137-L138) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L137-L138)

```diff
-     })), (0, KV.o)(lV.L, (VV => {
-       const GV = (0, fV.h)(lV.L, VV);
+     })), (0, li.l)(Wi.M, (ii => {
+       const ui = (0, mi.h)(Wi.M, ii);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L141-L143` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L141-L143) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L141-L143)

```diff
-             yi: VV,
-             Ii: FV,
-             di: kV
+             mU: ii,
+             lU: Ui,
+             GU: ei
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L154-L155` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L154-L155) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L154-L155)

```diff
-     })), (0, KV.i)((() => {
-       yV.clear(), IV = {}, kV.b.clear(), LV({
+     })), (0, li.f)((() => {
+       Gi.clear(), Ii = {}, ei.d.clear(), Di({
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L159)

```diff
-     })), (0, KV.l)((() => {
+     })), (0, li.j)((() => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (237 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf)

#### 1. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1-L2)

```diff
- export const id = 65;
- export const ids = [65];
+ export const id = 66;
+ export const ids = [66];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L4)

```diff
-   7652: (VV, GV, FV) => {
+   7839: (ii, ui, Ui) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L6)

```diff
-       e: () => dV
+       c: () => vi
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L8-L11)

```diff
-     var kV = FV(21),
-       iV = FV(27),
-       lV = FV(1690),
-       fV = FV(1754);
+     var ei = Ui(22),
+       Ri = Ui(31),
+       Wi = Ui(1598),
+       mi = Ui(1653);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L16)

```diff
-       return "visible" === document.visibilityState && "inGame" === kV.e.get("gameState") && (0, lV.z)()
+       return "visible" === document.visibilityState && "inGame" === ei.c.get("gameState") && (0, Wi.E)()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L20)

```diff
-       (0, fV.s)() || function(VV, GV, FV) {
+       (0, mi.u)() || function(ii, ui, Ui) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L27)

```diff
-           VV(`saved for the player after ${KV/1e3} s of play`), (0, fV.C)(), iV.i.wX("chat", {
+           ii(`saved for the player after ${li/1e3} s of play`), (0, mi.G)(), Ri.h.dS("chat", {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L39)

```diff
-   7644: (VV, GV, FV) => {
+   7835: (ii, ui, Ui) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L46-L48` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L46-L48) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L46-L48)

```diff
-     var kV = FV(2534),
-       iV = FV(7652),
-       lV = FV(1754);
+     var ei = Ui(2487),
+       Ri = Ui(7839),
+       Wi = Ui(1653);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L68-L69) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L68-L69)

```diff
-         return GV + (1 === (22 >>> VV & 1) ? 4 - FV : FV) & 3
-       }(iV, yV(kV), GV), fV = iV >>> 1, [LV, jV] = IV(FV), RV = 1 === lV || 2 === lV ? LV : 0, eV = lV >= 2 ? jV : 0, gV = [63 & FV, FV >>> 6 & 63, FV >>> 12 & 63], YV = [...gV];
+         return ui + (1 === (22 >>> ii & 1) ? 4 - Ui : Ui) & 3
+       }(Ri, Gi(ei), ui), mi = Ri >>> 1, [Di, Zi] = Ii(Ui), Xi = 1 === Wi || 2 === Wi ? Di : 0, Qi = Wi >= 2 ? Zi : 0, zi = [63 & Ui, Ui >>> 6 & 63, Ui >>> 12 & 63], Yi = [...zi];
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L83)

```diff
-             kV[yV] = FV[yV] + (kV[yV] > FV[yV] ? KV : fV)
+             ei[Gi] = Ui[Gi] + (ei[Gi] > Ui[Gi] ? li : mi)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L85)

```diff
-           if (VV >>> 22 & 1) kV[GV >>> 1] += 0 === (1 & GV) ? dV : -dV;
+           if (ii >>> 22 & 1) ei[ui >>> 1] += 0 === (1 & ui) ? vi : -vi;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L88)

```diff
-             kV[GV] = FV[GV] + (kV[GV] > FV[GV] ? MV : XV)
+             ei[ui] = Ui[ui] + (ei[ui] > Ui[ui] ? Pi : Si)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L112)

```diff
-         lV.push(fV === GV ? `[${FV}]` : FV)
+         Wi.push(mi === ui ? `[${Ui}]` : Ui)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L116)

```diff
-     var YV = FV(7660);
+     var Yi = Ui(7845);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L119)

```diff
-         this.print = VV, this.now = GV, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.tX = [], this.dropped = 0
+         this.print = ii, this.now = ui, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.OS = [], this.dropped = 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L124)

```diff
-         this.shown++, this.inSecond++, this.print(400 === this.shown ? `${VV} (the last line here: the rest go to bloxdDebug.save())` : VV)
+         this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ii} (the last line here: the rest go to bloxdDebug.save())` : ii)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L130)

```diff
-         this.tX.push(`${new Date(Date.now()).toISOString()} ${VV}`), this.tX.length > 2e4 && (this.tX.shift(), this.dropped++)
+         this.OS.push(`${new Date(Date.now()).toISOString()} ${ii}`), this.OS.length > 2e4 && (this.OS.shift(), this.dropped++)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L133)

```diff
-         return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.tX].join("\n")
+         return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.OS].join("\n")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L141)

```diff
-           (0, lV.l)("render", VV)
+           (0, Wi.m)("render", ii)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L143)

```diff
-         (0, lV.h)("render", (() => VV.dump())), oV = VV
+         (0, Wi.l)("render", (() => ii.dump())), si = ii
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L158)

```diff
-       return VV.length <= GV ? VV : `${VV.slice(0,GV)}... (${VV.length-GV} more characters)`
+       return ii.length <= ui ? ii : `${ii.slice(0,ui)}... (${ii.length-ui} more characters)`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L162)

```diff
-       const fV = YV.K.pendingCheck;
+       const mi = Yi.N.pendingCheck;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L169)

```diff
-           ranges: iV,
+           IP: Ri,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L180)

```diff
-             kV = Math.min(16, VV.getParameter(YV.j.MAX_VERTEX_ATTRIBS));
+             ei = Math.min(16, ii.getParameter(Yi.l.MAX_VERTEX_ATTRIBS));
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L182-L189` → after: `L182-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L182-L189) · [Before (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L182-L189)

```diff
-             if (!VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
-             const kV = VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
-               lV = VV.getVertexAttribOffset(iV, YV.j.VERTEX_ATTRIB_ARRAY_POINTER),
-               fV = VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_STRIDE),
-               KV = VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_SIZE),
-               yV = VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_TYPE),
-               IV = "VERTEX_ATTRIB_ARRAY_INTEGER" in VV && VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_INTEGER),
-               dV = "VERTEX_ATTRIB_ARRAY_DIVISOR" in VV ? VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
+             if (!ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
+             const ei = ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
+               Wi = ii.getVertexAttribOffset(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_POINTER),
+               mi = ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_STRIDE),
+               li = ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_SIZE),
+               Gi = ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_TYPE),
+               Ii = "VERTEX_ATTRIB_ARRAY_INTEGER" in ii && ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_INTEGER),
+               vi = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ii ? ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L194)

```diff
-             }), GV.push(`@${iV} buf#${(0,YV.N)(kV)} +${lV} stride ${fV} ${KV}x0x${yV.toString(16)}${IV?" int":""} div ${dV}`)
+             }), ui.push(`@${Ri} buf#${(0,Yi.Q)(ei)} +${Wi} stride ${mi} ${li}x0x${Gi.toString(16)}${Ii?" int":""} div ${vi}`)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L206-L208` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L206-L208) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L206-L208)

```diff
-             const kV = GV.get(YV.d),
-               iV = VV.getVertexAttrib(YV.d, YV.j.CURRENT_VERTEX_ATTRIB),
-               lV = kV ? `+${kV.offset}` : iV ? Array.from(iV).slice(0, 3).join(",") : "?";
+             const ei = ui.get(Yi.b),
+               Ri = ii.getVertexAttrib(Yi.b, Yi.l.CURRENT_VERTEX_ATTRIB),
+               Wi = ei ? `+${ei.offset}` : Ri ? Array.from(Ri).slice(0, 3).join(",") : "?";
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L216)

```diff
-           for (const VV of [YV.D, YV.n]) {
+           for (const ii of [Yi.F, Yi.o]) {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L224)

```diff
-             const KV = kV.get(YV.D),
+             const li = ei.get(Yi.F),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L226-L227` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L226-L227) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L226-L227)

```diff
-             if (void 0 === yV && fV.parts.size >= YV.q) return;
-             const IV = Math.min(iV, YV.z, YV.t - (null !== yV && void 0 !== yV ? yV : 0));
+             if (void 0 === Gi && mi.parts.size >= Yi.r) return;
+             const Ii = Math.min(Ri, Yi.z, Yi.u - (null !== Gi && void 0 !== Gi ? Gi : 0));
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L238)

```diff
-                     YV.K.inProbe = !0;
+                     Yi.N.inProbe = !0;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L243)

```diff
-                       YV.K.inProbe = !1
+                       Yi.N.inProbe = !1
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L248)

```diff
-                     VV.drawArraysInstanced(YV.j.POINTS, 0, 1, GV)
+                     ii.drawArraysInstanced(Yi.l.POINTS, 0, 1, ui)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L254)

```diff
-               VV.drawArraysInstanced(YV.j.POINTS, 0, 4, IV)
+               ii.drawArraysInstanced(Yi.l.POINTS, 0, 4, Ii)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L257)

```diff
-             fV.parts.set(lV, (null !== yV && void 0 !== yV ? yV : 0) + IV);
+             mi.parts.set(Wi, (null !== Gi && void 0 !== Gi ? Gi : 0) + Ii);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L262)

```diff
-               jV && (fV.fed.records++, FV.some(((VV, FV) => VV !== GV[FV])) && (fV.fed.differing++, fV.fed.first.length < 8 && fV.fed.first.push(`part ${lV} instance ${eV}: fed ${FV.map(WV).join(" ")} buffer ${GV.map(WV).join(" ")}`)));
+               Zi && (mi.fed.records++, Ui.some(((ii, Ui) => ii !== ui[Ui])) && (mi.fed.differing++, mi.fed.first.length < 8 && mi.fed.first.push(`part ${Wi} instance ${Qi}: fed ${Ui.map(Fi).join(" ")} buffer ${ui.map(Fi).join(" ")}`)));
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L282)

```diff
-             if (lV.parts.size >= YV.q) return;
+             if (Wi.parts.size >= Yi.r) return;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L285)

```diff
-             let KV = 6 * YV.t;
+             let li = 6 * Yi.u;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L288)

```diff
-               const VV = Math.min(jV, KV, Math.max(6, 6 * Math.floor(YV.t / iV.length)));
+               const ii = Math.min(Zi, li, Math.max(6, 6 * Math.floor(Yi.u / Ri.length)));
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L296)

```diff
-                 for (const [GV, FV] of yV) VV.drawArrays(YV.j.POINTS, GV, FV)
+                 for (const [ui, Ui] of Gi) ii.drawArrays(Yi.l.POINTS, ui, Ui)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L303)

```diff
-                 iV = uV(VV, kV, YV.i, GV, FV);
+                 Ri = Ki(ii, ei, Yi.h, ui, Ui);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L308)

```diff
-                 lV.parts.set(iV[FV + 3], (null !== (MV = lV.parts.get(iV[FV + 3])) && void 0 !== MV ? MV : 0) + (VV % 6 === 0 ? 1 : 0)), lV.vertices.push({
+                 Wi.parts.set(Ri[Ui + 3], (null !== (Pi = Wi.parts.get(Ri[Ui + 3])) && void 0 !== Pi ? Pi : 0) + (ii % 6 === 0 ? 1 : 0)), Wi.vertices.push({
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L310)

```diff
-                   slot: YV.h[VV % 6],
+                   slot: Yi.e[ii % 6],
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L319)

```diff
-         tV(`decode probe failed on program ${(0,YV.W)(FV)}: ${String(dV)}`)
+         ti(`decode probe failed on program ${(0,Yi.X)(Ui)}: ${String(vi)}`)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L325)

```diff
-       FV.probe = null, YV.K.inProbe = !0;
+       Ui.probe = null, Yi.N.inProbe = !0;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L328)

```diff
-           return pV(VV, (0, YV.V)(GV.vertex), GV.fragment, YV.w, `program ${(0,YV.W)(GV)}'s twin`)
+           return ki(ii, (0, Yi.U)(ui.vertex), ui.fragment, Yi.v, `program ${(0,Yi.X)(ui)}'s twin`)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L331)

```diff
-         YV.K.inProbe = !1
+         Yi.N.inProbe = !1
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L337)

```diff
-       const lV = [VV.createShader(YV.j.VERTEX_SHADER), VV.createShader(YV.j.FRAGMENT_SHADER)],
+       const Wi = [ii.createShader(Yi.l.VERTEX_SHADER), ii.createShader(Yi.l.FRAGMENT_SHADER)],
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L342)

```diff
-       VV.transformFeedbackVaryings(fV, [kV], YV.j.INTERLEAVED_ATTRIBS), VV.linkProgram(fV);
+       ii.transformFeedbackVaryings(mi, [ei], Yi.l.INTERLEAVED_ATTRIBS), ii.linkProgram(mi);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L345)

```diff
-       return VV.getProgramParameter(fV, YV.j.LINK_STATUS) ? fV : (tV(`decode probe: ${iV} failed to link: ${AV(null!==(KV=VV.getProgramInfoLog(fV))&&void 0!==KV?KV:"",300)}`), VV.deleteProgram(fV), null)
+       return ii.getProgramParameter(mi, Yi.l.LINK_STATUS) ? mi : (ti(`decode probe: ${Ri} failed to link: ${qi(null!==(li=ii.getProgramInfoLog(mi))&&void 0!==li?li:"",300)}`), ii.deleteProgram(mi), null)
```
