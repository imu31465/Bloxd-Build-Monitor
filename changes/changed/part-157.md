# Changed — Bundle Modifications Report (Part 157 / 167)

- **Updated at**: `2026-12-10T19:50 JST`
- **Part**: `157 / 167` (**375** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 156](part-156.md) · [Part 158 →](part-158.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (8wx45.6e265ffb → hvkwon.28d2233f · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1073 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 250. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3134` → after: `L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3134) · [Before (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3134)

```diff
-         this.arm = tt, this.offscreen = pt, this.host = ht, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new fR, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
+         this.arm = NN, this.offscreen = nN, this.host = eN, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new hO, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
```

#### 251. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3177` → after: `L3177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3177) · [Before (L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3177)

```diff
-         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && tt && !(0, AR.c)(eR, pt)
+         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && NN && !(0, KO.i)(rO, nN)
```

#### 252. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3187` → after: `L3187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3187) · [Before (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3187)

```diff
-         if (null !== At && this.fallBack(At), this.hold.set(this.holds(Rt, Lt)), Lt - this.since >= 6e4 && this.Km(Lt), !this.drawsMids) return;
+         if (null !== VN && this.fallBack(VN), this.hold.set(this.holds(ON, tN)), tN - this.since >= 6e4 && this.Yr(tN), !this.drawsMids) return;
```

#### 253. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3205` → after: `L3205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3205) · [Before (L3205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3205)

```diff
-             }), (0, rt.z)({
+             }), (0, BN.D)({
```

#### 254. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3212` → after: `L3212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3212) · [Before (L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3212)

```diff
-         this.clearTimer(), this.hold.set(!1), TR = !1, this.Km(performance.now())
+         this.clearTimer(), this.hold.set(!1), BO = !1, this.Yr(performance.now())
```

#### 255. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3215` → after: `L3215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3215) · [Before (L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3215)

```diff
-         return tt ? document.hidden ? "hidden" : (0, AR.c)(eR, Rt) ? "projected" : pt >= bR && pt <= 20 ? "paced" === ht ? "gpu_paced" : Math.max(Lt, this.midCostMs) > pt / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
+         return NN ? document.hidden ? "hidden" : (0, KO.i)(rO, ON) ? "projected" : nN >= HO && nN <= 20 ? "paced" === eN ? "gpu_paced" : Math.max(tN, this.midCostMs) > nN / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
```

#### 256. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3219` → after: `L3219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3219) · [Before (L3219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3219)

```diff
-         if ((0, AR.c)(eR, performance.now())) return void this.skip("projected");
+         if ((0, KO.i)(rO, performance.now())) return void this.skip("projected");
```

#### 257. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3224` → after: `L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3224) · [Before (L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3224)

```diff
-           case Zh.Pb.Drawn:
+           case Ue.Ib.Drawn:
```

#### 258. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3227` → after: `L3227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3227) · [Before (L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3227)

```diff
-           case Zh.Pb.Paced:
+           case Ue.Ib.Paced:
```

#### 259. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3230` → after: `L3230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3230) · [Before (L3230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3230)

```diff
-           case Zh.Pb.NotDrawn:
+           case Ue.Ib.NotDrawn:
```

#### 260. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3233` → after: `L3233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3233) · [Before (L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3233)

```diff
-           case Zh.Pb.Refused:
+           case Ue.Ib.Refused:
```

#### 261. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3242` → after: `L3242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3242) · [Before (L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3242)

```diff
-         this.skips.set(tt, (null !== (pt = this.skips.get(tt)) && void 0 !== pt ? pt : 0) + 1), null !== this.lagSamples && this.count(`skip_${tt}`)
+         this.skips.set(NN, (null !== (nN = this.skips.get(NN)) && void 0 !== nN ? nN : 0) + 1), null !== this.lagSamples && this.count(`skip_${NN}`)
```

#### 262. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3248` → after: `L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3248) · [Before (L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3248)

```diff
-         for (let ht = 0; ht < 32; ht++) pt & 1 << ht && this.count(`refused_bit_${ht}`)
+         for (let eN = 0; eN < 32; eN++) nN & 1 << eN && this.count(`refused_bit_${eN}`)
```

#### 263. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3252` → after: `L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3252) · [Before (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3252)

```diff
-         null !== this.lagSamples && null !== mR && (mR[tt] = (null !== (pt = mR[tt]) && void 0 !== pt ? pt : 0) + 1)
+         null !== this.lagSamples && null !== LO && (LO[NN] = (null !== (nN = LO[NN]) && void 0 !== nN ? nN : 0) + 1)
```

#### 264. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3276` → after: `L3276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3276) · [Before (L3276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3276)

```diff
-         for (const [bt, Ut] of this.skips) At[`skip_${bt}`] = Ut;
+         for (const [uN, KN] of this.skips) VN[`skip_${uN}`] = KN;
```

#### 265. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3285` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3285) · [Before (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3285)

```diff
-           return 0 === pt.length ? null : null !== (ht = pt[Math.min(pt.length - 1, Math.ceil(tt * pt.length) - 1)]) && void 0 !== ht ? ht : null
+           return 0 === nN.length ? null : null !== (eN = nN[Math.min(nN.length - 1, Math.ceil(NN * nN.length) - 1)]) && void 0 !== eN ? eN : null
```

#### 266. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3294` → after: `L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3294) · [Before (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3294)

```diff
-     const oR = new Set([Zh.tb.KeyDown, Zh.tb.MouseMove, Zh.tb.MouseDown, Zh.tb.Wheel, Zh.tb.TouchStart, Zh.tb.TouchMove]);
+     const gO = new Set([Ue.ob.KeyDown, Ue.ob.MouseMove, Ue.ob.MouseDown, Ue.ob.Wheel, Ue.ob.TouchStart, Ue.ob.TouchMove]);
```

#### 267. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3297` → after: `L3297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3297) · [Before (L3297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3297)

```diff
-       return (tt.shiftKey ? Zh.Sb.Shift : 0) | (tt.ctrlKey ? Zh.Sb.Ctrl : 0) | (tt.altKey ? Zh.Sb.Alt : 0) | (tt.metaKey ? Zh.Sb.Meta : 0) | ("repeat" in tt && tt.repeat ? Zh.Sb.Repeat : 0) | (tt.isTrusted ? 0 : Zh.Sb.Untrusted | function(tt) {
+       return (NN.shiftKey ? Ue.Mb.Shift : 0) | (NN.ctrlKey ? Ue.Mb.Ctrl : 0) | (NN.altKey ? Ue.Mb.Alt : 0) | (NN.metaKey ? Ue.Mb.Meta : 0) | ("repeat" in NN && NN.repeat ? Ue.Mb.Repeat : 0) | (NN.isTrusted ? 0 : Ue.Mb.Untrusted | function(NN) {
```

#### 268. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3303` → after: `L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3303) · [Before (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3303)

```diff
-           return (pt ? Zh.Sb.UntrustedEditable : 0) | (ht ? Zh.Sb.UntrustedOutsideView : 0)
+           return (nN ? Ue.Mb.UntrustedEditable : 0) | (eN ? Ue.Mb.UntrustedOutsideView : 0)
```

#### 269. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3311` → after: `L3311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3311) · [Before (L3311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3311)

```diff
-       return "touchOnly" !== (0, SL.d)() && "function" === typeof tt.requestPointerLock && !(0, EL.g)(navigator.userAgent)
+       return "touchOnly" !== (0, NO.b)() && "function" === typeof NN.requestPointerLock && !(0, At.e)(navigator.userAgent)
```

#### 270. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3315` → after: `L3315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3315) · [Before (L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3315)

```diff
-       return 0 === tt.button ? tt.altKey ? LR.f["Alt+Left Click"] : LR.f.Mouse1 : 1 === tt.button ? LR.f.Mouse2 : LR.f.Mouse3
+       return 0 === NN.button ? NN.altKey ? VO.m["Alt+Left Click"] : VO.m.Mouse1 : 1 === NN.button ? VO.m.Mouse2 : VO.m.Mouse3
```

#### 271. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3343) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3343)

```diff
-             (0, zL.r)(tt) || ht(tt)
+             (0, zt.t)(NN) || eN(NN)
```

#### 272. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3353` → after: `L3353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3353) · [Before (L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3353)

```diff
-         bt = (tt, ht, Lt, Rt, At) => (!(0, hR.b)() || !oR.has(tt)) && (pt(tt, ht, Lt, Rt, At), !0),
+         uN = (NN, eN, tN, ON, VN) => (!(0, OO.e)() || !gO.has(NN)) && (nN(NN, eN, tN, ON, VN), !0),
```

#### 273. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3355` → after: `L3355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3355) · [Before (L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3355)

```diff
-         Gt = (0, JL.h)(),
+         HN = (0, nO.d)(),
```

#### 274. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3357` → after: `L3357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3357) · [Before (L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3357)

```diff
-           tt.ctrlKey && ht.ctrlCombosAreGames() && !(0, mL.f)(tt.target) && tt.preventDefault()
+           NN.ctrlKey && eN.ctrlCombosAreGames() && !(0, dt.d)(NN.target) && NN.preventDefault()
```

#### 275. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3360` → after: `L3360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3360) · [Before (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3360)

```diff
-           ht.inspect(tt, Lt, !1), pt(Zh.tb.KeyUp, Lt, 0, 0, (0, VL.o)(Rt, tt.timeStamp)), ht.keyReleased(Lt)
+           eN.inspect(NN, tN, !1), nN(Ue.ob.KeyUp, tN, 0, 0, (0, mt.t)(ON, NN.timeStamp)), eN.keyReleased(tN)
```

#### 276. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3370` → after: `L3370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3370) · [Before (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3370)

```diff
-             for (const [pt, ht] of Ot) Ot.delete(pt), Tt(tt, pt, ht) || (mt.delete(pt), kt(tt, LR.f[pt], IR(tt)))
+             for (const [nN, eN] of LN) LN.delete(nN), dN(NN, nN, eN) || (rN.delete(nN), fN(NN, VO.m[nN], JO(NN)))
```

#### 277. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3380` → after: `L3380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3380) · [Before (L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3380)

```diff
-         It = ot && (0, EL.g)(navigator.userAgent);
+         YN = XN && (0, At.e)(navigator.userAgent);
```

#### 278. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3385` → after: `L3385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3385) · [Before (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3385)

```diff
-           bt(Zh.tb.MouseMove, Zh.Tb.Point, pt, ht, Lt)
+           uN(Ue.ob.MouseMove, Ue.Ob.Point, nN, eN, tN)
```

#### 279. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3390` → after: `L3390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3390) · [Before (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3390)

```diff
-         Dt && (Dt = !1, ht.viewShown() && (0, mh.U)())
+         wN && (wN = !1, eN.viewShown() && (0, de.Q)())
```

#### 280. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3395` → after: `L3395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3395) · [Before (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3395)

```diff
-         "Escape" === tt.key ? (0, mh.J)(!0) : tt.repeat || (0, mL.f)(tt.target) || (Dt = !0, clearTimeout(Mt), Mt = window.setTimeout(Ct, 0))
+         "Escape" === NN.key ? (0, de.F)(!0) : NN.repeat || (0, dt.d)(NN.target) || (wN = !0, clearTimeout(ZN), ZN = window.setTimeout(bN, 0))
```

#### 281. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3398` → after: `L3398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3398) · [Before (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3398)

```diff
-         const pt = LR.f[tt.code];
+         const nN = VO.m[NN.code];
```

#### 282. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3400-L3401` → after: `L3400-L3401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3400-L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3400-L3401) · [Before (L3400-L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3400-L3401)

```diff
-         const Lt = (0, mL.f)(tt.target);
-         Lt || !ht.prevents(pt) && !DR.has(tt.code) || tt.preventDefault(), tt.repeat || ht.inspect(tt, pt, !0), bt(Zh.tb.KeyDown, pt, 0, 0, (0, VL.o)(IR(tt), tt.timeStamp)) && mt.set(tt.code, pt), Lt || ht.keyPressed(pt)
+         const tN = (0, dt.d)(NN.target);
+         tN || !eN.prevents(nN) && !bO.has(NN.code) || NN.preventDefault(), NN.repeat || eN.inspect(NN, nN, !0), uN(Ue.ob.KeyDown, nN, 0, 0, (0, mt.t)(JO(NN), NN.timeStamp)) && rN.set(NN.code, nN), tN || eN.keyPressed(nN)
```

#### 283. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3406-L3407` → after: `L3406-L3407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3406-L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3406-L3407) · [Before (L3406-L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3406-L3407)

```diff
-         "Escape" === tt.key && (0, mh.J)(!1), et(tt), mt.delete(tt.code), Ot.delete(tt.code), ft(tt);
-         const pt = LR.f[tt.code];
+         "Escape" === NN.key && (0, de.F)(!1), FN(NN), rN.delete(NN.code), LN.delete(NN.code), jN(NN);
+         const nN = VO.m[NN.code];
```

#### 284. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3413` → after: `L3413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3413) · [Before (L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3413)

```diff
-         "mouse" === Qt && Yt() ? Bt(tt, tt.movementX, tt.movementY) : Ut() ? (OR(tt.timeStamp, !0), bt(Zh.tb.MouseMove, Zh.Tb.Stamped, tt.movementX, tt.movementY, (0, VL.o)(0, tt.timeStamp))) : bt(Zh.tb.MouseMove, 0, tt.movementX, tt.movementY, 0)
+         "mouse" === gN && JN() ? iN(NN, NN.movementX, NN.movementY) : KN() ? (jO(NN.timeStamp, !0), uN(Ue.ob.MouseMove, Ue.Ob.Stamped, NN.movementX, NN.movementY, (0, mt.t)(0, NN.timeStamp))) : uN(Ue.ob.MouseMove, 0, NN.movementX, NN.movementY, 0)
```

#### 285. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3422-L3423` → after: `L3422-L3423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3422-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3422-L3423) · [Before (L3422-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3422-L3423)

```diff
-           const At = Lt <= 2 ? null !== (Rt = Xt[Lt]) && void 0 !== Rt ? Rt : YR(tt) : void 0;
-           void 0 !== At && ht.inspect(tt, At, !1), pt(Zh.tb.MouseUp, Lt, tt.clientX, tt.clientY, (0, VL.o)(IR(tt), tt.timeStamp)), void 0 !== At && ht.keyReleased(At)
+           const VN = tN <= 2 ? null !== (ON = cN[tN]) && void 0 !== ON ? ON : wO(NN) : void 0;
+           void 0 !== VN && eN.inspect(NN, VN, !1), nN(Ue.ob.MouseUp, tN, NN.clientX, NN.clientY, (0, mt.t)(JO(NN), NN.timeStamp)), void 0 !== VN && eN.keyReleased(VN)
```

#### 286. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3427` → after: `L3427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3427) · [Before (L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3427)

```diff
-           if (ht && (st = Lt && 0 !== (tt.buttons & BR(pt)) ? st | 1 << pt : st & ~(1 << pt)), !Lt) return; - 1 === pt && 0 !== tt.buttons && (dt = !0);
+           if (eN && (oN = tN && 0 !== (NN.buttons & ZO(nN)) ? oN | 1 << nN : oN & ~(1 << nN)), !tN) return; - 1 === nN && 0 !== NN.buttons && (yN = !0);
```

#### 287. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3438` → after: `L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3438) · [Before (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3438)

```diff
-         if ((0, hR.b)()) return;
+         if ((0, OO.e)()) return;
```

#### 288. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3441` → after: `L3441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3441) · [Before (L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3441)

```diff
-         if (!Ut() && (0, mh.R)() && (0, mh.e)() && (gt = !0, !Pt)) return void(jt |= Lt);
+         if (!KN() && (0, de.O)() && (0, de.f)() && (pN = !0, !DN)) return void(GN |= tN);
```

#### 289. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3444` → after: `L3444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3444) · [Before (L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3444)

```diff
-         void 0 !== Rt && (Xt[tt.button] = Rt, ht.inspect(tt, Rt, !0)), Yt() && Bt(tt, 0, 0), pt(Zh.tb.MouseDown, tt.button, tt.clientX, tt.clientY, (0, VL.o)(IR(tt), tt.timeStamp)), lt |= Lt, void 0 !== Rt && ht.keyPressed(Rt)
+         void 0 !== ON && (cN[NN.button] = ON, eN.inspect(NN, ON, !0)), JN() && iN(NN, 0, 0), nN(Ue.ob.MouseDown, NN.button, NN.clientX, NN.clientY, (0, mt.t)(JO(NN), NN.timeStamp)), sN |= tN, void 0 !== ON && eN.keyPressed(ON)
```

#### 290. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3456` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3456) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3456)

```diff
-         (Ut() || (0, mh.m)() && (0, aL.A)()) && (tt.ctrlKey || Gt && !document.fullscreenElement) && tt.preventDefault()
+         (KN() || (0, de.k)() && (0, qt.A)()) && (NN.ctrlKey || HN && !document.fullscreenElement) && NN.preventDefault()
```

#### 291. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3459` → after: `L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3459) · [Before (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3459)

```diff
-         Ft(tt), ft(tt), ut(tt, -1, !1), bt(Zh.tb.Wheel, tt.deltaMode, tt.deltaX, tt.deltaY, 0)
+         vN(NN), jN(NN), MN(NN, -1, !1), uN(Ue.ob.Wheel, NN.deltaMode, NN.deltaX, NN.deltaY, 0)
```

#### 292. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3471` → after: `L3471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3471) · [Before (L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3471)

```diff
-       vt((0, mh.m)()), Lt.push((0, mh.x)(vt)), Lt.push((() => {
+       SN((0, de.k)()), tN.push((0, de.u)(SN)), tN.push((() => {
```

#### 293. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3485-L3487` → after: `L3485-L3487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3485-L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3485-L3487) · [Before (L3485-L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3485-L3487)

```diff
-           OR(ht.timeStamp, tt === Zh.tb.TouchMove);
-           const Lt = (0, VL.o)(IR(ht), ht.timeStamp);
-           tt !== Zh.tb.TouchStart && tt !== Zh.tb.TouchMove || ((tt, ht) => {
+           jO(eN.timeStamp, NN === Ue.ob.TouchMove);
+           const tN = (0, mt.t)(JO(eN), eN.timeStamp);
+           NN !== Ue.ob.TouchStart && NN !== Ue.ob.TouchMove || ((NN, eN) => {
```

#### 294. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3493` → after: `L3493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3493) · [Before (L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3493)

```diff
-                 tt || (xt.delete(Rt), pt(Zh.tb.TouchCancel, Rt, 0, 0, ht))
+                 NN || (xN.delete(ON), nN(Ue.ob.TouchCancel, ON, 0, 0, eN))
```

#### 295. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3499-L3500` → after: `L3499-L3500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3499-L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3499-L3500) · [Before (L3499-L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3499-L3500)

```diff
-             if (tt === Zh.tb.TouchStart && Nt(ht) && yt.add(ht.identifier), yt.has(ht.identifier)) {
-               tt !== Zh.tb.TouchEnd && tt !== Zh.tb.TouchCancel || yt.delete(ht.identifier);
+             if (NN === Ue.ob.TouchStart && QN(eN) && UN.add(eN.identifier), UN.has(eN.identifier)) {
+               NN !== Ue.ob.TouchEnd && NN !== Ue.ob.TouchCancel || UN.delete(eN.identifier);
```

#### 296. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3505` → after: `L3505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3505) · [Before (L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3505)

```diff
-             tt === Zh.tb.TouchStart ? Ut && xt.add(At) : tt !== Zh.tb.TouchMove && xt.delete(At)
+             NN === Ue.ob.TouchStart ? KN && xN.add(VN) : NN !== Ue.ob.TouchMove && xN.delete(VN)
```

#### 297. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3508` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3508) · [Before (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3508)

```diff
-         Vt = Ht(Zh.tb.TouchStart);
+         PN = aN(Ue.ob.TouchStart);
```

#### 298. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3510` → after: `L3510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3510) · [Before (L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3510)

```diff
-         tt.preventDefault(), (0, hR.b)() || (ht.touchStarting(), Vt(tt))
+         NN.preventDefault(), (0, OO.e)() || (eN.touchStarting(), PN(NN))
```

#### 299. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3513` → after: `L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3513) · [Before (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3513)

```diff
-       }), Rt(tt, "touchmove", Ht(Zh.tb.TouchMove), At), Rt(tt, "touchend", Ht(Zh.tb.TouchEnd), At), Rt(tt, "touchcancel", Ht(Zh.tb.TouchCancel), At);
+       }), ON(NN, "touchmove", aN(Ue.ob.TouchMove), VN), ON(NN, "touchend", aN(Ue.ob.TouchEnd), VN), ON(NN, "touchcancel", aN(Ue.ob.TouchCancel), VN);
```

#### 300. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3516` → after: `L3516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3516) · [Before (L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3516)

```diff
-           bt(tt, ct(pt.pointerId), pt.clientX - Kt, pt.clientY - it, (0, VL.o)(IR(pt), pt.timeStamp))
+           uN(NN, EN(nN.pointerId), nN.clientX - TN, nN.clientY - hN, (0, mt.t)(JO(nN), nN.timeStamp))
```

#### 301. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3519` → after: `L3519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3519) · [Before (L3519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3519)

```diff
-         Qt = pt.pointerType, "mouse" === pt.pointerType && pt.target !== tt && ht.viewShown() && (0, mh.V)()
+         gN = nN.pointerType, "mouse" === nN.pointerType && nN.target !== NN && eN.viewShown() && (0, de.T)()
```

#### 302. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3521` → after: `L3521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3521) · [Before (L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3521)

```diff
-         "pen" === tt.pointerType && 0 === tt.button && (0, mh.m)() && (0, aL.A)() && (tt.preventDefault(), (0, hR.b)() || (Zt.set(tt.pointerId, {
+         "pen" === NN.pointerType && 0 === NN.button && (0, de.k)() && (0, qt.A)() && (NN.preventDefault(), (0, OO.e)() || (kN.set(NN.pointerId, {
```

#### 303. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3525` → after: `L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3525) · [Before (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3525)

```diff
-         }), ht.touchStarting(), zt(Zh.tb.TouchStart, tt)))
+         }), eN.touchStarting(), mN(Ue.ob.TouchStart, NN)))
```

#### 304. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3529` → after: `L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3529) · [Before (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3529)

```diff
-         Qt = (tt => It && "touch" === tt.pointerType && 0 === tt.buttons)(tt) ? "mouse" : tt.pointerType, Zt.has(tt.pointerId) && zt(Zh.tb.TouchMove, tt), "mouse" !== Qt && Yt() && Bt(tt, 0, 0)
+         gN = (NN => YN && "touch" === NN.pointerType && 0 === NN.buttons)(NN) ? "mouse" : NN.pointerType, kN.has(NN.pointerId) && mN(Ue.ob.TouchMove, NN), "mouse" !== gN && JN() && iN(NN, 0, 0)
```

#### 305. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3534` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3534) · [Before (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3534)

```diff
-       Rt(window, "pointerup", Et(Zh.tb.TouchEnd), At), Rt(window, "pointercancel", Et(Zh.tb.TouchCancel), At);
+       ON(window, "pointerup", WN(Ue.ob.TouchEnd), VN), ON(window, "pointercancel", WN(Ue.ob.TouchCancel), VN);
```

#### 306. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3543` → after: `L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3543) · [Before (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3543)

```diff
-           null !== tt && (Jt = !0, pt(Zh.tb.Resize, 0, tt.cssWidth, tt.cssHeight, (0, VL.i)(tt.renderScale))), qt(), ht.resized(), 0 === St && (St = requestAnimationFrame(tp))
+           null !== NN && (qN = !0, nN(Ue.ob.Resize, 0, NN.cssWidth, NN.cssHeight, (0, mt.l)(NN.renderScale))), RN(), eN.resized(), 0 === zN && (zN = requestAnimationFrame(AN))
```

#### 307. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3548` → after: `L3548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3548) · [Before (L3548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3548)

```diff
-         tt.isTrusted && (pt(Zh.tb.Focus, 0, 0, 0, 0), ht.viewShown() && (0, mh.V)())
+         NN.isTrusted && (nN(Ue.ob.Focus, 0, 0, 0, 0), eN.viewShown() && (0, de.T)())
```

#### 308. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3553` → after: `L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3553) · [Before (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3553)

```diff
-           (0, mh.J)(!1), jt = 0
+           (0, de.F)(!1), GN = 0
```

#### 309. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3561` → after: `L3561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3561) · [Before (L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3561)

```diff
-         hp(), (0, mh.l)();
+         nn(), (0, de.h)();
```

#### 310. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3567` → after: `L3567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3567) · [Before (L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3567)

```diff
-           for (const [ht, Lt] of Zt) pt(Zh.tb.TouchCancel, ct(ht), Lt.x, Lt.y, (0, VL.o)(0, tt));
+           for (const [eN, tN] of kN) nN(Ue.ob.TouchCancel, EN(eN), tN.x, tN.y, (0, mt.t)(0, NN));
```

#### 311. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3569` → after: `L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3569) · [Before (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3569)

```diff
-         })(Lt.timeStamp), pt(Zh.tb.Blur, Zh.p.KeepTouches, 0, 0, 0)), Gt && Lt.isTrusted && ((0, tR.k)((() => (0, aL.A)() && ht.viewShown()), (() => {
+         })(tN.timeStamp), nN(Ue.ob.Blur, Ue.o.KeepTouches, 0, 0, 0)), HN && tN.isTrusted && ((0, eO.h)((() => (0, qt.A)() && eN.viewShown()), (() => {
```

#### 312. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3578` → after: `L3578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3578) · [Before (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3578)

```diff
-         }), tR.e)), clearTimeout(Rp), Rp = window.setTimeout((() => {
+         }), eO.c)), clearTimeout(tn), tn = window.setTimeout((() => {
```

#### 313. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3586` → after: `L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3586) · [Before (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3586)

```diff
-         clearTimeout(Rp), clearTimeout(Ap), (0, tR.i)()
+         clearTimeout(tn), clearTimeout(On), (0, eO.g)()
```

#### 314. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3592` → after: `L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3592) · [Before (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3592)

```diff
-         document.hidden ? (pt(Zh.tb.Blur, 0, 0, 0, 0), Lp()) : document.hasFocus() && pt(Zh.tb.Focus, 0, 0, 0, 0)
+         document.hidden ? (nN(Ue.ob.Blur, 0, 0, 0, 0), en()) : document.hasFocus() && nN(Ue.ob.Focus, 0, 0, 0, 0)
```

#### 315. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3595-L3596` → after: `L3595-L3596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3595-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3595-L3596) · [Before (L3595-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3595-L3596)

```diff
-       }), Lt.push((0, hR.h)((() => {
-         hp(), pt(Zh.tb.Blur, Zh.p.Release, 0, 0, 0), ht.keysReleased(), rt(), lt = 0, Lp(), pt(Zh.tb.Joystick, 0, 0, 0, 0), document.hasFocus() && pt(Zh.tb.Focus, 0, 0, 0, 0)
+       }), tN.push((0, OO.g)((() => {
+         nn(), nN(Ue.ob.Blur, Ue.o.Release, 0, 0, 0), eN.keysReleased(), BN(), sN = 0, en(), nN(Ue.ob.Joystick, 0, 0, 0, 0), document.hasFocus() && nN(Ue.ob.Focus, 0, 0, 0, 0)
```

#### 316. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3598` → after: `L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3598) · [Before (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3598)

```diff
-       const bp = () => ot && !(0, mh.m)() ? Zh.rc.Lockless : Zh.rc.Released,
+       const Vn = () => XN && !(0, de.k)() ? Ue.oc.Lockless : Ue.oc.Released,
```

#### 317. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3600` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3600) · [Before (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3600)

```diff
-           Ut() && (Pt = !1, gt = !1), pt(Zh.tb.PointerLock, Ut() ? Zh.rc.Locked : bp(), 0, 0, 0), (0, mh.Q)(Ut())
+           KN() && (DN = !1, pN = !1), nN(Ue.ob.PointerLock, KN() ? Ue.oc.Locked : Vn(), 0, 0, 0), (0, de.M)(KN())
```

#### 318. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3605` → after: `L3605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3605) · [Before (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3605)

```diff
-         Pt ||= gt, gt = !1, (0, mh.t)()
+         DN ||= pN, pN = !1, (0, de.s)()
```

#### 319. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3608-L3610` → after: `L3608-L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3608-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3608-L3610) · [Before (L3608-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3608-L3610)

```diff
-       }), ot && Lt.push((0, mh.x)((() => {
-         pt(Zh.tb.PointerLock, bp(), 0, 0, 0)
-       }))), pp(), pt(document.hasFocus() ? Zh.tb.Focus : Zh.tb.Blur, 0, 0, 0, 0), Up(), () => {
+       }), XN && tN.push((0, de.u)((() => {
+         nN(Ue.ob.PointerLock, Vn(), 0, 0, 0)
+       }))), Nn(), nN(document.hasFocus() ? Ue.ob.Focus : Ue.ob.Blur, 0, 0, 0, 0), un(), () => {
```

#### 320. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3614-L3618` → after: `L3614-L3618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3614-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3614-L3618) · [Before (L3614-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3614-L3618)

```diff
-     var sR = ht(5509),
-       dR = ht(37357),
-       WR = ht(37345),
-       uR = ht(57);
-     const PR = new Map(LR.b.map(((tt, pt) => [tt, pt]))),
+     var CO = eN(5600),
+       MO = eN(37335),
+       DO = eN(37328),
+       pO = eN(65);
+     const vO = new Map(VO.e.map(((NN, nN) => [NN, nN]))),
```

#### 321. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3623` → after: `L3623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3623) · [Before (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3623)

```diff
-       return `${uR.b}${tt}`
+       return `${pO.e}${NN}`
```

#### 322. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3630` → after: `L3630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3630) · [Before (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3630)

```diff
-         const tt = "string" === typeof ht ? LR.f[ht] : void 0;
+         const NN = "string" === typeof eN ? VO.m[eN] : void 0;
```

#### 323. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3638` → after: `L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3638) · [Before (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3638)

```diff
-         for (const [tt, pt] of Object.entries(LR.c)) this.keys.set(tt, pt);
+         for (const [NN, nN] of Object.entries(VO.h)) this.keys.set(NN, nN);
```

#### 324. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3653` → after: `L3653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3653) · [Before (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3653)

```diff
-             At = Array.isArray(Rt) ? ZR(Rt) : LR.c[ht];
+             VN = Array.isArray(ON) ? QO(ON) : VO.h[eN];
```

#### 325. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3660-L3661` → after: `L3660-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3660-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3660-L3661) · [Before (L3660-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3660-L3661)

```diff
-           ht(Zh.tb.Binding, 0, 0, 0, Lt | Zh.l.Clear << 8);
-           for (const At of [...pt, ...null !== (Rt = LR.d[tt]) && void 0 !== Rt ? Rt : []]) {
+           eN(Ue.ob.Binding, 0, 0, 0, tN | Ue.n.Clear << 8);
+           for (const VN of [...nN, ...null !== (ON = VO.k[NN]) && void 0 !== ON ? ON : []]) {
```

#### 326. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3663` → after: `L3663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3663) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3663)

```diff
-             ht(Zh.tb.Binding, At, 0, 0, Lt | Zh.l.Add << 8)
+             eN(Ue.ob.Binding, VN, 0, 0, tN | Ue.n.Add << 8)
```

#### 327. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3670-L3671` → after: `L3670-L3671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3670-L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3670-L3671) · [Before (L3670-L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3670-L3671)

```diff
-         for (const Lt of LR.g)
-           for (const pt of null !== (tt = this.keys.get(LR.b[Lt])) && void 0 !== tt ? tt : []) {
+         for (const tN of VO.p)
+           for (const nN of null !== (NN = this.keys.get(VO.e[tN])) && void 0 !== NN ? NN : []) {
```

#### 328. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3677` → after: `L3677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3677) · [Before (L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3677)

```diff
-           for (const tt of null !== (pt = this.keys.get(Lt)) && void 0 !== pt ? pt : []) {
+           for (const NN of null !== (nN = this.keys.get(tN)) && void 0 !== nN ? nN : []) {
```

#### 329. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3687` → after: `L3687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3687) · [Before (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3687)

```diff
-             for (const pt of null !== (ht = this.keys.get(tt)) && void 0 !== ht ? ht : []) {
+             for (const nN of null !== (eN = this.keys.get(NN)) && void 0 !== eN ? eN : []) {
```

#### 330. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3694-L3695` → after: `L3694-L3695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3694-L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3694-L3695) · [Before (L3694-L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3694-L3695)

```diff
-     var NR = ht(7150),
-       wR = ht(40760);
+     var xO = eN(7222),
+       aO = eN(40781);
```

#### 331. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3699` → after: `L3699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3699) · [Before (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3699)

```diff
-       return "inGame" === Op.b.get("gameState") && !(0, cL.s)()
+       return "inGame" === dn.d.get("gameState") && !(0, Wt.v)()
```

#### 332. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3707` → after: `L3707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3707) · [Before (L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3707)

```diff
-         return ht ? `${tt} ${ht}` : String(tt)
+         return eN ? `${NN} ${eN}` : String(NN)
```

#### 333. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3713` → after: `L3713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3713) · [Before (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3713)

```diff
-       tt === Zh.V.InputAction && Lt === Zh.ob && zR.push(pt.getUint32(ht, !0))
+       NN === Ue.U.InputAction && tN === Ue.kb && zO.push(nN.getUint32(eN, !0))
```

#### 334. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3715-L3716` → after: `L3715-L3716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3715-L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3715-L3716) · [Before (L3715-L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3715-L3716)

```diff
-     var ER = ht(45604),
-       SR = ht(40011);
+     var AO = eN(45502),
+       NV = eN(39998);
```

#### 335. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3719-L3722` → after: `L3719-L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3719-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3719-L3722) · [Before (L3719-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3719-L3722)

```diff
-     var pA = ht(6014);
-     var hA = ht(40134),
-       LA = ht(45606),
-       RA = ht(9);
+     var tV = eN(6114);
+     var OV = eN(40119),
+       VV = eN(45504),
+       uV = eN(12);
```

#### 336. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3725` → after: `L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3725) · [Before (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3725)

```diff
-       const ht = RA.hb.encode(pt);
+       const eN = uV.ib.encode(nN);
```

#### 337. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3727` → after: `L3727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3727) · [Before (L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3727)

```diff
-         let ht = pt >= 0 ? 2 * pt : 2 * -pt - 1;
+         let eN = nN >= 0 ? 2 * nN : 2 * -nN - 1;
```

#### 338. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3735` → after: `L3735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3735) · [Before (L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3735)

```diff
-       const tt = ["length", 0, 1, 2, 191, 96, 7, !1, 3, 5, 6, 4, "a", void 0, "t", null, 159, "e", 60, "resolv", "then", 246, 57, "postCo", "okies", 157, "d", 8, 161, 75, !0, "_", "b", "c", 139, "h", 104, "f", 121, 247, 11, 9, 23, 243, 130, 1023, 55, 182, 65536, 10, 55296, 56320, … [truncated]
+       const NN = ["length", 0, 2, 245, 1, void 0, "p", "c", 23, "e", "resolv", "then", "postCo", "okies", "(c=ak(<~F$VU'", "9f)~><&85dBPL", "-module/from", "?", "b", 160, "d", 234, 5, 3, "g", 148, 4, "h", "a", 60, "=", ";", !1, 125, !0, 79, 35, 186, 7, 6];
```

#### 339. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3738-L3749` → after: `L3738-L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3738-L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3738-L3742) · [Before (L3738-L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3738-L3749)

```diff
-       "RE1supH" in pt && function(...pt) {
-         kt(pt[tt[0]] = tt[1], pt[tt[12]] = function(...ht) {
-           return kt(ht[tt[0]] = tt[8], ht[tt[4]] = {}), ht[tt[3]].length !== ht[tt[1]].length + ht[tt[2]].length ? tt[7] : pt[tt[5]](ht[tt[1]], ht[tt[2]], ht[tt[3]], tt[1], tt[1], tt[1], ht[tt[4]])
-         }, pt[tt[5]] = function(...ht) {
-           return kt(ht[tt[0]] = tt[6], ht[tt[6]] = tt[7]), ht[tt[9]] >= ht[tt[3]].length ? tt[30] : ht[tt[10]]["" + ht[tt[8]] + ht[tt[11]] + ht[tt[9]]] !== tt[13] ? ht[tt[10]]["" + ht[tt[8]] + ht[tt[11]] + ht[tt[9]]] : (ht[tt[3]][ht[tt[9]]] === ht[tt[1]][ht[tt[8]]] && ht[tt[3]][h … [truncated]
-         }, console.log(pt[tt[12]]))
-       }();
-       const Lt = (tt[1], RA[tt[14]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
-         Rt = (tt[1], RA[tt[14]])("QkFCWUxPTg=="),
-         At = (tt[1], RA[tt[14]])("QW5kZXNpdGU="),
-         bt = (tt[1], RA[tt[14]])("U21vb3RoIEdyYW5pdGU="),
-         Ut = (tt[1], RA[tt[14]])("RGlvcml0ZQ=="),
+       const tN = (NN[1], uV[NN[6]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
+         ON = (NN[1], uV[NN[6]])("QkFCWUxPTg=="),
+         VN = (NN[1], uV[NN[6]])("QW5kZXNpdGU="),
+         uN = (NN[1], uV[NN[6]])("U21vb3RoIEdyYW5pdGU="),
+         KN = (NN[1], uV[NN[6]])("RGlvcml0ZQ=="),
```

#### 340. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3751-L3765` → after: `L3744-L3745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3744-L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3744-L3745) · [Before (L3751-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3751-L3765)

```diff
-           "_fqVPPV" in pt && function(...pt) {
-             var ht;
-             kt(pt[tt[0]] = tt[1], ht = function(...pt) {
-               kt(pt[tt[0]] = tt[2], this.capacity = pt[tt[1]], this.length = tt[1], this.map = {}, this.head = tt[15], this.tail = tt[15])
-             }, ht.prototype.get = function(...pt) {
-               var ht;
-               return kt(pt[tt[0]] = tt[2], ht = this.map[pt[tt[1]]]), ht ? (this.remove(ht), this.insert(ht.key, ht.val), ht.val) : -tt[2]
-             }, ht.prototype.put = function(...pt) {
-               kt(pt[tt[0]] = tt[3], this.map[pt[tt[1]]] ? (this.remove(this.map[pt[tt[1]]]), this.insert(pt[tt[1]], pt[tt[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(pt[tt[1]], pt[tt[2]])) : (this.insert(pt[tt[1]], pt[tt[2]]), this.length++))
-             }, ht.prototype.remove = function(...pt) {
-               kt(pt[tt[0]] = tt[2], pt[tt[2]] = pt[tt[1]].prev, pt[-tt[16]] = pt[tt[1]].next), pt[-tt[16]] && (pt[-tt[16]].prev = pt[tt[2]]), pt[tt[2]] && (pt[tt[2]].next = pt[-tt[16]]), this.head === pt[tt[1]] && (this.head = pt[-tt[16]]), this.tail === pt[tt[1]] && (this.tail = … [truncated]
-             }, ht.prototype.insert = function(tt, pt) {
-               var ht = new List(tt, pt);
-               kt(this.tail ? (this.tail.next = ht, ht.prev = this.tail, this.tail = ht) : (this.tail = ht, this.head = ht), this.map[tt] = ht)
-             }, console.log(ht))
+           "Y90EkX" in nN && function(...nN) {
+             fN(nN[NN[0]] = NN[1], nN[NN[7]] = NN[14] + NN[15] + NN[16], nN[-NN[8]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + NN[17], nN[NN[2]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ … [truncated]
```

#### 341. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3771-L3781` → after: `L3751-L3752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3751-L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3751-L3752) · [Before (L3771-L3781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3771-L3781)

```diff
-             ["postJsonWithMetricsCookiesAndCustomRespons" + tt[17]]: et
-           }] = await Promise.all([Promise[tt[19] + tt[17]]()[tt[20]]((() => ("XrXzBsJ" in pt && function(...pt) {
-             pt[tt[0]] = tt[1]
-           }(), ht(1429)))), Promise[tt[19] + tt[17]]()[tt[20]](((...Lt) => (Lt[tt[0]] = tt[1], "GKvLbd" in pt && function() {
-             var pt = function(...pt) {
-               for (kt(pt[tt[0]] = tt[2], pt[tt[21]] = pt[tt[1]].length, pt[tt[3]] = [], pt[tt[8]] = tt[1]), pt[tt[11]] = tt[1]; pt[tt[11]] < pt[tt[21]]; pt[tt[11]]++) pt[tt[3]].push(pt[tt[11]] !== tt[1] && pt[tt[1]][pt[tt[11]]] > pt[tt[1]][pt[tt[11]] - tt[2]] ? pt[tt[3]][pt[tt[11 … [truncated]
-               for (pt[-tt[22]] = pt[tt[21]] - tt[2]; pt[-tt[22]] >= tt[1]; pt[-tt[22]]--) pt[-tt[22]] !== pt[tt[21]] - tt[2] && pt[tt[1]][pt[-tt[22]]] > pt[tt[1]][pt[-tt[22]] + tt[2]] && (pt[tt[3]][pt[-tt[22]]] = Math.max(pt[tt[3]][pt[-tt[22]]], pt[tt[3]][pt[-tt[22]] + tt[2]] + t … [truncated]
-               return pt[tt[8]]
-             };
-             console.log(pt)
-           }(), ht(1348))))]), mt = Ut.getHttpUrlFromWebSocketUrl(Lt.endpoint), Tt = Lt[tt[23] + tt[24]] === tt[15] ? tt[13] : await Lt[tt[23] + tt[24]]();
+             ["postJsonWithMetricsCookiesAndCustomRespons" + NN[9]]: FN
+           }] = await Promise.all([Promise[NN[10] + NN[9]]()[NN[11]]((() => eN(1448))), Promise[NN[10] + NN[9]]()[NN[11]]((() => eN(1375)))]), rN = KN.getHttpUrlFromWebSocketUrl(tN.endpoint), dN = null === tN[NN[12] + NN[13]] ? NN[5] : await tN[NN[12] + NN[13]]();
```

#### 342. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3787-L3794` → after: `L3758-L3759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3758-L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3758-L3759) · [Before (L3787-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3787-L3794)

```diff
-         "DUX9at" in pt && function(...pt) {
-           kt(pt[tt[0]] = tt[1], pt[-tt[29]] = function(...pt) {
-             for (kt(pt[tt[0]] = tt[2], pt[tt[12]] = tt[1], pt[tt[3]] = {}, pt[tt[8]] = tt[1], pt[tt[26]] = tt[1], pt[-tt[28]] = tt[1], pt[tt[10]] = pt[tt[1]].length), pt[-tt[25]] = tt[1]; pt[-tt[25]] < pt[tt[10]]; pt[-tt[25]]++) {
-               for (kt(pt[tt[3]] = {}, pt[tt[8]] = tt[1], pt[tt[26]] = tt[2]), pt[tt[27]] = pt[-tt[25]] + tt[2]; pt[tt[27]] < pt[tt[10]]; pt[tt[27]]++) pt[tt[1]][pt[-tt[25]]].x !== pt[tt[1]][pt[tt[27]]].x || pt[tt[1]][pt[-tt[25]]].y !== pt[tt[1]][pt[tt[27]]].y ? (pt[tt[1]][pt[-tt[ … [truncated]
-               kt(pt[tt[8]] += pt[tt[26]], pt[tt[12]] = Math.max(pt[tt[12]], pt[tt[8]]))
-             }
-             return pt[tt[12]]
-           }, console.log(pt[-tt[29]]))
+         "Hv6UoT" in nN && function(...nN) {
+           fN(nN[NN[0]] = NN[1], nN[NN[18]] = NN[14] + NN[15] + NN[16], nN[-NN[19]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + NN[17], nN[NN[2]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ … [truncated]
```

#### 343. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3804-L3811` → after: `L3769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3769) · [Before (L3804-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3804-L3811)

```diff
-             kt(pt[tt[0]] = tt[1], pt[tt[12]] = function(...ht) {
-               return kt(ht[tt[0]] = tt[3], ht[tt[12]] = [], ht[tt[8]] = ht[tt[1]].length, ht[tt[1]].sort(((tt, pt) => tt - pt)), pt[tt[2]](ht[tt[12]], [], tt[1], ht[tt[8]], ht[tt[1]], ht[tt[2]])), ht[tt[12]]
-             }, pt[tt[2]] = function(...ht) {
-               if (kt(ht[tt[0]] = tt[10], ht[tt[12]] = tt[15]), !(ht[tt[9]] < tt[1])) {
-                 if (ht[tt[9]] === tt[1]) return ht[tt[1]].push(ht[tt[2]]);
-                 for (ht[tt[6]] = ht[tt[3]]; ht[tt[6]] < ht[tt[8]] && !(ht[tt[11]][ht[tt[6]]] > ht[tt[9]]); ht[tt[6]]++) ht[tt[6]] > ht[tt[3]] && ht[tt[11]][ht[tt[6]]] === ht[tt[11]][ht[tt[6]] - tt[2]] || kt(ht[tt[12]] = Array.from(ht[tt[2]]), ht[tt[12]].push(ht[tt[11]][ht[tt[6]]] … [truncated]
-               }
-             }, console.log(pt[tt[12]]))
+             nN[NN[0]] = NN[1]
```

#### 344. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3813-L3814` → after: `L3771-L3772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3771-L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3771-L3772) · [Before (L3813-L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3813-L3814)

```diff
-           "Jwh1Ph4" in pt && At(), await Gt(ht, "/persisted/keep-alive", {
-             type: "Um",
+           "TuCBt4" + NN[9] in nN && VN(), await HN(eN, "/persisted/keep-alive", {
+             type: "Lr",
```

#### 345. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3816` → after: `L3774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3774) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3816)

```diff
-           }, tt[8])
+           }, NN[23])
```

#### 346. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3820` → after: `L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3802) · [Before (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3820)

```diff
-               if (pt[tt[0]] = tt[2], !pt[tt[1]]) return -tt[2];
+               if (nN[NN[0]] = NN[4], !nN[NN[1]]) return -NN[4];
```

#### 347. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3824-L3825` → after: `L3806-L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3806-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3806-L3807) · [Before (L3824-L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3824-L3825)

```diff
-               if (Lt === 1 / 0 || Rt === 1 / 0 || At > tt[2]) return 1 / 0;
-               return Math.max(Lt, Rt) + tt[2]
+               if (tN === 1 / 0 || ON === 1 / 0 || VN > NN[4]) return 1 / 0;
+               return Math.max(tN, ON) + NN[4]
```

#### 348. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3827` → after: `L3809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3809) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3827)

```diff
-             pt[tt[0]] = tt[1], window["__GLOBAL__HELPERS_" + tt[31]] = {
+             nN[NN[0]] = NN[1], window.__GLOBAL__HELPERS__ = {
```

#### 349. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3829` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3811) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3829)

```diff
-                 pt[tt[0]] = tt[2];
+                 nN[NN[0]] = NN[4];
```

#### 350. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3831` → after: `L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3813) · [Before (L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3831)

```diff
-                 for (let Lt of pt[tt[1]].replace(/[^w]/g, "").toLowerCase()) ht[Lt] = ht[Lt] + tt[2] || tt[2];
+                 for (let tN of nN[NN[1]].replace(/[^w]/g, "").toLowerCase()) eN[tN] = eN[tN] + NN[4] || NN[4];
```

#### 351. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3835` → after: `L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3817) · [Before (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3835)

```diff
-                 pt[tt[0]] = tt[3];
+                 nN[NN[0]] = NN[2];
```

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3837` → after: `L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3819) · [Before (L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3837)

```diff
-                   Lt = buildCharMap(pt[tt[2]]);
+                   tN = buildCharMap(nN[NN[4]]);
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3839-L3840` → after: `L3821-L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3821-L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3821-L3822) · [Before (L3839-L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3839-L3840)

```diff
-                   if (ht[Rt] !== Lt[Rt]) return tt[7];
-                 return Object.keys(ht).length !== Object.keys(Lt).length ? tt[7] : tt[30]
+                   if (eN[ON] !== tN[ON]) return NN[32];
+                 return Object.keys(eN).length !== Object.keys(tN).length ? NN[32] : NN[34]
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3843` → after: `L3825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3825) · [Before (L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3843)

```diff
-                 return pt[tt[0]] = tt[2], ht(pt[tt[1]]) !== 1 / 0
+                 return nN[NN[0]] = NN[4], eN(nN[NN[1]]) !== 1 / 0
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3848-L3881` → after: `L3830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3830) · [Before (L3848-L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3848-L3881)

```diff
-           "twZLqA" + tt[12] in pt && et(), console.warn(bt)
-         }
-       };
-       const et = (...pt) => (pt[tt[0]] = tt[3], Object.getOwnPropertyDescriptor(pt[tt[1]], pt[tt[2]]));
- 
-       function kt() {
-         kt = function() {}
-       }
-       UA = () => {
-         if ((tt[1], RA.K)(), et(navigator, Lt) !== tt[13]) {
-           function ht(...pt) {
-             kt(pt[tt[0]] = tt[1], pt[tt[32]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", pt[tt[33]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", pt[tt[3]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199) … [truncated]
-           }
-           return "Jq0i0n" in pt && ht(), At
-         }
-         if (et(window, Rt) === tt[13]) {
- ... (18 more removed lines; see GitHub link above)
+           return "K45L5_" in nN && HN(), uN
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3885-L3892` → after: `L3834-L3846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3834-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3834-L3846) · [Before (L3885-L3892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3885-L3892)

```diff
-         "Olq74Jv" in pt && function(...pt) {
-           kt(pt[tt[0]] = tt[1], pt[-tt[9]] = function(...pt) {
-             if (kt(pt[tt[0]] = tt[2], pt[tt[34]] = pt[tt[1]].length), pt[tt[34]] < tt[3]) return tt[1];
-             if (kt(pt[tt[32]] = Math.max(...pt[tt[1]]), pt[tt[8]] = Math.min(...pt[tt[1]])), pt[tt[32]] === pt[tt[8]]) return tt[1];
-             for (kt(pt[tt[38]] = Array(pt[tt[34]] - tt[2]).fill(Number.MAX_SAFE_INTEGER), pt[tt[39]] = Array(pt[tt[34]] - tt[2]).fill(Number.MIN_SAFE_INTEGER), pt[tt[37]] = Math.ceil((pt[tt[32]] - pt[tt[8]]) / (pt[tt[34]] - tt[2])), pt[tt[36]] = tt[1]), pt[tt[35]] = tt[1]; pt[tt[ … [truncated]
-             for (kt(pt[tt[41]] = Number.MIN_SAFE_INTEGER, pt[-tt[42]] = pt[tt[8]]), pt[tt[40]] = tt[1]; pt[tt[40]] < pt[tt[34]] - tt[2]; pt[tt[40]]++) pt[tt[38]][pt[tt[40]]] === Number.MAX_SAFE_INTEGER && pt[tt[39]][pt[tt[40]]] === Number.MIN_SAFE_INTEGER || kt(pt[tt[41]] = Math. … [truncated]
-             return pt[tt[41]] = Math.max(pt[tt[41]], pt[tt[32]] - pt[-tt[42]]), pt[tt[41]]
-           }, console.log(pt[-tt[9]]))
+         "Vqhndb" in nN && function(...nN) {
+           fN(nN[NN[0]] = NN[1], nN[-NN[35]] = function(...eN) {
+             return eN[NN[0]] = NN[2], nN[-NN[33]]({}, eN[NN[1]], eN[NN[4]])
+           }, nN[-NN[33]] = function(...eN) {
+             if (fN(eN[NN[0]] = NN[23], eN[NN[23]] = {}), eN[NN[1]][eN[NN[4]] + eN[NN[2]]] !== NN[5]) return eN[NN[1]][eN[NN[4]] + eN[NN[2]]];
+             if (eN[NN[4]] === eN[NN[2]]) return NN[34];
+             for (eN[NN[18]] = NN[1]; eN[NN[18]] < eN[NN[4]].length; eN[NN[18]]++) eN[NN[23]][eN[NN[4]][eN[NN[18]]]] === NN[5] && (eN[NN[23]][eN[NN[4]][eN[NN[18]]]] = NN[1]), eN[NN[23]][eN[NN[2]][eN[NN[18]]]] === NN[5] && (eN[NN[23]][eN[NN[2]][eN[NN[18]]]] = NN[1]), fN(eN[NN[23]][ … [truncated]
+             for (eN[-NN[35]] in eN[NN[23]])
+               if (eN[NN[23]][eN[-NN[35]]] !== NN[1]) return eN[NN[1]][eN[NN[4]] + eN[NN[2]]] = NN[32], NN[32];
+             for (eN[NN[20]] = NN[4]; eN[NN[20]] < eN[NN[4]].length; eN[NN[20]]++)
+               if (nN[-NN[33]](eN[NN[1]], eN[NN[4]].substr(NN[1], eN[NN[20]]), eN[NN[2]].substr(NN[1], eN[NN[20]])) && nN[-NN[33]](eN[NN[1]], eN[NN[4]].substr(eN[NN[20]]), eN[NN[2]].substr(eN[NN[20]])) || nN[-NN[33]](eN[NN[1]], eN[NN[4]].substr(NN[1], eN[NN[20]]), eN[NN[2]].substr … [truncated]
+             return eN[NN[1]][eN[NN[4]] + eN[NN[2]]] = NN[32], NN[32]
+           }, console.log(nN[-NN[35]]))
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3898-L3973` → after: `L3852-L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3852-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3852-L3853) · [Before (L3898-L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3898-L3973)

```diff
-             } = await Promise[tt[19] + tt[17]]()[tt[20]](((...Lt) => (Lt[tt[0]] = tt[1], "rZwX9wP" in pt && function() {
-               ! function(...pt) {
-                 function ht(...pt) {
-                   for (kt(pt[tt[0]] = tt[2], pt[tt[2]] = [], pt[-tt[43]] = tt[1], pt[tt[8]] = pt[tt[1]].length, pt[tt[26]] = tt[13], pt[tt[44]] = tt[13]); pt[-tt[43]] < pt[tt[8]];) kt(pt[tt[26]] = pt[tt[1]].charCodeAt(pt[-tt[43]]++), pt[tt[26]] >= tt[50] && pt[tt[26]] <= 56319 && … [truncated]
-                   return pt[tt[2]]
-                 }
- 
-                 function Lt(...ht) {
-                   for (kt(ht[tt[0]] = tt[2], ht[tt[47]] = ht[tt[1]].length, ht[tt[46]] = -tt[2], ht[tt[8]] = tt[13], ht[tt[26]] = ""); ++ht[tt[46]] < ht[tt[47]];) ht[tt[8]] = ht[tt[1]][ht[tt[46]]], ht[tt[8]] > 65535 && kt(ht[tt[8]] -= tt[48], ht[tt[26]] += pt[tt[12]](ht[tt[8]] >> … [truncated]
-                   return ht[tt[26]]
-                 }
- 
-                 function Rt(pt) {
-                   if (pt >= tt[50] && pt <= 57343) throw Error("Lone surrogate U+" + pt.toString(tt[73]).toUpperCase() + " is not a scalar value")
-                 }
- 
- ... (60 more removed lines; see GitHub link above)
+             } = await Promise[NN[10] + NN[9]]()[NN[11]]((() => eN(2190)));
+           await VN("Block image post", (() => HN(tN, "/images/" + ON + ".png", {
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3975` → after: `L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3855) · [Before (L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3975)

```diff
-           }, tt[1]))), 8e3)
+           }, NN[1])), 8e3)
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3978-L3990` → after: `L3858-L3862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3858-L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3858-L3862) · [Before (L3978-L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3978-L3990)

```diff
-             kt(pt[tt[0]] = tt[1], pt[tt[74]] = function(...pt) {
-               for (kt(pt[tt[0]] = tt[2], pt[tt[2]] = pt[tt[1]].length, pt[tt[3]] = [], pt[-tt[73]] = tt[1], pt[tt[26]] = tt[1], pt[tt[1]].sort(((tt, pt) => tt - pt))), pt[tt[17]] = tt[1]; pt[tt[17]] < pt[tt[2]]; pt[tt[17]]++)
-                 if (!(pt[tt[17]] > tt[1] && pt[tt[1]][pt[tt[17]]] === pt[tt[1]][pt[tt[17]] - tt[2]]))
-                   for (kt(pt[-tt[73]] = pt[tt[17]] + tt[2], pt[tt[26]] = pt[tt[2]] - tt[2]); pt[-tt[73]] < pt[tt[26]];)
-                     if (pt[tt[1]][pt[tt[17]]] + pt[tt[1]][pt[-tt[73]]] + pt[tt[1]][pt[tt[26]]] < tt[1]) pt[-tt[73]]++;
-                     else if (pt[tt[1]][pt[tt[17]]] + pt[tt[1]][pt[-tt[73]]] + pt[tt[1]][pt[tt[26]]] > tt[1]) pt[tt[26]]--;
-               else {
-                 for (pt[tt[3]].push([pt[tt[1]][pt[tt[17]]], pt[tt[1]][pt[-tt[73]]], pt[tt[1]][pt[tt[26]]]]); pt[-tt[73]] < pt[tt[26]] && pt[tt[1]][pt[-tt[73]]] === pt[tt[1]][pt[-tt[73]] + tt[2]];) pt[-tt[73]]++;
-                 for (; pt[-tt[73]] < pt[tt[26]] && pt[tt[1]][pt[tt[26]]] === pt[tt[1]][pt[tt[26]] - tt[2]];) pt[tt[26]]--;
-                 kt(pt[-tt[73]]++, pt[tt[26]]--)
-               }
-               return pt[tt[3]]
-             }, console.log(pt[tt[74]]))
+             fN(nN[NN[0]] = NN[1], nN[NN[23]] = function(...eN) {
+               return fN(eN[NN[0]] = NN[23], eN[-NN[36]] = {}), eN[NN[2]].length !== eN[NN[1]].length + eN[NN[4]].length ? NN[32] : nN[NN[37]](eN[NN[1]], eN[NN[4]], eN[NN[2]], NN[1], NN[1], NN[1], eN[-NN[36]])
+             }, nN[NN[37]] = function(...eN) {
+               return fN(eN[NN[0]] = NN[38], eN[NN[38]] = NN[32]), eN[NN[22]] >= eN[NN[2]].length ? NN[34] : eN[NN[39]]["" + eN[NN[23]] + eN[NN[26]] + eN[NN[22]]] !== NN[5] ? eN[NN[39]]["" + eN[NN[23]] + eN[NN[26]] + eN[NN[22]]] : (eN[NN[2]][eN[NN[22]]] === eN[NN[1]][eN[NN[23]]] & … [truncated]
+             }, console.log(nN[NN[23]]))
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3992` → after: `L3864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3864) · [Before (L3992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3992)

```diff
-           "VbxoYaj" in pt && et(), console.error(tt[75] + tt[76] + "post failed:", At)
+           "aFODtj" in nN && FN(), console.error("Block image post failed:", uN)
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3996-L3997` → after: `L3868-L3869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3868-L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3868-L3869) · [Before (L3996-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3996-L3997)

```diff
-     var eA = ht(45537);
-     const kA = 1e3 * eA.d.seatReservationSeconds - 3e3;
+     var rV = eN(45453);
+     const dV = 1e3 * rV.b.seatReservationSeconds - 3e3;
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4002-L4004` → after: `L3874-L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3874-L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3874-L3876) · [Before (L4002-L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4002-L4004)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
-         const bt = null !== (Rt = At.fetch) && void 0 !== Rt ? Rt : fetch;
-         this.seat = (0, qL.g)(tt.endpoint, tt.roomName, tt.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
+         const uN = null !== (ON = VN.fetch) && void 0 !== ON ? ON : fetch;
+         this.seat = (0, Xt.h)(NN.endpoint, NN.roomName, NN.joinOptions, {
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4025` → after: `L3897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3897) · [Before (L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4025)

```diff
-         (0, th.s)(tt);
+         (0, ne.u)(NN);
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4028` → after: `L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3900) · [Before (L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4028)

```diff
-             this.abort((0, th.e)(tt))
+             this.abort((0, ne.f)(NN))
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4037` → after: `L3909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3909) · [Before (L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4037)

```diff
-           if ((0, th.s)(tt), !pt) throw Rt;
+           if ((0, ne.u)(NN), !nN) throw ON;
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4042` → after: `L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3914) · [Before (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4042)

```diff
-         if ((0, th.s)(tt), !(this.ageMs() > kA)) return this.use = "taken", Lt;
+         if ((0, ne.u)(NN), !(this.ageMs() > dV)) return this.use = "taken", tN;
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4050` → after: `L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3922) · [Before (L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4050)

```diff
-           if (!(ht instanceof hp.m) || ht.code !== Lt.c.duplicateLobbyNameError.code || 0 === Rt) throw ht;
+           if (!(eN instanceof nn.l) || eN.code !== tN.b.duplicateLobbyNameError.code || 0 === ON) throw eN;
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4062` → after: `L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3934) · [Before (L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4062)

```diff
-           QV: Math.round(this.ageMs())
+           uE: Math.round(this.ageMs())
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4071` → after: `L3943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3943) · [Before (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4071)

```diff
-         const pt = null !== (tt = this.answeredAt) && void 0 !== tt ? tt : {
+         const nN = null !== (NN = this.answeredAt) && void 0 !== NN ? NN : {
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4076` → after: `L3948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3948) · [Before (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4076)

```diff
-         return Math.max(0, 1e3 * eA.d.seatReservationSeconds - ht)
+         return Math.max(0, 1e3 * rV.b.seatReservationSeconds - eN)
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4082` → after: `L3954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3954) · [Before (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4082)

```diff
-         (0, th.i)(this.follow.controller, tt)
+         (0, ne.m)(this.follow.controller, NN)
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4085-L4086` → after: `L3957-L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3957-L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3957-L3958) · [Before (L4085-L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4085-L4086)

```diff
-     var TA = ht(39677),
-       OA = ht(45610);
+     var BV = eN(39653),
+       jV = eN(45513);
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4118` → after: `L3990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3990) · [Before (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4118)

```diff
-         if (tt === Zh.Qd.Retire) return void(Lt && !Lt.gone && (this.endWorker(pt), Lt.started = !1, this.giveUp(pt, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (NN === Ue.de.Retire) return void(tN && !tN.gone && (this.endWorker(nN), tN.started = !1, this.giveUp(nN, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4123` → after: `L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3995) · [Before (L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4123)

```diff
-         tt === Zh.Qd.Mesh && Lt.heapRetries > 0 && (Lt.heapRetries--, bt = this.pooled(At, !0)), bt ??= this.buffer(At), new Uint8Array(bt, 0, At).set(ht), Rt.postMessage({
+         NN === Ue.de.Mesh && tN.heapRetries > 0 && (tN.heapRetries--, uN = this.pooled(VN, !0)), uN ??= this.buffer(VN), new Uint8Array(uN, 0, VN).set(eN), ON.postMessage({
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4167` → after: `L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4039) · [Before (L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4167)

```diff
-         if (pt.startsWithoutResult >= fA) return void this.giveUp(tt, `failed to start ${fA} times in a row`, "no meshing worker would start");
+         if (nN.startsWithoutResult >= hV) return void this.giveUp(NN, `failed to start ${hV} times in a row`, "no meshing worker would start");
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4173` → after: `L4045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4045) · [Before (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4173)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${tt} did not start`, At), void this.failStart(tt, `it did not start: ${(0,TA.i)(At)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${NN} did not start`, VN), void this.failStart(NN, `it did not start: ${(0,BV.o)(VN)}`)
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4192` → after: `L4064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4064) · [Before (L4192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4192)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${tt} could not be sent the module`, At), Rt.terminate(), pt.worker = null, void this.failStart(tt, `it could not be sent the module: ${(0,TA.i)(At)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${NN} could not be sent the module`, VN), ON.terminate(), nN.worker = null, void this.failStart(NN, `it could not be sent the module: ${(0,BV.o)(VN)}`)
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4194-L4195` → after: `L4066-L4067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4066-L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4066-L4067) · [Before (L4194-L4195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4194-L4195)

```diff
-         pt.watch = new OA.d(OA.b, (pt => {
-           this.lose(tt, (0, OA.e)(pt), (() => {
+         nN.watch = new jV.f(jV.d, (nN => {
+           this.lose(NN, (0, jV.g)(nN), (() => {
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4204` → after: `L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4076) · [Before (L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4204)

```diff
-             qA(ht), ht.started = !0, this.options.write(0, Zh.Md.WorkerStarted, 0, tt, 0, KA);
+             YV(eN), eN.started = !0, this.options.write(0, Ue.$d.WorkerStarted, 0, NN, 0, RV);
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4214` → after: `L4086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4086) · [Before (L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4214)

```diff
-             const Lt = pt.status === Zh.xb.Trapped;
+             const tN = nN.status === Ue.qb.Trapped;
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4217` → after: `L4089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4089) · [Before (L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4217)

```diff
-               else if (ht.startsWithoutResult = 0, ht.trapsWithoutResult = 0, pt.status === Zh.xb.Refused) {
+               else if (eN.startsWithoutResult = 0, eN.trapsWithoutResult = 0, nN.status === Ue.qb.Refused) {
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4224` → after: `L4096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4096) · [Before (L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4224)

```diff
-                 this.countFailedJob(xh.d.test(ht), "light_refused_input", ht), this.logRefusal(tt, ht)
+                 this.countFailedJob(ae.e.test(eN), "light_refused_input", eN), this.logRefusal(NN, eN)
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4226` → after: `L4098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4098) · [Before (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4226)

```diff
-               pt.status === Zh.xb.HeapRefused && (ht.heapRetries = Math.min(ht.heapRetries + 1, 4), this.logHeapRefusal(tt))
+               nN.status === Ue.qb.HeapRefused && (eN.heapRetries = Math.min(eN.heapRetries + 1, 4), this.logHeapRefusal(NN))
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4228` → after: `L4100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4100) · [Before (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4228)

```diff
-             if (this.options.write(pt.jobId, Zh.Md.JobResult, pt.status, tt, pt.workerUs, new Uint8Array(pt.bytes, 0, pt.len)), this.recycle(pt.bytes), pt.spare && this.recycle(pt.spare), !Lt) break;
+             if (this.options.write(nN.jobId, Ue.$d.JobResult, nN.status, NN, nN.workerUs, new Uint8Array(nN.bytes, 0, nN.len)), this.recycle(nN.bytes), nN.spare && this.recycle(nN.spare), !tN) break;
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4230` → after: `L4102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4102) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4230)

```diff
-               this.lose(tt, `the tables trapped its wasm: ${pt.trap}`);
+               this.lose(NN, `the tables trapped its wasm: ${nN.trap}`);
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4235` → after: `L4107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4107) · [Before (L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4235)

```diff
-             ht.gone ||= Rt, this.lose(tt, `a job trapped its wasm: ${pt.trap}`), Rt && this.giveUp(tt, `trapped ${ht.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             eN.gone ||= ON, this.lose(NN, `a job trapped its wasm: ${nN.trap}`), ON && this.giveUp(NN, `trapped ${eN.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4250-L4251` → after: `L4122-L4123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4122-L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4122-L4123) · [Before (L4250-L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4250-L4251)

```diff
-         const Lt = (null !== (ht = this.refusals.get(pt)) && void 0 !== ht ? ht : 0) + 1;
-         this.refusals.set(pt, Lt), (0, YL.r)(Lt) && console.warn(`[bloxd-wasm-client] meshing worker ${tt} refused a chunk (${Lt} so far for this reason): ${pt}`)
+         const tN = (null !== (eN = this.refusals.get(nN)) && void 0 !== eN ? eN : 0) + 1;
+         this.refusals.set(nN, tN), (0, it.z)(tN) && console.warn(`[bloxd-wasm-client] meshing worker ${NN} refused a chunk (${tN} so far for this reason): ${nN}`)
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4254` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4126) · [Before (L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4254)

```diff
-         this.heapRefusals++, (0, YL.r)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${tt} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, it.z)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${NN} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4261` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4133) · [Before (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4261)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${tt} ${pt}: giving up on it`), this.slots.every((tt => tt.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${NN} ${nN}: giving up on it`), this.slots.every((NN => NN.gone))) {
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4269` → after: `L4141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4141) · [Before (L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4269)

```diff
-               return `worker ${pt} ${null!==(ht=null===(Lt=tt.goneFor)||void 0===Lt?void 0:Lt.why)&&void 0!==ht?ht:"went"}`
+               return `worker ${nN} ${null!==(eN=null===(tN=NN.goneFor)||void 0===tN?void 0:tN.why)&&void 0!==eN?eN:"went"}`
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4271-L4272` → after: `L4143-L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4143-L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4143-L4144) · [Before (L4271-L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4271-L4272)

```diff
-             Rt = 1 === tt.size ? ht : `no meshing worker is left (${pt.join(", ")})`;
-           this.options.fail(null === Lt.lastLoss ? Rt : `${Rt} (last loss: ${Lt.lastLoss})`)
+             ON = 1 === NN.size ? eN : `no meshing worker is left (${nN.join(", ")})`;
+           this.options.fail(null === tN.lastLoss ? ON : `${ON} (last loss: ${tN.lastLoss})`)
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4276` → after: `L4148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4148) · [Before (L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4276)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${tt} was lost: ${pt}`), this.endWorker(tt), this.slots[tt].lastLoss = pt, this.stopped || (ht ? ht() : this.options.onWorkerLost(pt), this.tellLost(tt), this.restart(tt))
+         console.warn(`[bloxd-wasm-client] meshing worker ${NN} was lost: ${nN}`), this.endWorker(NN), this.slots[NN].lastLoss = nN, this.stopped || (eN ? eN() : this.options.onWorkerLost(nN), this.tellLost(NN), this.restart(NN))
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4296` → after: `L4168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4168) · [Before (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4296)

```diff
-         pt.started && (pt.started = !1, this.options.write(0, Zh.Md.WorkerLost, 0, tt, 0, KA))
+         nN.started && (nN.started = !1, this.options.write(0, Ue.$d.WorkerLost, 0, NN, 0, RV))
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4300` → after: `L4172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4172) · [Before (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4300)

```diff
-         return null !== (pt = this.pooled(tt)) && void 0 !== pt ? pt : new ArrayBuffer(Math.max(16384, tt))
+         return null !== (nN = this.pooled(NN)) && void 0 !== nN ? nN : new ArrayBuffer(Math.max(16384, NN))
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4326-L4332` → after: `L4198-L4204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4198-L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4198-L4204) · [Before (L4326-L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4326-L4332)

```diff
-     var IA = ht(40002),
-       QA = ht(40022),
-       YA = ht(45616),
-       BA = ht(45621),
-       DA = (ht(40052), ht(39749)),
-       MA = ht(45626),
-       CA = ht(40167);
+     var JV = eN(39989),
+       iV = eN(40014),
+       wV = eN(45520),
+       ZV = eN(45523),
+       bV = (eN(40041), eN(39726)),
+       GV = eN(45532),
+       sV = eN(40154);
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4340` → after: `L4212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4212) · [Before (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4340)

```diff
-       const pt = await (0, MA.m)(tt);
+       const nN = await (0, GV.h)(NN);
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4346` → after: `L4218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4218) · [Before (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4346)

```diff
-         } = (0, CA.r)(pt);
+         } = (0, sV.m)(nN);
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4359` → after: `L4231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4231) · [Before (L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4359)

```diff
-         this.session = tt, this.sources = pt, this.warn = ht, this.load = Lt, this.nextPoll = 0, this.Wr = !1, this.warned = new Set
+         this.session = NN, this.sources = nN, this.warn = eN, this.load = tN, this.nextPoll = 0, this.SB = !1, this.warned = new Set
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4370` → after: `L4242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4242) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4370)

```diff
-         this.Wr = !0
+         this.SB = !0
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4376` → after: `L4248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4248) · [Before (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4376)

```diff
-           if (Gt = await this.sources.blockImageUrl(tt), null === Gt) throw new Error(`block image ${tt} has no URL`);
+           if (HN = await this.sources.blockImageUrl(NN), null === HN) throw new Error(`block image ${NN} has no URL`);
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4380-L4381` → after: `L4252-L4253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4252-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4252-L4253) · [Before (L4380-L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4380-L4381)

```diff
-           const pt = null !== (et = Gt) && void 0 !== et ? et : `block image ${tt}`;
-           this.warned.has(pt) || (this.warned.add(pt), this.warn(`sun shadow plane texture ${pt} didn't load: its blocks cast no shadow`, kt))
+           const nN = null !== (FN = HN) && void 0 !== FN ? FN : `block image ${NN}`;
+           this.warned.has(nN) || (this.warned.add(nN), this.warn(`sun shadow plane texture ${nN} didn't load: its blocks cast no shadow`, fN))
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4383-L4394` → after: `L4255-L4266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4255-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4255-L4266) · [Before (L4383-L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4383-L4394)

```diff
-         this.Wr || this.session.setSunShadowTexture(tt, pt, null !== (ht = null === (Lt = Ut) || void 0 === Lt ? void 0 : Lt.width) && void 0 !== ht ? ht : 0, null !== (Rt = null === (At = Ut) || void 0 === At ? void 0 : At.height) && void 0 !== Rt ? Rt : 0, null === (bt = Ut) || … [truncated]
-       }
-     }
-     var sA = ht(39905),
-       dA = ht(40148),
-       WA = ht(45628),
-       uA = ht(45635),
-       PA = ht(40156),
-       gA = ht(40161),
-       FA = ht(37503),
-       nA = ht(37272),
-       vA = ht(45648);
+         this.SB || this.session.setSunShadowTexture(NN, nN, null !== (eN = null === (tN = KN) || void 0 === tN ? void 0 : tN.width) && void 0 !== eN ? eN : 0, null !== (ON = null === (VN = KN) || void 0 === VN ? void 0 : VN.height) && void 0 !== ON ? ON : 0, null === (uN = KN) || … [truncated]
+       }
+     }
+     var CV = eN(39889),
+       MV = eN(40136),
+       DV = eN(45538),
+       pV = eN(45546),
+       vV = eN(40143),
+       IV = eN(40150),
+       SV = eN(37491),
+       kV = eN(37273),
+       UV = eN(45557);
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4398-L4399` → after: `L4270-L4271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4270-L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4270-L4271) · [Before (L4398-L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4398-L4399)

```diff
-     var wA = ht(39934),
-       xA = ht(45518);
+     var aV = eN(39922),
+       PV = eN(45429);
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4451` → after: `L4323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4323) · [Before (L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4451)

```diff
-     var zA = ht(45651);
+     var zV = eN(45559);
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4457` → after: `L4329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4329) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4457)

```diff
-         aux: Zh.fc.AdStart | (tt ? Zh.fc.PreventMovement : 0),
+         aux: Ue.ec.AdStart | (NN ? Ue.ec.PreventMovement : 0),
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4461-L4464` → after: `L4333-L4336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4333-L4336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4333-L4336) · [Before (L4461-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4461-L4464)

```diff
-     var JA = ht(37234),
-       tb = ht(5336),
-       pb = ht(938),
-       hb = ht(5435);
+     var nu = eN(37248),
+       eu = eN(5421),
+       tu = eN(963),
+       Ou = eN(5516);
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4479` → after: `L4351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4351) · [Before (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4479)

```diff
-     var Ub = ht(45653);
+     var Fu = eN(45567);
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4498` → after: `L4370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4370) · [Before (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4498)

```diff
-           own: tt.includes(lL.e),
+           own: NN.includes(ct.c),
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4509` → after: `L4381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4381) · [Before (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4509)

```diff
-         })), this.channel = (null !== (pt = tt.openChannel) && void 0 !== pt ? pt : lL.w)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (nN = NN.openChannel) && void 0 !== nN ? nN : ct.z)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4521-L4522` → after: `L4393-L4394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4393-L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4393-L4394) · [Before (L4521-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4521-L4522)

```diff
-           })).catch((tt => (null !== pt && (0, lL.r)(pt), ht(tt), null)))
-         }((() => this.host.load(pt).then((tt => (tt.setGamePackConfirm(this.confirm), this.landed = tt, tt)))), pt ? this.host.store : null, this.host.Km), this.landRequest(this.requested), this.requested
+           })).catch((NN => (null !== nN && (0, ct.s)(nN), eN(NN), null)))
+         }((() => this.host.load(nN).then((NN => (NN.setGamePackConfirm(this.confirm), this.landed = NN, NN)))), nN ? this.host.store : null, this.host.Yr), this.landRequest(this.requested), this.requested
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4530` → after: `L4402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4402) · [Before (L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4530)

```diff
-           return null !== (tt = this.requested) && void 0 !== tt ? tt : null
+           return null !== (NN = this.requested) && void 0 !== NN ? NN : null
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4538-L4543` → after: `L4410-L4415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4410-L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4410-L4415) · [Before (L4538-L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4538-L4543)

```diff
-     var eb = ht(39795),
-       kb = ht(4e4),
-       mb = ht(6420),
-       Tb = ht(40273),
-       Ob = ht(42152);
-     const rb = yh.mb + 1,
+     var ru = eN(39770),
+       du = eN(39980),
+       Lu = eN(6474),
+       Bu = eN(40282),
+       ju = eN(42162);
+     const Tu = Qe.ib + 1,
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4551` → after: `L4423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4423) · [Before (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4551)

```diff
-         ht.length >= yh.ib && ht[0] > 0 && (0, RR.j)("remesh", `${ht[0]} core records lost to a full log`);
+         eN.length >= Qe.eb && eN[0] > 0 && (0, uO.l)("remesh", `${eN[0]} core records lost to a full log`);
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4553-L4554` → after: `L4425-L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4425-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4425-L4426) · [Before (L4553-L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4553-L4554)

```diff
-         for (let Rt = yh.ib; Rt + yh.mb <= ht.length; Rt += yh.mb) {
-           for (let tt = Rt; tt < Rt + yh.mb; tt++) Lt.push(ht[tt]);
+         for (let ON = Qe.eb; ON + Qe.ib <= eN.length; ON += Qe.ib) {
+           for (let NN = ON; NN < ON + Qe.ib; NN++) tN.push(eN[NN]);
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4565` → after: `L4437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4437) · [Before (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4565)

```diff
-           Rt = (0, Ob.f)(Lt[tt + 1], Lt[tt + 2], Lt[tt + 3]),
+           ON = (0, ju.e)(tN[NN + 1], tN[NN + 2], tN[NN + 3]),
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4567` → after: `L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4439) · [Before (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4567)

```diff
-           bt = Lt[tt + yh.mb];
+           uN = tN[NN + Qe.ib];
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4569` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4441) · [Before (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4569)

```diff
-           case yh.Ub.Edit:
+           case Qe.Nb.Edit:
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4572-L4573` → after: `L4444-L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4444-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4444-L4445) · [Before (L4572-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4572-L4573)

```diff
-           case yh.Ub.Sent:
-             this.latest.set(Rt, At), this.log.sent(Rt, At, Lt[tt + 5], Lt[tt + 6], Lt[tt + 7], null !== (ht = this.unshown.get(Rt)) && void 0 !== ht ? ht : Ob.d, bt);
+           case Qe.Nb.Sent:
+             this.latest.set(ON, VN), this.log.sent(ON, VN, tN[NN + 5], tN[NN + 6], tN[NN + 7], null !== (eN = this.unshown.get(ON)) && void 0 !== eN ? eN : ju.b, uN);
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4575` → after: `L4447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4447) · [Before (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4575)

```diff
-           case yh.Ub.Done: {
+           case Qe.Nb.Done: {
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4581` → after: `L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4453) · [Before (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4581)

```diff
-           case yh.Ub.Failed: {
+           case Qe.Nb.Failed: {
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4586` → after: `L4458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4458) · [Before (L4586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4586)

```diff
-           case yh.Ub.Shown:
+           case Qe.Nb.Shown:
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4589` → after: `L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4461) · [Before (L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4589)

```diff
-           case yh.Ub.Replaced:
+           case Qe.Nb.Replaced:
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4592` → after: `L4464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4464) · [Before (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4592)

```diff
-           case yh.Ub.Emptied:
+           case Qe.Nb.Emptied:
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4596` → after: `L4468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4468) · [Before (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4596)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${Lt[tt]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${tN[NN]}`)
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4608-L4609` → after: `L4480-L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4480-L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4480-L4481) · [Before (L4608-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4608-L4609)

```diff
-     var qb = ht(5624),
-       ob = ht(44235);
+     var Yu = eN(5702),
+       gu = eN(44203);
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4615` → after: `L4487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4487) · [Before (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4615)

```diff
-         this.options = tt, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
+         this.options = NN, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4619` → after: `L4491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4491) · [Before (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4619)

```diff
-           if (tt === Zh.Qd.WorldgenSeed) {
+           if (NN === Ue.de.WorldgenSeed) {
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4630` → after: `L4502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4502) · [Before (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4630)

```diff
-           } else if (tt === Zh.Qd.Generate) {
+           } else if (NN === Ue.de.Generate) {
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4632-L4633` → after: `L4504-L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4504-L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4504-L4505) · [Before (L4632-L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4632-L4633)

```diff
-           const tt = new DataView(pt.buffer, pt.byteOffset, Zh.Id),
-             Lt = null !== (ht = this.pool.pop()) && void 0 !== ht ? ht : new ArrayBuffer(8192);
+           const NN = new DataView(nN.buffer, nN.byteOffset, Ue.Xd),
+             tN = null !== (eN = this.pool.pop()) && void 0 !== eN ? eN : new ArrayBuffer(8192);
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4648` → after: `L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4520) · [Before (L4648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4648)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Zh.Md.WorldgenStarted, 0, 0, Yb)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Ue.$d.WorldgenStarted, 0, 0, wu)))
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4689` → after: `L4561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4561) · [Before (L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4689)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Rt), this.lastLoss = `it did not start (${String(Rt)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", ON), this.lastLoss = `it did not start (${String(ON)})`, void this.start()
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4703` → after: `L4575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4575) · [Before (L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4703)

```diff
-             Bm: Lt.e.Bm
+             Gr: tN.d.Gr
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4706` → after: `L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4578) · [Before (L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4706)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Rt), this.lastLoss = `it could not be sent the module (${String(Rt)})`, ht.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", ON), this.lastLoss = `it could not be sent the module (${String(ON)})`, eN.terminate(), this.worker = null, void this.start()
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4708-L4709` → after: `L4580-L4581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4580-L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4580-L4581) · [Before (L4708-L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4708-L4709)

```diff
-         this.watch = new OA.d(OA.c, (tt => {
-           this.lose((0, OA.e)(tt), (() => {
+         this.watch = new jV.f(jV.e, (NN => {
+           this.lose((0, jV.g)(NN), (() => {
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4720` → after: `L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4592) · [Before (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4720)

```diff
-               this.coreWaits = !1, this.options.write(0, Zh.Md.WorldgenStarted, 0, 0, Yb);
+               this.coreWaits = !1, this.options.write(0, Ue.$d.WorldgenStarted, 0, 0, wu);
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4739` → after: `L4611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4611) · [Before (L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4739)

```diff
-             this.generated = !0, pt.status !== Zh.xb.Trapped && (this.startsWithoutResult = 0), this.options.write(pt.ticket, Zh.Md.WorldgenResult, pt.status, pt.workerUs, new Uint8Array(pt.bytes, 0, pt.len)), this.recycle(pt.bytes), pt.spare && this.recycle(pt.spare)
+             this.generated = !0, nN.status !== Ue.qb.Trapped && (this.startsWithoutResult = 0), this.options.write(nN.ticket, Ue.$d.WorldgenResult, nN.status, nN.workerUs, new Uint8Array(nN.bytes, 0, nN.len)), this.recycle(nN.bytes), nN.spare && this.recycle(nN.spare)
```

#### 437. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4743` → after: `L4615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4615) · [Before (L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4743)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${tt}`), this.lastLoss = tt, this.endWorker(), this.gone || (pt ? pt() : this.options.onWorkerLost(tt, this.generated), this.dropHeld(), this.held = null, this.options.write(0, Zh.Md.WorldgenLost, Zh.Sd.Lost … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${NN}`), this.lastLoss = NN, this.endWorker(), this.gone || (nN ? nN() : this.options.onWorkerLost(NN, this.generated), this.dropHeld(), this.held = null, this.options.write(0, Ue.$d.WorldgenLost, Ue.ge.Lost … [truncated]
```

#### 438. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4746` → after: `L4618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4618) · [Before (L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4746)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, Zh.Md.WorldgenLost, Zh.Sd.Gone, 0, Yb)
+         this.gone = !0, this.dropHeld(), this.options.write(0, Ue.$d.WorldgenLost, Ue.ge.Gone, 0, wu)
```

#### 439. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4765-L4771` → after: `L4637-L4643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4637-L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4637-L4643) · [Before (L4765-L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4765-L4771)

```diff
-     var Db = ht(41916),
-       Mb = ht(50),
-       Cb = ht(3079),
-       jb = ht(45479),
-       lb = ht(45655),
-       Xb = ht(40067),
-       sb = ht(41911);
+     var bu = eN(41922),
+       Gu = eN(56),
+       su = eN(3172),
+       cu = eN(45399),
+       ou = eN(45570),
+       yu = eN(40057),
+       Cu = eN(41914);
```

#### 440. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4795` → after: `L4667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4667) · [Before (L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4795)

```diff
-                 case Zh.sc.StackCheck:
+                 case Ue.rc.StackCheck:
```

#### 441. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4797` → after: `L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4669) · [Before (L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4797)

```diff
-                 case Zh.sc.ConfirmMesh:
+                 case Ue.rc.ConfirmMesh:
```

#### 442. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4799` → after: `L4671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4671) · [Before (L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4799)

```diff
-                 case Zh.sc.IndexPassReplaced:
+                 case Ue.rc.IndexPassReplaced:
```

#### 443. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4801` → after: `L4673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4673) · [Before (L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4801)

```diff
-                 case Zh.sc.ProductSubChanged:
+                 case Ue.rc.ProductSubChanged:
```

#### 444. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4803-L4805` → after: `L4675-L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4675-L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4675-L4677) · [Before (L4803-L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4803-L4805)

```diff
-                 case Zh.sc.RenderStatus:
-                   return pt.Se();
-                 case Zh.sc.Held:
+                 case Ue.rc.RenderStatus:
+                   return nN.qF();
+                 case Ue.rc.Held:
```

#### 445. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4807` → after: `L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4679) · [Before (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4807)

```diff
-                 case Zh.sc.PlayerKilledSubs:
+                 case Ue.rc.PlayerKilledSubs:
```

#### 446. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4809` → after: `L4681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4681) · [Before (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4809)

```diff
-                 case Zh.db: {
+                 case Ue.bb: {
```

#### 447. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4811` → after: `L4683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4683) · [Before (L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4811)

```diff
-                   return null === ht ? 0 : (0, RA.r)(RA.y, RA.hb, [ht, new RA.e((0, RA.G)(tt()), Lt, Rt)]).written
+                   return null === eN ? 0 : (0, uV.l)(uV.u, uV.ib, [eN, new uV.c((0, uV.C)(NN()), tN, ON)]).written
```

#### 448. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4818` → after: `L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4690) · [Before (L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4818)

```diff
-             return Zh.kc
+             return Ue.gc
```

#### 449. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4825` → after: `L4697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4697) · [Before (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4825)

```diff
-         this.write = tt, this.flagsWritten = 0, this.written = (0, RA.s)(null)
+         this.write = NN, this.flagsWritten = 0, this.written = (0, uV.m)(null)
```

#### 450. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4833` → after: `L4705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4705) · [Before (L4833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4833)

```diff
-         this.setFlags(pt | Zh.g.Ready)
+         this.setFlags(nN | Ue.f.Ready)
```

#### 451. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4843` → after: `L4715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4715) · [Before (L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4843)

```diff
-         return this.write(Zh.i.Flags, Zh.g.OriginStackHit, Zh.g.OriginStackHit)
+         return this.write(Ue.i.Flags, Ue.f.OriginStackHit, Ue.f.OriginStackHit)
```

#### 452. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4860` → after: `L4732-L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4732-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4732-L4736) · [Before (L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4860)

```diff
-     const yb = [1, "length", 2, void 0, null, 3, 0, "t", "c3RhY2", "cw==", 1e5, "a", 184, "b", 4, 5, 6, 186, !1, 65, "string", "f", 43, 60, "s=", 110, "stack", "name", !0, 48, 128, "c", 92, "Q", ".", 80, 127, 91, 7, 245, "g", 152, 87, 250, 175, "d", 191, "s", 25, 98, "No redacted … [truncated]
+     const lu = ["length", 1, 2, void 0, null, 3, 0, "p", "c3RhY2", "cw==", 10, 82, 237, 245, "d", 57, 175, 1023, "a", 53, 65536, 55296, 56320, 6, 12, 63, 128, 192, "Invalid byte index", !1, 80, 4, 255, 224, 65, 60, 31, "Invalid continuation byte", 240, 48, 15, 7, 18, 44, 35, 1e5, … [truncated]
+ 
+     function xu(...NN) {
+       if (NN[lu[0]] = lu[5], NN[lu[6]] === lu[87]) return NN[lu[1]] + NN[lu[2]]
+     }
```

#### 453. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4868-L4870` → after: `L4744-L4746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4744-L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4744-L4746) · [Before (L4868-L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4868-L4870)

```diff
-       let pt = arguments[yb[1]] > yb[0] && arguments[yb[0]] !== yb[3] ? arguments[yb[0]] : () => yb[4],
-         ht = arguments[yb[1]] > yb[2] && arguments[yb[2]] !== yb[3] ? arguments[yb[2]] : yb[4],
-         Lt = arguments[yb[1]] > yb[5] && arguments[yb[5]] !== yb[3] ? arguments[yb[5]] : "";
+       let nN = arguments[lu[0]] > lu[1] && arguments[lu[1]] !== lu[3] ? arguments[lu[1]] : () => lu[4],
+         eN = arguments[lu[0]] > lu[2] && arguments[lu[2]] !== lu[3] ? arguments[lu[2]] : lu[4],
+         tN = arguments[lu[0]] > lu[5] && arguments[lu[5]] !== lu[3] ? arguments[lu[5]] : "";
```

#### 454. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4872-L4877` → after: `L4748-L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4748-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4748-L4753) · [Before (L4872-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4872-L4877)

```diff
-         At = (yb[6], RA[yb[7]])("RXJyb3" + yb[83]),
-         bt = (yb[6], RA[yb[7]])(yb[8] + yb[24]),
-         Ut = (yb[6], RA[yb[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
-         et = (yb[6], RA[yb[7]])(yb[8] + "tUcmFjZUxpbWl0"),
-         kt = (yb[6], RA[yb[7]])("bmF0aXZl"),
-         mt = [(yb[6], RA[yb[7]])("bWFpbi5qcw=="), (yb[6], RA[yb[7]])("aW5kZXguanM="), (yb[6], RA[yb[7]])("dXNlcnNjcmlwdA=="), (yb[6], RA[yb[7]])("Y29udGVudC5q" + yb[9]), (yb[6], RA[yb[7]])("b3B0aW9ucy5q" + yb[9]), (yb[6], RA[yb[7]])("cG9wdXAuanM="), (yb[6], RA[yb[7]])("LnVzZXIuan … [truncated]
+         VN = (0, uV[lu[7]])("RXJyb3" + lu[243]),
+         uN = (0, uV[lu[7]])(lu[8] + lu[82]),
+         KN = (0, uV[lu[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
+         FN = (0, uV[lu[7]])(lu[8] + "tUcmFjZUxpbWl0"),
+         fN = (0, uV[lu[7]])("bmF0aXZl"),
+         rN = [(0, uV[lu[7]])("bWFpbi5qcw=="), (0, uV[lu[7]])("aW5kZXguanM="), (0, uV[lu[7]])("dXNlcnNjcmlwdA=="), (0, uV[lu[7]])("Y29udGVudC5q" + lu[9]), (0, uV[lu[7]])("b3B0aW9ucy5q" + lu[9]), (0, uV[lu[7]])("cG9wdXAuanM="), (0, uV[lu[7]])("LnVzZXIuanM="), (0, uV[lu[7]])("Y2hyb2 … [truncated]
```

#### 455. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4879-L4894` → after: `L4755-L4761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4755-L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4755-L4761) · [Before (L4879-L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4879-L4894)

```diff
-           "kxCEKT" + yb[11] in Nb && function(...tt) {
-             tt[yb[1]] = yb[6];
-             const pt = require("path"),
-               {
-                 version: ht
-               } = require("../../package"),
-               {
-                 version: Lt
-               } = require("@redacted/enterprise-plugin/package"),
-               {
-                 version: Rt
-               } = require("@redacted/components/package"),
-               {
-                 sdkVersion: At
-               } = require("@redacted/enterprise-plugin");
-             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), pt.resolve(__dirname, "../redacted.js")
+           "yFiHd3O" in au && function(...NN) {
+             function nN() {}
+             NN[lu[0]] = lu[6], Pu(NN[lu[11]] = function(NN, eN) {
+               var tN, ON, VN, uN, KN, HN = lu[6];
+               for (Pu(tN = lu[6], ON = new nN(lu[6]), VN = ON, uN = NN, KN = eN); uN !== lu[4] || KN !== lu[4];) Pu(tN = (uN ? uN.val : lu[6]) + (KN ? KN.val : lu[6]) + HN, HN = Math.floor(tN / lu[10]), VN.next = new nN(tN % lu[10]), VN = VN.next, uN = uN ? uN.next : lu[4], KN =  … [truncated]
+               return HN && (VN.next = new nN(HN)), ON.next
+             }, console.log(NN[lu[11]]))
```

#### 456. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4896` → after: `L4763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4763) · [Before (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4896)

```diff
-           let pt = arguments[yb[1]] > yb[0] && arguments[yb[0]] !== yb[3] ? arguments[yb[0]] : yb[18];
+           let nN = arguments[lu[0]] > lu[1] && arguments[lu[1]] !== lu[3] ? arguments[lu[1]] : lu[29];
```

#### 457. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4900` → after: `L4767-L4840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4767-L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4767-L4840) · [Before (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4900)

```diff
-             Lt[et] < yb[10] && (Lt[et] = yb[10])
+             function TN() {
+               const NN = require("path"),
+                 {
+                   version: nN
+                 } = require("../../package"),
+                 {
+                   version: eN
+                 } = require("@redacted/enterprise-plugin/package"),
+                 {
+                   version: tN
+                 } = require("@redacted/components/package"),
+                 {
+                   sdkVersion: ON
+                 } = require("@redacted/enterprise-plugin");
+               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), NN.resolve(__dirname, lu[123] + lu[124] + lu[125])
+             }
+ ... (58 more added lines; see GitHub link above)
```

#### 458. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4902` → after: `L4842-L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4842-L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4842-L4896) · [Before (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4902)

```diff
-             return yb[4]
+             function RN() {
+               ! function(...NN) {
+                 function nN(...NN) {
+                   for (Pu(NN[lu[0]] = lu[1], NN[lu[1]] = [], NN[lu[2]] = lu[6], NN[lu[46]] = NN[lu[6]].length, NN[lu[47]] = lu[3], NN[lu[49]] = lu[3]); NN[lu[2]] < NN[lu[46]];) Pu(NN[lu[47]] = NN[lu[6]].charCodeAt(NN[lu[2]]++), NN[lu[47]] >= lu[21] && NN[lu[47]] <= lu[48] && NN[l … [truncated]
+                   return NN[lu[1]]
+                 }
+ 
+                 function eN(...NN) {
+                   if (NN[lu[0]] = lu[1], NN[lu[6]] >= lu[21] && NN[lu[6]] <= lu[54]) throw Error(lu[55] + lu[56] + lu[57] + NN[lu[6]].toString(lu[58]).toUpperCase() + (lu[59] + lu[60] + lu[61] + lu[62]))
+                 }
+ 
+                 function tN(...nN) {
+                   return nN[lu[0]] = lu[2], NN[lu[18]](nN[lu[6]] >> nN[lu[1]] & lu[25] | lu[26])
+                 }
+ 
+                 function ON(...nN) {
+ ... (39 more added lines; see GitHub link above)
```

#### 459. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4904` → after: `L4898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4898) · [Before (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4904)

```diff
-           let Gt = "string" === typeof(kt = (new ht)[bt]) ? kt : `${kt}`;
+           let HN = "string" === typeof(fN = (new eN)[uN]) ? fN : `${fN}`;
```

#### 460. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4908` → after: `L4902-L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4902-L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4902-L4904) · [Before (L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4908)

```diff
-           if (typeof Ot === yb[73] + yb[74]) {
+           typeof LN === lu[234] + lu[235] && (0, uV[lu[236]])(LN, eN, [dN]);
+           let BN = dN[uN];
+           if (nN) {
```

#### 461. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4910-L4915` → after: `L4906-L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4906-L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4906-L4916) · [Before (L4910-L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4910-L4915)

```diff
-               wb(tt[yb[1]] = yb[6], tt[yb[11]] = function(...pt) {
-                 return wb(pt[yb[1]] = yb[0], pt[-yb[12]] = []), (pt[yb[6]] === yb[0] || pt[yb[6]] >= yb[14]) && tt[yb[13]](pt[-yb[12]], [], pt[yb[6]], yb[6]), pt[-yb[12]]
-               }, tt[yb[13]] = function(...pt) {
-                 for (pt[yb[1]] = yb[14], pt[yb[11]] = pt[yb[5]]; pt[yb[11]] < pt[yb[2]]; pt[yb[11]]++) {
-                   if (pt[yb[0]].length !== pt[yb[11]]) return;
-                   for (pt[yb[15]] = yb[6]; pt[yb[15]] < pt[yb[2]]; pt[yb[15]]++) tt[yb[2]](pt[yb[0]], [pt[yb[11]], pt[yb[15]]]) && (wb(pt[yb[0]].push([pt[yb[11]], pt[yb[15]]]), tt[yb[13]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[11]] + yb[0])), pt[yb[0]].length === pt[yb[2]] && pt[ … [truncated]
+               NN[lu[0]] = lu[6];
+               const nN = require("big-integer");
+               Pu(NN[lu[18]] = class {
+                 static randomPrime(...NN) {
+                   NN[lu[0]] = lu[1];
+                   const eN = nN.one.shiftLeft(NN[lu[6]] - lu[1]),
+                     tN = nN.one.shiftLeft(NN[lu[6]]).prev();
+                   for (; lu[114];) {
+                     let NN = nN.randBetween(eN, tN);
+                     if (NN.isProbablePrime(lu[89])) return NN
+                   }
```

#### 462. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4917-L4921` → after: `L4918-L4930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4918-L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4918-L4930) · [Before (L4917-L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4917-L4921)

```diff
-               }, tt[yb[5]] = function(tt) {
-                 var pt, ht, Lt = [];
-                 for (pt = tt.length, ht = yb[6]; ht < pt; ht++) {
-                   var Rt;
-                   for (Lt[ht] = "", Rt = yb[6]; Rt < pt; Rt++) Lt[ht] += tt[ht][yb[0]] === Rt ? yb[33] : yb[34]
+                 static generate(...NN) {
+                   NN[lu[0]] = lu[1];
+                   const eN = nN(65537);
+                   let tN, ON;
+                   NN[lu[80]] = lu[3];
+                   do {
+                     Pu(tN = this.randomPrime(NN[lu[6]] / lu[2]), ON = this.randomPrime(NN[lu[6]] / lu[2]), NN[lu[80]] = nN.lcm(tN.prev(), ON.prev()))
+                   } while (nN.gcd(eN, NN[lu[80]]).notEquals(lu[1]) || tN.minus(ON).abs().shiftRight(NN[lu[6]] / lu[2] - 100).isZero());
+                   return {
+                     e: eN,
+                     n: tN.multiply(ON),
+                     d: eN.modInv(NN[lu[80]])
+                   }
```

#### 463. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4923-L4927` → after: `L4932-L4941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4932-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4932-L4941) · [Before (L4923-L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4923-L4927)

```diff
-                 return Lt
-               }, tt[yb[2]] = function(...tt) {
-                 for (wb(tt[yb[1]] = yb[2], tt[yb[17]] = tt[yb[6]].length), tt[-yb[16]] = yb[6]; tt[-yb[16]] < tt[yb[17]]; tt[-yb[16]]++) {
-                   if (tt[yb[6]][tt[-yb[16]]][yb[6]] === tt[yb[0]][yb[6]] || tt[yb[6]][tt[-yb[16]]][yb[0]] === tt[yb[0]][yb[0]]) return yb[18];
-                   if (Math.abs((tt[yb[6]][tt[-yb[16]]][yb[6]] - tt[yb[0]][yb[6]]) / (tt[yb[6]][tt[-yb[16]]][yb[0]] - tt[yb[0]][yb[0]])) === yb[0]) return yb[18]
+                 static encrypt(...NN) {
+                   return NN[lu[0]] = lu[5], nN(NN[lu[6]]).modPow(NN[lu[2]], NN[lu[1]])
+                 }
+                 static decrypt(...NN) {
+                   return NN[lu[0]] = lu[5], nN(NN[lu[6]]).modPow(NN[lu[1]], NN[lu[2]])
+                 }
+                 static encode(...NN) {
+                   NN[lu[0]] = lu[1];
+                   const eN = NN[lu[6]].split("").map((NN => NN.charCodeAt())).join("");
+                   return nN(eN)
```

#### 464. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4929-L4930` → after: `L4943-L4953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4943-L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4943-L4953) · [Before (L4929-L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4929-L4930)

```diff
-                 return yb[28]
-               }, console.log(tt[yb[11]]))
+                 static decode(...NN) {
+                   NN[lu[0]] = lu[1];
+                   const nN = NN[lu[6]].toString();
+                   NN[lu[1]] = "";
+                   for (let eN = lu[6]; eN < nN.length; eN += lu[2]) {
+                     let tN = Number(nN.substr(eN, lu[2]));
+                     tN <= 30 ? (NN[lu[1]] += String.fromCharCode(Number(nN.substr(eN, lu[5]))), eN++) : NN[lu[1]] += String.fromCharCode(tN)
+                   }
+                   return NN[lu[1]]
+                 }
+               }, module.exports = NN[lu[18]])
```

#### 465. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4932-L4937` → after: `L4955-L4959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4955-L4959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4955-L4959) · [Before (L4932-L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4932-L4937)

```diff
-             "Mn_TrA" in Nb && Kt(), (yb[6], RA[yb[75]])(Ot, ht, [Tt])
-           }
-           let rt = Tt[bt];
-           if (pt) {
-             function it(...tt) {
-               tt[yb[1]] = yb[6]
+             if ("LEAI6l" in au && XN(), HN = (0, Gu[lu[83]])(HN), typeof BN === lu[84]) {
+               function YN(...NN) {
+                 NN[lu[0]] = lu[6]
+               }
+               "RkuBzP" in au && YN(), BN = (0, Gu[lu[83]])(BN)
```

#### 466. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4941` → after: `L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4962) · [Before (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4941)

```diff
-           const ft = tt ? mt[yb[1]] : mt[yb[1]] - yb[0];
+           const jN = NN ? rN[lu[0]] : rN[lu[0]] - lu[1];
```

#### 467. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4944-L4945` → after: `L4965-L4966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4965-L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4965-L4966) · [Before (L4944-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4944-L4945)

```diff
-               [yb[26]]: Gt,
-               [yb[27]]: mt[qt]
+               [lu[106]]: HN,
+               [lu[107]]: rN[gN]
```

#### 468. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4947` → after: `L4968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4968) · [Before (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4947)

```diff
-             if (typeof rt === yb[20] && db(rt, mt[qt])) {
+             if (typeof BN === lu[84] && Mu(BN, rN[gN])) {
```

#### 469. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4949` → after: `L4970-L5097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4970-L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4970-L5097) · [Before (L4949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4949)

```diff
-                 tt[yb[1]] = yb[6]
+                 Pu(NN[lu[0]] = lu[6], NN[-lu[105]] = function(...NN) {
+                   function eN(...NN) {
+                     return NN[lu[0]] = lu[2], uN(ON(KN(NN[lu[6]]), KN(NN[lu[1]])))
+                   }
+ 
+                   function tN(...NN) {
+                     return NN[lu[0]] = lu[5],
+                       function(...NN) {
+                         var nN, eN, tN, ON;
+                         for (Pu(NN[lu[0]] = lu[2], NN[-lu[43]] = NN[lu[1]].length, NN[lu[5]] = Array()), NN[-lu[95]] = Array(Math.ceil(NN[lu[6]].length / lu[2])), nN = lu[6]; nN < NN[-lu[95]].length; nN++) NN[-lu[95]][nN] = NN[lu[6]].charCodeAt(nN * lu[2]) << lu[86] | NN[lu[6]].c … [truncated]
+                         for (; NN[-lu[95]].length > lu[6];) {
+                           for (Pu(ON = Array(), tN = lu[6]), nN = lu[6]; nN < NN[-lu[95]].length; nN++) Pu(tN = (tN << lu[58]) + NN[-lu[95]][nN], eN = Math.floor(tN / NN[-lu[43]]), tN -= eN * NN[-lu[43]]), (ON.length > lu[6] || eN > lu[6]) && (ON[ON.length] = eN);
+                           Pu(NN[lu[5]][NN[lu[5]].length] = tN, NN[-lu[95]] = ON)
+                         }
+                         for (NN[lu[93]] = "", nN = NN[lu[5]].length - lu[1]; nN >= lu[6]; nN--) NN[lu[93]] += NN[lu[1]].charAt(NN[lu[5]][nN]);
+                         for (NN[lu[16]] = Math.ceil(NN[lu[6]].length * lu[86] / (Math.log(NN[lu[1]].length) / Math.log(lu[2]))), nN = NN[lu[93]].length; nN < NN[lu[16]]; nN++) NN[lu[93]] = NN[lu[1]][lu[6]] + NN[lu[93]];
+ ... (112 more added lines; see GitHub link above)
```

#### 470. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4951-L4953` → after: `L5099-L5101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5099-L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5099-L5101) · [Before (L4951-L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4951-L4953)

```diff
-               return "pH0YHHR" in Nb && ot(), {
-                 [yb[26]]: rt,
-                 [yb[27]]: mt[qt]
+               return "gO4b6y" + lu[120] in au && JN(), {
+                 [lu[106]]: BN,
+                 [lu[107]]: rN[gN]
```

#### 471. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4960-L4966` → after: `L5108-L5114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5108-L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5108-L5114) · [Before (L4960-L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4960-L4966)

```diff
-           "L2LiwR" in Nb && function() {
-             var tt, pt = function(...pt) {
-               return wb(pt[yb[1]] = yb[5], pt[yb[11]] = {}), pt[yb[2]].length !== pt[yb[6]].length + pt[yb[0]].length ? yb[18] : tt(pt[yb[6]], pt[yb[0]], pt[yb[2]], yb[6], yb[6], yb[6], pt[yb[11]])
-             };
-             wb(tt = function(pt, ht, Lt, Rt, At, bt, Ut) {
-               var Gt = yb[18];
-               return bt >= Lt.length ? yb[28] : Ut["" + Rt + At + bt] !== yb[3] ? Ut["" + Rt + At + bt] : (Lt[bt] === pt[Rt] && Lt[bt] === ht[At] ? Gt = tt(pt, ht, Lt, Rt + yb[0], At, bt + yb[0], Ut) || tt(pt, ht, Lt, Rt, At + yb[0], bt + yb[0], Ut) : Lt[bt] === pt[Rt] ? Gt = tt( … [truncated]
+           return "e5xLZ9" in au && function() {
+             var NN;
+ 
+             function nN() {}
+             Pu(NN = function(...NN) {
+               for (Pu(NN[lu[0]] = lu[2], NN[lu[2]] = lu[6], NN[lu[51]] = lu[6], NN[lu[31]] = new nN(lu[6]), NN[lu[108]] = NN[lu[31]], NN[-lu[109]] = NN[lu[6]], NN[lu[41]] = NN[lu[1]]); NN[-lu[109]] !== lu[4] || NN[lu[41]] !== lu[4];) Pu(NN[lu[51]] = (NN[-lu[109]] ? NN[-lu[109]].v … [truncated]
+               return NN[lu[2]] && (NN[lu[108]].next = new nN(NN[lu[2]])), NN[lu[31]].next
```

#### 472. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4968-L4970` → after: `L5116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5116) · [Before (L4968-L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4968-L4970)

```diff
-           }();
-           let pt = arguments[yb[1]] > yb[0] && arguments[yb[0]] !== yb[3] ? arguments[yb[0]] : yb[18];
-           return Tt(tt, pt) !== yb[4]
+           }(), dN(NN, arguments[lu[0]] > lu[1] && arguments[lu[1]] !== lu[3] ? arguments[lu[1]] : lu[29]) !== lu[4]
```

#### 473. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4979` → after: `L5125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5125) · [Before (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4979)

```diff
-         tt[yb[1]] = yb[0];
+         NN[lu[0]] = lu[1];
```

#### 474. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4983` → after: `L5129-L5132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5129-L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5129-L5132) · [Before (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4983)

```diff
-           return yb[28]
+           function nN(...NN) {
+             NN[lu[0]] = lu[6]
+           }
+           return "Sqv443" in au && nN(), lu[114]
```

#### 475. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4986-L4988` → after: `L5135-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5135-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5135-L5145) · [Before (L4986-L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4986-L4988)

```diff
-       let Qt = yb[18];
-       const Yt = () => {
-           if (!Qt && (yb[6], RA[yb[91]])()) {
+       let gN = lu[29];
+       const JN = (...NN) => {
+           if (NN[lu[0]] = lu[6], "KQwmrE" + lu[83] in au && function(...NN) {
+               Pu(NN[lu[0]] = lu[6], NN[-lu[119]] = function(...NN) {
+                 if (Pu(NN[lu[0]] = lu[1], NN[lu[18]] = NN[lu[6]].length), NN[lu[18]] < lu[2]) return lu[6];
+                 if (Pu(NN[lu[51]] = Math.max(...NN[lu[6]]), NN[lu[5]] = Math.min(...NN[lu[6]])), NN[lu[51]] === NN[lu[5]]) return lu[6];
+                 for (Pu(NN[-lu[115]] = Array(NN[lu[18]] - lu[1]).fill(Number.MAX_SAFE_INTEGER), NN[lu[49]] = Array(NN[lu[18]] - lu[1]).fill(Number.MIN_SAFE_INTEGER), NN[lu[23]] = Math.ceil((NN[lu[51]] - NN[lu[5]]) / (NN[lu[18]] - lu[1])), NN[lu[41]] = lu[6]), NN[lu[86]] = lu[6];  … [truncated]
+                 for (Pu(NN[lu[116]] = Number.MIN_SAFE_INTEGER, NN[lu[118]] = NN[lu[5]]), NN[lu[117]] = lu[6]; NN[lu[117]] < NN[lu[18]] - lu[1]; NN[lu[117]]++) NN[-lu[115]][NN[lu[117]]] === Number.MAX_SAFE_INTEGER && NN[lu[49]][NN[lu[117]]] === Number.MIN_SAFE_INTEGER || Pu(NN[lu[ … [truncated]
+                 return NN[lu[116]] = Math.max(NN[lu[116]], NN[lu[51]] - NN[lu[118]]), NN[lu[116]]
+               }, console.log(NN[-lu[119]]))
+             }(), !gN && (0, uV[lu[247]])()) {
```

#### 476. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4990-L5007` → after: `L5147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5147) · [Before (L4990-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4990-L5007)

```diff
-               wb(tt[yb[1]] = yb[6], tt[yb[13]] = function(...pt) {
-                 return wb(pt[yb[1]] = yb[0], pt[yb[29]] = []), (pt[yb[6]] === yb[0] || pt[yb[6]] >= yb[14]) && tt[yb[30]](pt[yb[29]], [], pt[yb[6]], yb[6]), pt[yb[29]]
-               }, tt[yb[30]] = function(...pt) {
-                 for (pt[yb[1]] = yb[14], pt[yb[11]] = pt[yb[5]]; pt[yb[11]] < pt[yb[2]]; pt[yb[11]]++) {
-                   if (pt[yb[0]].length !== pt[yb[11]]) return;
-                   for (pt[yb[13]] = yb[6]; pt[yb[13]] < pt[yb[2]]; pt[yb[13]]++) tt[yb[35]](pt[yb[0]], [pt[yb[11]], pt[yb[13]]]) && (wb(pt[yb[0]].push([pt[yb[11]], pt[yb[13]]]), tt[yb[30]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[11]] + yb[0])), pt[yb[0]].length === pt[yb[2]] && pt … [truncated]
-                 }
-               }, tt[-yb[5]] = function(...tt) {
-                 for (wb(tt[yb[1]] = yb[0], tt[yb[32]] = [], tt[yb[13]] = tt[yb[6]].length), tt[yb[31]] = yb[6]; tt[yb[31]] < tt[yb[13]]; tt[yb[31]]++)
-                   for (tt[yb[32]][tt[yb[31]]] = "", tt[yb[14]] = yb[6]; tt[yb[14]] < tt[yb[13]]; tt[yb[14]]++) tt[yb[32]][tt[yb[31]]] += tt[yb[6]][tt[yb[31]]][yb[0]] === tt[yb[14]] ? yb[33] : yb[34];
-                 return tt[yb[32]]
-               }, tt[yb[35]] = function(...tt) {
-                 for (wb(tt[yb[1]] = yb[2], tt[yb[11]] = tt[yb[6]].length), tt[-yb[36]] = yb[6]; tt[-yb[36]] < tt[yb[11]]; tt[-yb[36]]++) {
-                   if (tt[yb[6]][tt[-yb[36]]][yb[6]] === tt[yb[0]][yb[6]] || tt[yb[6]][tt[-yb[36]]][yb[0]] === tt[yb[0]][yb[0]]) return yb[18];
-                   if (Math.abs((tt[yb[6]][tt[-yb[36]]][yb[6]] - tt[yb[0]][yb[6]]) / (tt[yb[6]][tt[-yb[36]]][yb[0]] - tt[yb[0]][yb[0]])) === yb[0]) return yb[18]
-                 }
- ... (2 more removed lines; see GitHub link above)
+               NN[lu[0]] = lu[6]
```

#### 477. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5009` → after: `L5149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5149) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5009)

```diff
-             "W_P2SM" in Nb && tt(), Qt = yb[28]
+             "etqDVH" + lu[120] in au && nN(), gN = lu[114]
```

#### 478. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5013-L5019` → after: `L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5153) · [Before (L5013-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5013-L5019)

```diff
-           tt[yb[1]] = yb[0], "P88G23" in Nb && function(...tt) {
-             wb(tt[yb[1]] = yb[6], tt[yb[39]] = function(...pt) {
-               return wb(pt[yb[1]] = yb[5], pt[yb[37]] = {}), pt[yb[2]].length !== pt[yb[6]].length + pt[yb[0]].length ? yb[18] : tt[yb[13]](pt[yb[6]], pt[yb[0]], pt[yb[2]], yb[6], yb[6], yb[6], pt[yb[37]])
-             }, tt[yb[13]] = function(...pt) {
-               return wb(pt[yb[1]] = yb[38], pt[yb[38]] = yb[18]), pt[yb[15]] >= pt[yb[2]].length ? yb[28] : pt[yb[16]]["" + pt[yb[5]] + pt[yb[14]] + pt[yb[15]]] !== yb[3] ? pt[yb[16]]["" + pt[yb[5]] + pt[yb[14]] + pt[yb[15]]] : (pt[yb[2]][pt[yb[15]]] === pt[yb[6]][pt[yb[5]]] && p … [truncated]
-             }, console.log(tt[yb[39]]))
-           }();
+           NN[lu[0]] = lu[1];
```

#### 479. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5021-L5031` → after: `L5155-L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5155-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5155-L5156) · [Before (L5021-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5021-L5031)

```diff
-             function pt(...tt) {
-               wb(tt[yb[1]] = yb[6], tt[yb[11]] = function(pt, ht, Lt) {
-                 return Lt.length !== pt.length + ht.length ? yb[18] : tt[yb[0]](pt, ht, Lt, yb[6], yb[6], yb[6], {})
-               }, tt[yb[0]] = function(...pt) {
-                 return wb(pt[yb[1]] = yb[38], pt[yb[11]] = yb[18]), pt[yb[15]] >= pt[yb[2]].length ? yb[28] : pt[yb[16]]["" + pt[yb[5]] + pt[yb[14]] + pt[yb[15]]] !== yb[3] ? pt[yb[16]]["" + pt[yb[5]] + pt[yb[14]] + pt[yb[15]]] : (pt[yb[2]][pt[yb[15]]] === pt[yb[6]][pt[yb[5]]] && … [truncated]
-               }, console.log(tt[yb[11]]))
-             }
-             return "d_bASK" + yb[87] in Nb && pt(), tt[yb[6]]()
-           } catch {
-             return "gqvzjg" + yb[40] in Nb && (module.exports = async (tt = () => {
-               throw new Error(yb[50])
+             return "kj5ot_T" in au && (module.exports = async (NN = () => {
+               throw new Error(lu[126])
```

#### 480. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5034-L5036` → after: `L5159-L5161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5159-L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5159-L5161) · [Before (L5034-L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5034-L5036)

```diff
-               if (!pt.has(yb[51])) {
-                 if (pt.size !== yb[0]) return yb[18];
-                 if (!pt.has(yb[52])) return yb[18]
+               if (!nN.has(lu[127])) {
+                 if (nN.size !== lu[1]) return lu[29];
+                 if (!nN.has(lu[128])) return lu[29]
```

#### 481. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5038-L5039` → after: `L5163-L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5163-L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5163-L5166) · [Before (L5038-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5038-L5039)

```diff
-               return await (async () => void 0 === await tt() ? yb[56] + yb[57] : "")(), yb[28]
-             }), yb[3]
+               return await (async () => void 0 === await NN() ? lu[132] + lu[133] : "")(), lu[114]
+             }), NN[lu[6]]()
+           } catch {
+             return lu[3]
```

#### 482. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5042-L5051` → after: `L5169-L5178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5169-L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5169-L5178) · [Before (L5042-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5042-L5051)

```diff
-         Dt = (...tt) => {
-           tt[yb[1]] = yb[0], "ILUfCdZ" in Nb && function() {
-             var tt = function(...tt) {
-               for (wb(tt[yb[1]] = yb[0], tt[yb[0]] = yb[6], tt[yb[13]] = {}, tt[-yb[41]] = yb[6], tt[yb[42]] = yb[6], tt[-yb[44]] = yb[6], tt[yb[21]] = tt[yb[6]].length), tt[yb[40]] = yb[6]; tt[yb[40]] < tt[yb[21]]; tt[yb[40]]++) {
-                 for (wb(tt[yb[13]] = {}, tt[-yb[41]] = yb[6], tt[yb[42]] = yb[0]), tt[-yb[43]] = tt[yb[40]] + yb[0]; tt[-yb[43]] < tt[yb[21]]; tt[-yb[43]]++) tt[yb[6]][tt[yb[40]]].x !== tt[yb[6]][tt[-yb[43]]].x || tt[yb[6]][tt[yb[40]]].y !== tt[yb[6]][tt[-yb[43]]].y ? (tt[yb[6]][ … [truncated]
-                 wb(tt[-yb[41]] += tt[yb[42]], tt[yb[0]] = Math.max(tt[yb[0]], tt[-yb[41]]))
-               }
-               return tt[yb[0]]
-             };
-             console.log(tt)
+         wN = NN => {
+           "A5IWxn" in au && function(...NN) {
+             Pu(NN[lu[0]] = lu[6], NN[lu[99]] = function(NN) {
+               var nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN = NN.length;
+               if (rN < lu[2]) return lu[6];
+               if (Pu(nN = Math.max(...NN), eN = Math.min(...NN)), nN === eN) return lu[6];
+               for (Pu(tN = Array(rN - lu[1]).fill(Number.MAX_SAFE_INTEGER), ON = Array(rN - lu[1]).fill(Number.MIN_SAFE_INTEGER), VN = Math.ceil((nN - eN) / (rN - lu[1])), uN = lu[6]), KN = lu[6]; KN < rN; KN++) NN[KN] !== eN && NN[KN] !== nN && Pu(uN = Math.floor((NN[KN] - eN) / … [truncated]
+               for (Pu(HN = Number.MIN_SAFE_INTEGER, FN = eN), fN = lu[6]; fN < rN - lu[1]; fN++) tN[fN] === Number.MAX_SAFE_INTEGER && ON[fN] === Number.MIN_SAFE_INTEGER || Pu(HN = Math.max(HN, tN[fN] - FN), FN = ON[fN]);
+               return HN = Math.max(HN, nN - FN)
+             }, console.log(NN[lu[99]]))
```

#### 483. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5054-L5057` → after: `L5181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5181) · [Before (L5054-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5054-L5057)

```diff
-             function pt(...tt) {
-               wb(tt[yb[1]] = yb[6], tt[-yb[5]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", tt[yb[45]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + yb[65], tt[yb[46]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)] … [truncated]
-             }
-             return "Tzmtgy" + yb[108] in Nb && pt(), tt[yb[6]](), yb[28]
+             return NN(), lu[114]
```

#### 484. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5059` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5183) · [Before (L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5059)

```diff
-             return yb[18]
+             return lu[29]
```

#### 485. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5062-L5063` → after: `L5186-L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5186-L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5186-L5187) · [Before (L5062-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5062-L5063)

```diff
-         Mt = (yb[6], RA[yb[7]])("a29qbzYzb25i"),
-         Ct = (yb[6], RA[yb[47]])(yb[4]);
+         ZN = (0, uV[lu[7]])("a29qbzYzb25i"),
+         bN = (0, uV[lu[121]])(lu[4]);
```

#### 486. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5065-L5067` → after: `L5189-L5191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5189-L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5189-L5191) · [Before (L5065-L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5065-L5067)

```diff
-         lt = yb[18],
-         Xt = yb[18];
-       const st = (yb[6], RA[yb[47]])(yb[4]);
+         sN = lu[29],
+         cN = lu[29];
+       const oN = (0, uV[lu[121]])(lu[4]);
```

#### 487. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5069` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5193) · [Before (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5069)

```diff
-       const Wt = (yb[6], RA[yb[47]])(yb[4]);
+       const CN = (0, uV[lu[121]])(lu[4]);
```

#### 488. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5071-L5097` → after: `L5195-L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5195-L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5195-L5205) · [Before (L5071-L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5071-L5097)

```diff
-       const Pt = (yb[6], RA[yb[47]])(yb[4]);
-       let gt = yb[18],
-         Ft = yb[18];
-       const nt = (...pt) => {
-           if (pt[yb[1]] = yb[2], pt[yb[6]] === tt) {
-             function Rt(...tt) {
-               wb(tt[yb[1]] = yb[6], tt[-yb[49]] = function(...pt) {
-                 return wb(pt[yb[1]] = yb[0], pt[yb[0]] = []), (pt[yb[6]] === yb[0] || pt[yb[6]] >= yb[14]) && tt[yb[45]](pt[yb[0]], [], pt[yb[6]], yb[6]), pt[yb[0]]
-               }, tt[yb[45]] = function(...pt) {
-                 for (pt[yb[1]] = yb[14], pt[yb[14]] = pt[yb[5]]; pt[yb[14]] < pt[yb[2]]; pt[yb[14]]++) {
-                   if (pt[yb[0]].length !== pt[yb[14]]) return;
-                   for (pt[yb[13]] = yb[6]; pt[yb[13]] < pt[yb[2]]; pt[yb[13]]++) tt[yb[2]](pt[yb[0]], [pt[yb[14]], pt[yb[13]]]) && (wb(pt[yb[0]].push([pt[yb[14]], pt[yb[13]]]), tt[yb[45]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[14]] + yb[0])), pt[yb[0]].length === pt[yb[2]] && pt[ … [truncated]
-                 }
-               }, tt[-yb[48]] = function(tt) {
-                 var pt, ht, Lt = [];
-                 for (pt = tt.length, ht = yb[6]; ht < pt; ht++) {
- ... (11 more removed lines; see GitHub link above)
+       const DN = (0, uV[lu[121]])(lu[4]);
+       let pN = lu[29],
+         vN = lu[29];
+       const IN = (nN, eN) => {
+           if (nN === NN) {
+             if (GN === lu[4]) GN = typeof eN === lu[261] ? eN : -lu[1];
+             else {
+               function uN(...NN) {
+                 NN[lu[0]] = lu[6]
+               }
+               "CXdcdT" in au && uN(), sN = lu[114]
```

#### 489. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5113-L5114` → after: `L5209-L5210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5209-L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5209-L5210) · [Before (L5113-L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5113-L5114)

```diff
-           const ht = Ct[pt[yb[6]]];
-           if (!pt[yb[0]]) {
+           const ON = bN[nN];
+           if (!eN) {
```

#### 490. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5116-L5120` → after: `L5212-L5226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5212-L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5212-L5226) · [Before (L5116-L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5116-L5120)

```diff
-               wb(tt[yb[1]] = yb[6], tt[yb[17]] = function(...tt) {
-                 for (wb(tt[yb[1]] = yb[0], tt[yb[0]] = tt[yb[6]].length, tt[yb[58]] = [], tt[yb[5]] = yb[6]), tt[yb[45]] = yb[6]; tt[yb[45]] < tt[yb[0]]; tt[yb[45]]++) tt[yb[58]].push(tt[yb[45]] !== yb[6] && tt[yb[6]][tt[yb[45]]] > tt[yb[6]][tt[yb[45]] - yb[0]] ? tt[yb[58]][tt[yb … [truncated]
-                 for (tt[yb[59]] = tt[yb[0]] - yb[0]; tt[yb[59]] >= yb[6]; tt[yb[59]]--) tt[yb[59]] !== tt[yb[0]] - yb[0] && tt[yb[6]][tt[yb[59]]] > tt[yb[6]][tt[yb[59]] + yb[0]] && (tt[yb[58]][tt[yb[59]]] = Math.max(tt[yb[58]][tt[yb[59]]], tt[yb[58]][tt[yb[59]] + yb[0]] + yb[0])) … [truncated]
-                 return tt[yb[5]]
-               }, console.log(tt[yb[17]]))
+               NN[lu[0]] = lu[6];
+               const nN = require("path"),
+                 {
+                   version: eN
+                 } = require("../../package"),
+                 {
+                   version: tN
+                 } = require("@redacted/enterprise-plugin/package"),
+                 {
+                   version: ON
+                 } = require("@redacted/components/package"),
+                 {
+                   sdkVersion: VN
+                 } = require("@redacted/enterprise-plugin");
+               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), nN.resolve(__dirname, lu[123] + lu[124] + lu[125])
```

#### 491. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5122-L5141` → after: `L5228-L5237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5228-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5228-L5237) · [Before (L5122-L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5122-L5141)

```diff
-             if ("W11fGH" + yb[63] in Nb && At(), ht) {
-               function bt(...tt) {
-                 wb(tt[yb[1]] = yb[6], tt[yb[61]] = function(...pt) {
-                   return wb(pt[yb[1]] = yb[0], pt[yb[11]] = []), (pt[yb[6]] === yb[0] || pt[yb[6]] >= yb[14]) && tt[yb[13]](pt[yb[11]], [], pt[yb[6]], yb[6]), pt[yb[11]]
-                 }, tt[yb[13]] = function(...pt) {
-                   for (pt[yb[1]] = yb[14], pt[yb[11]] = pt[yb[5]]; pt[yb[11]] < pt[yb[2]]; pt[yb[11]]++) {
-                     if (pt[yb[0]].length !== pt[yb[11]]) return;
-                     for (pt[yb[13]] = yb[6]; pt[yb[13]] < pt[yb[2]]; pt[yb[13]]++) tt[yb[60]](pt[yb[0]], [pt[yb[11]], pt[yb[13]]]) && (wb(pt[yb[0]].push([pt[yb[11]], pt[yb[13]]]), tt[yb[13]](pt[yb[6]], pt[yb[0]], pt[yb[2]], pt[yb[11]] + yb[0])), pt[yb[0]].length === pt[yb[2]] &&  … [truncated]
-                   }
-                 }, tt[yb[45]] = function(...tt) {
-                   for (wb(tt[yb[1]] = yb[0], tt[yb[0]] = [], tt[yb[13]] = tt[yb[6]].length), tt[yb[5]] = yb[6]; tt[yb[5]] < tt[yb[13]]; tt[yb[5]]++)
-                     for (tt[yb[0]][tt[yb[5]]] = "", tt[yb[14]] = yb[6]; tt[yb[14]] < tt[yb[13]]; tt[yb[14]]++) tt[yb[0]][tt[yb[5]]] += tt[yb[6]][tt[yb[5]]][yb[0]] === tt[yb[14]] ? yb[33] : yb[34];
-                   return tt[yb[0]]
-                 }, tt[yb[60]] = function(...tt) {
-                   for (wb(tt[yb[1]] = yb[2], tt[yb[14]] = tt[yb[6]].length), tt[yb[5]] = yb[6]; tt[yb[5]] < tt[yb[14]]; tt[yb[5]]++) {
-                     if (tt[yb[6]][tt[yb[5]]][yb[6]] === tt[yb[0]][yb[6]] || tt[yb[6]][tt[yb[5]]][yb[0]] === tt[yb[0]][yb[0]]) return yb[18];
- ... (4 more removed lines; see GitHub link above)
+             return "bWL5Wk" + lu[120] in au && KN(), void(ON && (cN = lu[114]))
+           }
+           if (nN !== ZN) {
+             return "WYRR8T3" in au && (module.exports = async (NN = () => {
+               throw new Error(lu[126])
+             }) => {
+               const nN = new Set(process.argv.slice(lu[2]));
+               if (!nN.has(lu[127])) {
+                 if (nN.size !== lu[1]) return lu[29];
+                 if (!nN.has(lu[128])) return lu[29]
```

#### 492. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5143-L5145` → after: `L5239-L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5239-L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5239-L5240) · [Before (L5143-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5143-L5145)

```diff
-               "lHCjQr" in Nb && bt(), Xt = yb[28]
-             }
-             return
+               return await (async () => void 0 === await NN() ? lu[132] + lu[133] : "")(), lu[114]
+             }), void(bN[nN] = eN)
```

#### 493. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5147-L5152` → after: `L5242-L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5242-L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5242-L5244) · [Before (L5147-L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5147-L5152)

```diff
-           if (pt[yb[6]] !== Mt) return void(Ct[pt[yb[6]]] = pt[yb[0]]);
-           Ct[pt[yb[6]]] = yb[28];
-           const Lt = typeof pt[yb[0]] === yb[20] ? pt[yb[0]] : "" + pt[yb[0]];
-           if (!Pt[Lt])
-             if ((yb[6], Db[yb[81]])(Lt)) Ft = yb[28];
-             else if ((yb[6], Db[yb[85]])(Lt)) {
+           bN[nN] = lu[114];
+           const VN = typeof eN === lu[84] ? eN : "" + eN;
+           if (DN[VN]) {
```

#### 494. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5154-L5166` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5246) · [Before (L5154-L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5154-L5166)

```diff
-               var pt;
-               wb(tt[yb[1]] = yb[6], pt = function(tt) {
-                 wb(this.capacity = tt, this.length = yb[6], this.map = {}, this.head = yb[4], this.tail = yb[4])
-               }, pt.prototype.get = function(...tt) {
-                 var pt;
-                 return wb(tt[yb[1]] = yb[0], pt = this.map[tt[yb[6]]]), pt ? (this.remove(pt), this.insert(pt.key, pt.val), pt.val) : -yb[0]
-               }, pt.prototype.put = function(...tt) {
-                 wb(tt[yb[1]] = yb[2], this.map[tt[yb[6]]] ? (this.remove(this.map[tt[yb[6]]]), this.insert(tt[yb[6]], tt[yb[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(tt[yb[6]], tt[yb[0]])) : (this.insert(tt[yb[6]], tt[yb[0]]), this.length++))
-               }, pt.prototype.remove = function(...tt) {
-                 wb(tt[yb[1]] = yb[0], tt[yb[11]] = tt[yb[6]].prev, tt[yb[2]] = tt[yb[6]].next), tt[yb[2]] && (tt[yb[2]].prev = tt[yb[11]]), tt[yb[11]] && (tt[yb[11]].next = tt[yb[2]]), this.head === tt[yb[6]] && (this.head = tt[yb[2]]), this.tail === tt[yb[6]] && (this.tail = tt[ … [truncated]
-               }, pt.prototype.insert = function(...tt) {
-                 wb(tt[yb[1]] = yb[2], tt[-yb[62]] = new List(tt[yb[6]], tt[yb[0]]), this.tail ? (this.tail.next = tt[-yb[62]], tt[-yb[62]].prev = this.tail, this.tail = tt[-yb[62]]) : (this.tail = tt[-yb[62]], this.head = tt[-yb[62]]), this.map[tt[yb[6]]] = tt[-yb[62]])
-               }, console.log(pt))
+               NN[lu[0]] = lu[6]
```

#### 495. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5168-L5187` → after: `L5248-L5257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5248-L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5248-L5257) · [Before (L5168-L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5168-L5187)

```diff
-             if ("ixqfLr" in Nb && Ut(), dt < 8) wb(Pt[Lt] = yb[28], st[dt++] = Lt, gt ||= (yb[6], Db[yb[63]])(Lt));
-             else {
-               function Gt(...tt) {
-                 var pt;
-                 wb(tt[yb[1]] = yb[6], pt = function(...tt) {
-                   wb(tt[yb[1]] = yb[0], this.capacity = tt[yb[6]], this.length = yb[6], this.map = {}, this.head = yb[4], this.tail = yb[4])
-                 }, pt.prototype.get = function(...tt) {
-                   var pt;
-                   return wb(tt[yb[1]] = yb[0], pt = this.map[tt[yb[6]]]), pt ? (this.remove(pt), this.insert(pt.key, pt.val), pt.val) : -yb[0]
-                 }, pt.prototype.put = function(tt, pt) {
-                   this.map[tt] ? (this.remove(this.map[tt]), this.insert(tt, pt)) : this.length === this.capacity ? (this.remove(this.head), this.insert(tt, pt)) : (this.insert(tt, pt), this.length++)
-                 }, pt.prototype.remove = function(...tt) {
-                   wb(tt[yb[1]] = yb[0], tt[-yb[64]] = tt[yb[6]].prev, tt[yb[2]] = tt[yb[6]].next), tt[yb[2]] && (tt[yb[2]].prev = tt[-yb[64]]), tt[-yb[64]] && (tt[-yb[64]].next = tt[yb[2]]), this.head === tt[yb[6]] && (this.head = tt[yb[2]]), this.tail === tt[yb[6]] && (this.tail … [truncated]
-                 }, pt.prototype.insert = function(...tt) {
-                   wb(tt[yb[1]] = yb[2], tt[yb[2]] = new List(tt[yb[6]], tt[yb[0]]), this.tail ? (this.tail.next = tt[yb[2]], tt[yb[2]].prev = this.tail, this.tail = tt[yb[2]]) : (this.tail = tt[yb[2]], this.head = tt[yb[2]]), this.map[tt[yb[6]]] = tt[yb[2]])
-                 }, console.log(pt))
- ... (4 more removed lines; see GitHub link above)
+             "lJgTTj" + lu[246] in au && HN()
+           } else {
+             if ((0, bu[lu[245]])(VN)) {
+               return "FfEDKs" + lu[242] in au && (module.exports = async (NN = () => {
+                 throw new Error(lu[126])
+               }) => {
+                 const nN = new Set(process.argv.slice(lu[2]));
+                 if (!nN.has(lu[127])) {
+                   if (nN.size !== lu[1]) return lu[29];
+                   if (!nN.has(lu[128])) return lu[29]
```

#### 496. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5189-L5190` → after: `L5259-L5260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5259-L5260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5259-L5260) · [Before (L5189-L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5189-L5190)

```diff
-                 "vUQrib" in Nb && et(), wb(Pt[Lt] = yb[28], st[8 - yb[0]] = Lt, gt = yb[28])
-               }
+                 return await (async () => void 0 === await NN() ? lu[132] + lu[133] : "")(), lu[114]
+               }), void(vN = lu[114])
```

#### 497. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5192-L5196` → after: `L5262-L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5262-L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5262-L5268) · [Before (L5192-L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5192-L5196)

```diff
-           } else {
-             function kt(...tt) {
-               function pt(...tt) {
-                 return tt[yb[1]] = yb[0], tt[yb[6]][yb[0]] * yb[68] + (tt[yb[6]][yb[6]] < yb[6] ? yb[67] | tt[yb[6]][yb[6]] : tt[yb[6]][yb[6]])
-               }
+             if ((0, bu[lu[249]])(VN))
+               if (yN < 8) {
+                 function FN() {
+                   var NN = function(...NN) {
+                     function nN(...NN) {
+                       return NN[lu[0]] = lu[2], uN(ON(KN(NN[lu[6]]), KN(NN[lu[1]])))
+                     }
```

#### 498. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5198-L5207` → after: `L5270-L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5270-L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5270-L5392) · [Before (L5198-L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5198-L5207)

```diff
-               function ht(...tt) {
-                 switch (tt[yb[1]] = yb[0], ((tt[yb[6]] & yb[67]) !== yb[6]) * yb[0] + (tt[yb[6]] < yb[6]) * yb[2]) {
-                   case yb[6]:
-                     return [tt[yb[6]] % yb[67], Math.trunc(tt[yb[6]] / yb[68])];
-                   case yb[0]:
-                     return [tt[yb[6]] % yb[67] - yb[67], Math.trunc(tt[yb[6]] / yb[68]) + yb[0]];
-                   case yb[2]:
-                     return [((tt[yb[6]] + yb[67]) % yb[67] + yb[67]) % yb[67], Math.round(tt[yb[6]] / yb[68])];
-                   case yb[5]:
-                     return [tt[yb[6]] % yb[67], Math.trunc(tt[yb[6]] / yb[68])]
+                     function eN(NN, nN, eN) {
+                       return function(...NN) {
+                         var nN, eN, tN, ON;
+                         for (Pu(NN[lu[0]] = lu[2], NN[lu[18]] = NN[lu[1]].length, NN[-lu[146]] = Array()), NN[lu[46]] = Array(Math.ceil(NN[lu[6]].length / lu[2])), nN = lu[6]; nN < NN[lu[46]].length; nN++) NN[lu[46]][nN] = NN[lu[6]].charCodeAt(nN * lu[2]) << lu[86] | NN[lu[6]].ch … [truncated]
+                         for (; NN[lu[46]].length > lu[6];) {
+                           for (Pu(ON = Array(), tN = lu[6]), nN = lu[6]; nN < NN[lu[46]].length; nN++) Pu(tN = (tN << lu[58]) + NN[lu[46]][nN], eN = Math.floor(tN / NN[lu[18]]), tN -= eN * NN[lu[18]]), (ON.length > lu[6] || eN > lu[6]) && (ON[ON.length] = eN);
+                           Pu(NN[-lu[146]][NN[-lu[146]].length] = tN, NN[lu[46]] = ON)
+                         }
+                         for (NN[lu[14]] = "", nN = NN[-lu[146]].length - lu[1]; nN >= lu[6]; nN--) NN[lu[14]] += NN[lu[1]].charAt(NN[-lu[146]][nN]);
+                         for (NN[-lu[24]] = Math.ceil(NN[lu[6]].length * lu[86] / (Math.log(NN[lu[1]].length) / Math.log(lu[2]))), nN = NN[lu[14]].length; nN < NN[-lu[24]]; nN++) NN[lu[14]] = NN[lu[1]][lu[6]] + NN[lu[14]];
+                         return NN[lu[14]]
+                       }(ON(KN(NN), KN(nN)), eN)
+                     }
+ 
+                     function ON(...NN) {
+                       Pu(NN[lu[0]] = lu[2], NN[lu[18]] = HN(NN[lu[6]])), NN[lu[18]].length > lu[58] && (NN[lu[18]] = RN(NN[lu[18]], NN[lu[6]].length * lu[86]));
+ ... (107 more added lines; see GitHub link above)
```

#### 499. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5210-L5229` → after: `L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5413) · [Before (L5210-L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5210-L5229)

```diff
-               tt[yb[1]] = yb[6], wb(tt[-yb[29]] = pt([yb[2], yb[14]]), tt[-yb[69]] = pt([yb[0], yb[2]]), tt[yb[31]] = tt[-yb[29]] + tt[-yb[69]], tt[yb[70]] = tt[yb[31]] - tt[-yb[69]], tt[yb[59]] = tt[yb[70]] * yb[2], tt[-yb[71]] = tt[yb[59]] / yb[2], console.log(ht(tt[yb[31]])),  … [truncated]
-             }
-             if ("Ld_EUK" in Nb && kt(), ut < 4) {
-               function mt() {
-                 var tt;
-                 wb(tt = function(...pt) {
-                   if (wb(pt[yb[1]] = yb[5], pt[yb[5]] = {}), pt[yb[6]][pt[yb[0]] + pt[yb[2]]] !== yb[3]) return pt[yb[6]][pt[yb[0]] + pt[yb[2]]];
-                   if (pt[yb[0]] === pt[yb[2]]) return yb[28];
-                   for (pt[yb[14]] = yb[6]; pt[yb[14]] < pt[yb[0]].length; pt[yb[14]]++) pt[yb[5]][pt[yb[0]][pt[yb[14]]]] === yb[3] && (pt[yb[5]][pt[yb[0]][pt[yb[14]]]] = yb[6]), pt[yb[5]][pt[yb[2]][pt[yb[14]]]] === yb[3] && (pt[yb[5]][pt[yb[2]][pt[yb[14]]]] = yb[6]), wb(pt[yb[5]] … [truncated]
-                   for (pt[-yb[72]] in pt[yb[5]])
-                     if (pt[yb[5]][pt[-yb[72]]] !== yb[6]) return pt[yb[6]][pt[yb[0]] + pt[yb[2]]] = yb[18], yb[18];
-                   for (pt[yb[16]] = yb[0]; pt[yb[16]] < pt[yb[0]].length; pt[yb[16]]++)
-                     if (tt(pt[yb[6]], pt[yb[0]].substr(yb[6], pt[yb[16]]), pt[yb[2]].substr(yb[6], pt[yb[16]])) && tt(pt[yb[6]], pt[yb[0]].substr(pt[yb[16]]), pt[yb[2]].substr(pt[yb[16]])) || tt(pt[yb[6]], pt[yb[0]].substr(yb[6], pt[yb[16]]), pt[yb[2]].substr(pt[yb[2]].length - p … [truncated]
-                   return pt[yb[6]][pt[yb[0]] + pt[yb[2]]] = yb[18], yb[18]
-                 }, console.log((function(...pt) {
-                   return pt[yb[1]] = yb[2], tt({}, pt[yb[6]], pt[yb[0]])
- ... (4 more removed lines; see GitHub link above)
+             else MN < 4 && Pu(DN[VN] = lu[114], CN[MN++] = VN)
```

#### 500. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5232` → after: `L5416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5416) · [Before (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5232)

```diff
-         vt = (yb[6], Cb[yb[63]])(tt),
+         SN = (0, su[lu[94]])(NN),
```

#### 501. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5242` → after: `L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5426) · [Before (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5242)

```diff
-         })), typeof Zt === yb[73] + yb[74]) {
+         })), typeof kN === lu[234] + lu[235]) {
```

#### 502. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5251` → after: `L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5435) · [Before (L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5251)

```diff
-           for (const ht in pt)(yb[6], RA[yb[75]])(RA[yb[86]], pt, [ht]) && ht !== tt && nt(ht, pt[ht])
+           for (const eN in nN)(0, uV[lu[236]])(uV[lu[120]], nN, [eN]) && eN !== NN && IN(eN, nN[eN])
```

#### 503. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5254-L5261` → after: `L5438-L5446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5438-L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5438-L5446) · [Before (L5254-L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5254-L5261)

```diff
-       const yt = vt ? yb[2] : yb[0];
-       let Nt = yb[18];
-       const wt = (...pt) => (pt[yb[1]] = yb[6], lt ? yb[28] : (wb(pt[-yb[76]] = yb[18], Nt = !Dt((() => {
-           pt[-yb[76]] = Rt[tt] !== nt
-         }))), pt[-yb[76]])),
-         xt = It((() => {
-           const pt = (yb[6], RA.N)(Rt, tt);
-           return (pt === yb[4] || pt === void yb[6] ? void yb[6] : pt.configurable) !== yb[18] || typeof pt[yb[102]] !== yb[73] + yb[74] || jt !== yt
+       const UN = SN ? lu[2] : lu[1];
+       let QN = lu[29];
+       const lN = (...nN) => (nN[lu[0]] = lu[6], sN ? lu[114] : (Pu(nN[lu[237]] = lu[29], QN = !wN((() => {
+           nN[lu[237]] = ON[NN] !== IN
+         }))), nN[lu[237]])),
+         xN = YN(((...nN) => {
+           nN[lu[0]] = lu[6];
+           const eN = (0, uV.I)(ON, NN);
+           return (eN === lu[4] || void 0 === eN ? void 0 : eN.configurable) !== lu[29] || typeof eN[lu[263]] !== lu[234] + lu[235] || GN !== UN
```

#### 504. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5266` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5451) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5266)

```diff
-             return navigator[yb[96] + "tSub"]
+             return navigator[lu[257] + "tSub"]
```

#### 505. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5274-L5277` → after: `L5459-L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5459-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5459-L5462) · [Before (L5274-L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5274-L5277)

```diff
-           tt[yb[1]] = yb[6];
-           const pt = yb[23];
-           wb(tt[yb[11]] = yb[18], tt[yb[77]] = pt - yb[0]);
-           const ht = TextDecoder[yb[78] + yb[79]][yb[80]],
+           NN[lu[0]] = lu[6];
+           const nN = lu[35];
+           Pu(NN[-lu[238]] = lu[29], NN[lu[1]] = nN - lu[1]);
+           const eN = TextDecoder[lu[239] + lu[240]][lu[241]],
```

#### 506. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5279-L5281` → after: `L5464-L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5464-L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5464-L5466) · [Before (L5279-L5281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5279-L5281)

```diff
-               tt[yb[77]]++, tt[yb[77]] === pt && (Wb((() => Ot(yb[18], yb[28]))) && (tt[yb[11]] = yb[28]), tt[yb[77]] = yb[6]);
-               for (var Lt = arguments[yb[1]], Rt = new Array(Lt), At = yb[6]; At < Lt; At++) Rt[At] = arguments[At];
-               return (yb[6], RA[yb[75]])(ht, this, Rt)
+               NN[lu[1]]++, NN[lu[1]] === nN && (Du((() => LN(lu[29], lu[114]))) && (NN[-lu[238]] = lu[114]), NN[lu[1]] = lu[6]);
+               for (var tN = arguments[lu[0]], ON = new Array(tN), VN = lu[6]; VN < tN; VN++) ON[VN] = arguments[VN];
+               return (0, uV[lu[236]])(eN, this, ON)
```

#### 507. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5284-L5289` → after: `L5469-L5474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5469-L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5469-L5474) · [Before (L5284-L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5284-L5289)

```diff
-             TextDecoder[yb[78] + yb[79]][yb[80]] = Lt
-           })), () => tt[yb[11]] ? yb[2] : Pb((() => TextDecoder[yb[78] + yb[79]][yb[80]] !== Lt ? yb[16] : yb[6]))
-         })() : () => Pb((() => zt[yb[94] + yb[95]]())),
-         St = (yb[6], Rh[yb[81]])(),
-         Jt = (yb[6], RA[yb[47]])(yb[4]),
-         tp = (yb[6], RA[yb[47]])(yb[4]);
+             TextDecoder[lu[239] + lu[240]][lu[241]] = tN
+           })), () => NN[-lu[238]] ? lu[2] : vu((() => TextDecoder[lu[239] + lu[240]][lu[241]] !== tN ? lu[23] : lu[6]))
+         })() : () => vu((() => mN[lu[255] + lu[256]]())),
+         zN = (0, Ve[lu[258]])(),
+         qN = (0, uV[lu[121]])(lu[4]),
+         AN = (0, uV[lu[121]])(lu[4]);
```

#### 508. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5293-L5294` → after: `L5478-L5479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5478-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5478-L5479) · [Before (L5293-L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5293-L5294)

```diff
-       const Rp = (yb[6], RA[yb[47]])(yb[4]),
-         Ap = (yb[6], RA[yb[47]])(yb[4]);
+       const tn = (0, uV[lu[121]])(lu[4]),
+         On = (0, uV[lu[121]])(lu[4]);
```

#### 509. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5296` → after: `L5481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5481) · [Before (L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5296)

```diff
-         Up = (yb[6], RA[yb[47]])(yb[4]);
+         un = (0, uV[lu[121]])(lu[4]);
```

#### 510. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5300-L5305` → after: `L5485-L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5485-L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5485-L5487) · [Before (L5300-L5305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5300-L5305)

```diff
-         ep = tt => {
-           var pt;
-           return (pt = (tp[tt] ? Ap : Rp)[Jt[tt]]) !== yb[4] && pt !== void yb[6] ? pt : -yb[0]
-         },
-         kp = (yb[6], RA[yb[7]])("d2lvNjQz"),
-         mp = (yb[6], RA[yb[7]])("amtsa2plZndu"),
+         Hn = (...NN) => (Pu(NN[lu[0]] = lu[1], NN[lu[1]] = lu[3]), (NN[lu[1]] = (AN[NN[lu[6]]] ? On : tn)[qN[NN[lu[6]]]]) !== lu[4] && void 0 !== NN[lu[1]] ? NN[lu[1]] : -lu[1]),
+         Fn = (0, uV[lu[7]])("d2lvNjQz"),
+         fn = (0, uV[lu[7]])("amtsa2plZndu"),
```

#### 511. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5307-L5309` → after: `L5489-L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5489-L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5489-L5491) · [Before (L5307-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5307-L5309)

```diff
-           [(yb[6], RA[yb[7]])("aW9qZndlODNq"), "2"],
-           [(yb[6], RA[yb[7]])("a3Bq"), "4"],
-           [(yb[6], RA[yb[7]])("dXJocmZm"), yb[82]]
+           [(0, uV[lu[7]])("aW9qZndlODNq"), lu[242]],
+           [(0, uV[lu[7]])("a3Bq"), "4"],
+           [(0, uV[lu[7]])("dXJocmZm"), "5"]
```

#### 512. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5312-L5313` → after: `L5494-L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5494-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5494-L5495) · [Before (L5312-L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5312-L5313)

```diff
-           [(yb[6], RA[yb[7]])(yb[84] + yb[83]), yb[118]],
-           [(yb[6], RA[yb[7]])(yb[84] + "w="), yb[85]]
+           [(0, uV[lu[7]])(lu[244] + lu[243]), lu[7]],
+           [(0, uV[lu[7]])(lu[244] + "w="), "o"]
```

#### 513. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5315-L5317` → after: `L5497-L5499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5497-L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5497-L5499) · [Before (L5315-L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5315-L5317)

```diff
-         rp = (yb[6], RA[yb[7]])("eTR5bnM="),
-         fp = (yb[6], RA[yb[7]])("aHRleWpldA=="),
-         Kp = (yb[6], RA[yb[7]])("c2RmbGpneGxmY2pr"),
+         Ln = (0, uV[lu[7]])("eTR5bnM="),
+         Bn = (0, uV[lu[7]])("aHRleWpldA=="),
+         jn = (0, uV[lu[7]])("c2RmbGpneGxmY2pr"),
```

#### 514. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5319-L5323` → after: `L5501-L5505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5501-L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5501-L5505) · [Before (L5319-L5323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5319-L5323)

```diff
-           [(yb[6], RA[yb[7]])("a3NhZmR1"), yb[75]],
-           [(yb[6], RA[yb[7]])("ZGZnYWFzZGFz"), yb[47]],
-           [Kp, yb[7]],
-           [(yb[6], RA[yb[7]])("bGFzZWRraGFz"), "u"],
-           [(yb[6], RA[yb[7]])("cW16ZjhrM24="), yb[11]]
+           [(0, uV[lu[7]])("a3NhZmR1"), lu[233]],
+           [(0, uV[lu[7]])("ZGZnYWFzZGFz"), lu[251]],
+           [jn, lu[248]],
+           [(0, uV[lu[7]])("bGFzZWRraGFz"), lu[245]],
+           [(0, uV[lu[7]])("cW16ZjhrM24="), lu[18]]
```

#### 515. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5326-L5328` → after: `L5508-L5510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5508-L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5508-L5510) · [Before (L5326-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5326-L5328)

```diff
-           [rp, yb[93]],
-           [fp, yb[103]],
-           [(yb[6], RA[yb[7]])("bmI3ZnEy"), yb[13]]
+           [Ln, lu[246]],
+           [Bn, lu[247]],
+           [(0, uV[lu[7]])("bmI3ZnEy"), lu[51]]
```

#### 516. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5330-L5331` → after: `L5512-L5513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5512-L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5512-L5513) · [Before (L5330-L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5330-L5331)

```diff
-         op = (yb[6], RA[yb[7]])("bGtxM20="),
-         Ip = (yb[6], RA[yb[7]])("bWtxN3" + yb[83]),
+         Rn = (0, uV[lu[7]])("bGtxM20="),
+         Xn = (0, uV[lu[7]])("bWtxN3" + lu[243]),
```

#### 517. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5334` → after: `L5516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5516) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5334)

```diff
-           tt[yb[1]] = yb[6];
+           NN[lu[0]] = lu[6];
```

#### 518. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5336` → after: `L5518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5518) · [Before (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5336)

```diff
-             return tt[yb[76]] = yb[3], (tt[yb[76]] = Rt[(yb[6], RA[yb[7]])("V2ViU29ja2V0")]) === yb[4] || tt[yb[76]] === void yb[6] ? void yb[6] : tt[yb[76]][yb[78] + yb[79]]
+             return NN[lu[51]] = lu[3], (NN[lu[51]] = ON[(0, uV[lu[7]])("V2ViU29ja2V0")]) === lu[4] || void 0 === NN[lu[51]] ? void 0 : NN[lu[51]][lu[239] + lu[240]]
```

#### 519. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5341-L5343` → after: `L5523-L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5523-L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5523-L5525) · [Before (L5341-L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5341-L5343)

```diff
-         Bp = ["send", "close", "addEventListener", "removeEventListener", yb[90] + yb[89] + yb[7]],
-         Dp = ["onmessage", "onopen", "onclos" + yb[59], "onerro" + yb[75]];
-       let Mp = yb[18];
+         Jn = ["send", "close", "addEventListener", "removeEventListener", lu[253] + lu[252] + lu[248]],
+         wn = ["onmessage", "onopen", "onclos" + lu[49], "onerro" + lu[233]];
+       let Zn = lu[29];
```

#### 520. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5345` → after: `L5527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5527) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5345)

```diff
-           tt[yb[1]] = yb[6];
+           NN[lu[0]] = lu[6];
```

#### 521. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5348-L5353` → after: `L5530-L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5530-L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5530-L5535) · [Before (L5348-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5348-L5353)

```diff
-             if (Yp !== yb[3] && (yb[6], RA.O)(ht) !== Yp) return yb[28];
-             for (let tt = yb[6]; tt < Bp[yb[1]]; tt++)
-               if ((yb[6], RA[yb[75]])(RA[yb[86]], ht, [Bp[tt]])) return yb[28];
-             for (let tt = yb[6]; tt < Dp[yb[1]]; tt++)
-               if (ht[Dp[tt]] !== yb[4] && ht[Dp[tt]] !== yb[3]) return yb[28];
-             return yb[18]
+             if (gn !== lu[3] && (0, uV.J)(eN) !== gn) return lu[114];
+             for (let NN = lu[6]; NN < Jn[lu[0]]; NN++)
+               if ((0, uV[lu[236]])(uV[lu[120]], eN, [Jn[NN]])) return lu[114];
+             for (let NN = lu[6]; NN < wn[lu[0]]; NN++)
+               if (eN[wn[NN]] !== lu[4] && eN[wn[NN]] !== lu[3]) return lu[114];
+             return lu[29]
```

#### 522. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5356-L5357` → after: `L5538-L5539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5538-L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5538-L5539) · [Before (L5356-L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5356-L5357)

```diff
-         jp = (yb[6], RA[yb[7]])("RXZlbnQ=");
-       let lp = Zh[yb[88]][yb[110]],
+         Gn = (0, uV[lu[7]])("RXZlbnQ=");
+       let sn = Ue[lu[250]][lu[266]],
```

#### 523. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5359-L5361` → after: `L5541-L5543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5541-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5541-L5543) · [Before (L5359-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5359-L5361)

```diff
-       const sp = () => Xp++ === yb[15] ? (Xp = yb[6], Ot(yb[18]) ? Zh[yb[40]].CheckFuncHit : yb[6]) : yb[6],
-         dp = (yb[6], RA[yb[47]])(yb[4]),
-         Wp = Lt[yb[1]];
+       const yn = () => cn++ === lu[93] ? (cn = lu[6], LN(lu[29]) ? Ue[lu[94]].CheckFuncHit : lu[6]) : lu[6],
+         Cn = (0, uV[lu[121]])(lu[4]),
+         Mn = tN[lu[0]];
```

#### 524. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5363-L5364` → after: `L5545-L5546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5545-L5546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5545-L5546) · [Before (L5363-L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5363-L5364)

```diff
-         const tt = (yb[6], RA[yb[75]])(RA.bb, Lt, [Gt]);
-         dp[Gt] = tt >= 99 && tt <= 122 ? tt : yb[6]
+         const NN = (0, uV[lu[236]])(uV.bb, tN, [HN]);
+         Cn[HN] = NN >= 99 && NN <= 122 ? NN : lu[6]
```

#### 525. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5367` → after: `L5549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5549) · [Before (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5367)

```diff
-           return tt[yb[1]] = yb[2], typeof tt[yb[6]] === yb[73] + yb[74] && (yb[6], RA[yb[75]])(RA.T, tt[yb[0]], [(pt = tt[yb[6]], (0, RA.r)(RA.A, pt, []))]) !== yb[4];
+           return NN[lu[0]] = lu[2], typeof NN[lu[6]] === lu[234] + lu[235] && (0, uV[lu[236]])(uV.Q, NN[lu[1]], [(nN = NN[lu[6]], (0, uV.l)(uV.v, nN, []))]) !== lu[4];
```

#### 526. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5373-L5375` → after: `L5555-L5557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5555-L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5555-L5557) · [Before (L5373-L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5373-L5375)

```diff
-           [nb["Dispat" + yb[89] + yb[7]], () => !Pp(EventTarget[yb[78] + yb[79]][yb[90] + yb[89] + yb[7]], gp)],
-           [nb.PerformanceNow, () => !Pp(performance[yb[92]], Fp)],
-           [nb["DateNo" + yb[91]], () => !Pp(Date[yb[92]], Fp)]
+           [ku["Dispat" + lu[252] + lu[248]], () => !Dn(EventTarget[lu[239] + lu[240]][lu[253] + lu[252] + lu[248]], pn)],
+           [ku.PerformanceNow, () => !Dn(performance[lu[254]], vn)],
+           [ku["DateNo" + lu[120]], () => !Dn(Date[lu[254]], vn)]
```

#### 527. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5377` → after: `L5559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5559) · [Before (L5377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5377)

```diff
-         vp = (yb[6], RA[yb[47]])(yb[4]);
+         Sn = (0, uV[lu[121]])(lu[4]);
```

#### 528. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5381-L5383` → after: `L5563-L5565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5563-L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5563-L5565) · [Before (L5381-L5383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5381-L5383)

```diff
-           wb(tt[yb[1]] = yb[6], tt[yb[11]] = yb[4]);
-           const pt = Wb((() => (tt[yb[11]] = Tt(yb[28]), tt[yb[11]] !== yb[4])));
-           return tt[yb[11]] !== yb[4] && rt === yb[4] && (rt = (yb[6], sb[yb[93]])(tt[yb[11]][yb[26]], tt[yb[11]][yb[27]])), pt
+           Pu(NN[lu[0]] = lu[6], NN[lu[51]] = lu[4]);
+           const nN = Du((() => (NN[lu[51]] = dN(lu[114]), NN[lu[51]] !== lu[4])));
+           return NN[lu[51]] !== lu[4] && BN === lu[4] && (BN = (0, Cu[lu[247]])(NN[lu[51]][lu[106]], NN[lu[51]][lu[107]])), nN
```

#### 529. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5385-L5386` → after: `L5567-L5568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5567-L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5567-L5568) · [Before (L5385-L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5385-L5386)

```diff
-         [yb[94] + yb[95]]: (...tt) => {
-           tt[yb[1]] = yb[6];
+         [lu[255] + lu[256]]: (...NN) => {
+           NN[lu[0]] = lu[6];
```

#### 530. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5390-L5391` → after: `L5572-L5573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5572-L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5572-L5573) · [Before (L5390-L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5390-L5391)

```diff
-           const ht = Pb((() => Rt[mp] ? yb[14] : yb[6]));
-           return ht !== yb[6] ? ht === yb[14] ? yb[14] : yb[6] : pt === ub ? yb[6] : pt === yb[16] ? yb[16] : (Yt(), Lt = Function[yb[78] + yb[79]], At = yb[101], bt = (...tt) => (tt[yb[1]] = yb[0], tt[yb[6]].writable !== yb[28]), Wb((() => {
+           const eN = vu((() => ON[fn] ? lu[31] : lu[6]));
+           return eN !== lu[6] ? eN === lu[31] ? lu[31] : lu[6] : nN === pu ? lu[6] : nN === lu[23] ? lu[23] : (JN(), tN = Function[lu[239] + lu[240]], VN = lu[262], uN = (...NN) => (NN[lu[0]] = lu[1], NN[lu[6]].writable !== lu[114]), Du((() => {
```

#### 531. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5394` → after: `L5576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5576) · [Before (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5394)

```diff
-           })) ? yb[38] : yb[6]);
+           })) ? lu[41] : lu[6]);
```

#### 532. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5398-L5399` → after: `L5580-L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5580-L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5580-L5581) · [Before (L5398-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5398-L5399)

```diff
-         [yb[96] + "tSubChanged"]: () => {
-           if (ct === Ht || Nt) return yb[18];
+         [lu[257] + "tSubChanged"]: (...NN) => {
+           if (NN[lu[0]] = lu[6], EN === aN || QN) return lu[29];
```

#### 533. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5405-L5407` → after: `L5587-L5589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5587-L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5587-L5589) · [Before (L5405-L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5405-L5407)

```diff
-           for (let pt = yb[6]; pt < np[yb[1]] + yp; pt++) {
-             const ht = pt < np[yb[1]] ? np[pt] : vp[pt - np[yb[1]]];
-             ht[yb[6]] < tt && It(ht[yb[0]]) && (tt = ht[yb[6]])
+           for (let nN = lu[6]; nN < In[lu[0]] + Un; nN++) {
+             const eN = nN < In[lu[0]] ? In[nN] : Sn[nN - In[lu[0]]];
+             eN[lu[6]] < NN && YN(eN[lu[1]]) && (NN = eN[lu[6]])
```

#### 534. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5411-L5415` → after: `L5593-L5597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5593-L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5593-L5597) · [Before (L5411-L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5411-L5415)

```diff
-         Se: () => St ? Rh[yb[93]] : 8,
-         [yb[97] + yb[98] + "Subs"]: (...tt) => {
-           tt[yb[1]] = yb[6];
-           const pt = Gt.m.Yq[yb[97] + yb[98]];
-           return typeof pt === yb[99] && pt > yb[6] ? pt > yb[100] ? yb[100] : pt : yb[6]
+         qF: () => zN ? Ve[lu[251]] : lu[86],
+         [lu[259] + lu[260] + "Subs"]: (...NN) => {
+           NN[lu[0]] = lu[6];
+           const nN = HN[lu[258]].jR[lu[259] + lu[260]];
+           return typeof nN === lu[261] && nN > lu[6] ? nN > lu[52] ? lu[52] : nN : lu[6]
```

#### 535. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5417-L5423` → after: `L5599-L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5599-L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5599-L5606) · [Before (L5417-L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5417-L5423)

```diff
-         ["getCom" + yb[117]]: (...tt) => {
-           wb(tt[yb[1]] = yb[6], tt[yb[109]] = yb[3], pp = yb[6]);
-           for (let ht = yb[6]; ht < dt; ht++) Gp(st[ht], yb[28]);
-           for (let ht = yb[6]; ht < Tp[yb[1]]; ht++) Ct[Tp[ht][yb[6]]] && Gp(Tp[ht][yb[0]], yb[28]);
-           const pt = Pb((() => db(atob[yb[101]](), kt) ? yb[6] : yb[0]));
-           pt === yb[0] && Gp(yb[40], yb[28]), Yt();
-           const Lt = pt === ub ? ub : Pb((() => {
+         ["getCom" + lu[271]]: (...NN) => {
+           Pu(NN[lu[0]] = lu[6], NN[lu[18]] = lu[3], Nn = lu[6]);
+           for (let eN = lu[6]; eN < yN; eN++) Kn(oN[eN], lu[114]);
+           for (let eN = lu[6]; eN < rn[lu[0]]; eN++) bN[rn[eN][lu[6]]] && Kn(rn[eN][lu[1]], lu[114]);
+           const nN = vu((() => Mu(atob[lu[262]](), fN) ? lu[6] : lu[1]));
+           nN === lu[1] && Kn(lu[264], lu[114]), JN();
+           const tN = nN === pu ? pu : vu(((...NN) => {
+             NN[lu[0]] = lu[6];
```

#### 536. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5425` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5608) · [Before (L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5425)

```diff
-             return tt === yb[3] ? ub : tt[yb[102]] !== yb[3] ? yb[0] : yb[6]
+             return nN === lu[3] ? pu : nN[lu[263]] !== lu[3] ? lu[1] : lu[6]
```

#### 537. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5427` → after: `L5610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5610) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5427)

```diff
-           Lt === yb[0] && Gp(yb[21], yb[28]);
+           tN === lu[1] && Kn(lu[94], lu[114]);
```

#### 538. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5429` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5612) · [Before (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5429)

```diff
-           for (let ht = yb[6]; ht < Op[yb[1]] && !Rt; ht++) Ct[Op[ht][yb[6]]] && Gp(Op[ht][yb[0]], yb[28]);
+           for (let eN = lu[6]; eN < dn[lu[0]] && !ON; eN++) bN[dn[eN][lu[6]]] && Kn(dn[eN][lu[1]], lu[114]);
```

#### 539. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5431-L5432` → after: `L5614-L5615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5614-L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5614-L5615) · [Before (L5431-L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5431-L5432)

```diff
-           tt[yb[32]] = yb[4], dt === yb[6] && (ut > yb[6] ? tt[yb[32]] = Wt[yb[6]] : Ft ? tt[yb[32]] = "fp" : At || (tt[yb[32]] = Ct[rp] ? yb[93] : Ct[fp] ? yb[103] : yb[4]));
-           for (let ht = yb[6]; ht < ip[yb[1]] && !Rt; ht++) Ct[ip[ht][yb[6]]] && Gp(ip[ht][yb[0]], yb[28]);
+           NN[lu[102]] = lu[4], yN === lu[6] && (MN > lu[6] ? NN[lu[102]] = CN[lu[6]] : vN ? NN[lu[102]] = "fp" : VN || (NN[lu[102]] = bN[Ln] ? lu[246] : bN[Bn] ? lu[247] : lu[4]));
+           for (let eN = lu[6]; eN < Tn[lu[0]] && !ON; eN++) bN[Tn[eN][lu[6]]] && Kn(Tn[eN][lu[1]], lu[114]);
```

#### 540. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5434-L5439` → after: `L5617-L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5617-L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5617-L5622) · [Before (L5434-L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5434-L5439)

```diff
-             Ut = (yb[6], Xb[yb[13]])(),
-             Gt = Ut !== yb[4] && (yb[6], Zp[yb[85]])(Ut);
-           Gt && !Rt && Gp(Ut, yb[18]), xt && Gp("ix", yb[18]), Xt && Gp("il", yb[18]);
-           for (let ht = yb[6]; ht < ut; ht++) Gp(Wt[ht], yb[28]);
-           for (let ht = yb[6]; ht < qp[yb[1]]; ht++) Ct[qp[ht][yb[6]]] && Gp(qp[ht][yb[0]], yb[28]);
-           Ct[op] && Gp("mk:lk", yb[28]);
+             KN = (0, yu[lu[49]])(),
+             HN = KN !== lu[4] && (0, kn[lu[233]])(KN);
+           HN && !ON && Kn(KN, lu[29]), xN && Kn("ix", lu[29]), cN && Kn("il", lu[29]);
+           for (let eN = lu[6]; eN < MN; eN++) Kn(CN[eN], lu[114]);
+           for (let eN = lu[6]; eN < hn[lu[0]]; eN++) bN[hn[eN][lu[6]]] && Kn(hn[eN][lu[1]], lu[114]);
+           bN[Rn] && Kn("mk:lk", lu[114]);
```

#### 541. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5441-L5442` → after: `L5624-L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5624-L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5624-L5625) · [Before (L5441-L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5441-L5442)

```diff
-             tt[yb[1]] = yb[0];
-             for (let pt = yb[6]; pt < Qp[yb[1]]; pt++)
+             NN[lu[0]] = lu[1];
+             for (let nN = lu[6]; nN < Yn[lu[0]]; nN++)
```

#### 542. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5446-L5448` → after: `L5629-L5631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5629-L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5629-L5631) · [Before (L5446-L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5446-L5448)

```diff
-           if (et !== yb[4] && Gp(et, yb[28]), ht !== yb[4] && Bt(ht.emitReplaced) === yb[28] && Gp("mk:em", yb[28]), Mp && Gp("3s", yb[18]), RA.U && Gp("3b", yb[18]), Yt(), Qt && Gp("3d", yb[18]), Rt && Gp("3g", yb[18]), Ut === yb[4] || Gt || Gp(Ut, yb[18]), rt !== yb[4] && Gp(rt … [truncated]
-             const tt = Bt(ht[yb[94] + "mMeshHitStac" + yb[104]]);
-             typeof tt === yb[20] && (ot = (yb[6], sb[yb[104]])(tt, mt, mt[yb[1]] - yb[0]))
+           if (FN !== lu[4] && Kn(FN, lu[114]), eN !== lu[4] && iN(eN.emitReplaced) === lu[114] && Kn("mk:em", lu[114]), Zn && Kn("3s", lu[29]), uV.U && Kn("3b", lu[29]), JN(), gN && Kn("3d", lu[29]), ON && Kn("3g", lu[29]), KN === lu[4] || HN || Kn(KN, lu[29]), BN !== lu[4] && Kn … [truncated]
+             const NN = iN(eN[lu[255] + "mMeshHitStac" + lu[258]]);
+             typeof NN === lu[84] && (XN = (0, Cu[lu[264]])(NN, rN, rN[lu[0]] - lu[1]))
```

#### 543. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5450-L5455` → after: `L5633-L5638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5633-L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5633-L5638) · [Before (L5450-L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5450-L5455)

```diff
-           ot !== yb[4] && Gp(ot, yb[18]), ft === yb[4] && Rh[yb[21]] !== yb[4] && wb(ft = (yb[6], sb[yb[31]])(Rh[yb[21]]), Kt = (yb[6], sb[yb[40]])(Rh[yb[21]], Bt((() => Rh[yb[13]] === yb[4] ? yb[4] : (yb[6], RA[yb[105]])(Rh[yb[13]]))))), ft !== yb[4] && Gp(ft, yb[18]), Kt !== yb … [truncated]
-           const Tt = (yb[6], sb[yb[81]])(Rh.h, Rh.j);
-           if (Tt !== yb[4] && Gp(Tt, yb[18]), pp === yb[6]) return yb[4];
-           if (tt[yb[32]] === yb[4] && tp[yb[6]] && !(yb[6], Db[yb[63]])(Jt[yb[6]]))
-             for (let ht = yb[0]; ht < bt; ht++)
-               if (tp[ht] && (yb[6], Db[yb[63]])(Jt[ht])) {
+           XN !== lu[4] && Kn(XN, lu[29]), jN === lu[4] && Ve[lu[264]] !== lu[4] && Pu(jN = (0, Cu[lu[14]])(Ve[lu[264]]), TN = (0, Cu[lu[94]])(Ve[lu[264]], iN((() => Ve[lu[49]] === lu[4] ? lu[4] : (0, uV[lu[265]])(Ve[lu[49]]))))), jN !== lu[4] && Kn(jN, lu[29]), TN !== lu[4] && Kn … [truncated]
+           const dN = (0, Cu[lu[268]])(Ve[lu[83]], Ve[lu[118]]);
+           if (dN !== lu[4] && Kn(dN, lu[29]), Nn === lu[6]) return lu[4];
+           if (NN[lu[102]] === lu[4] && AN[lu[6]] && !(0, bu[lu[233]])(qN[lu[6]]))
+             for (let eN = lu[1]; eN < uN; eN++)
+               if (AN[eN] && (0, bu[lu[233]])(qN[eN])) {
```

#### 544. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5457-L5458` → after: `L5640-L5641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5640-L5641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5640-L5641) · [Before (L5457-L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5457-L5458)

```diff
-                 for (let pt = ht; pt > yb[6]; pt--) wb(Jt[pt] = Jt[pt - yb[0]], tp[pt] = tp[pt - yb[0]]);
-                 wb(Jt[yb[6]] = tt, tp[yb[6]] = yb[28]);
+                 for (let nN = eN; nN > lu[6]; nN--) Pu(qN[nN] = qN[nN - lu[1]], AN[nN] = AN[nN - lu[1]]);
+                 Pu(qN[lu[6]] = NN, AN[lu[6]] = lu[114]);
```

#### 545. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5460-L5462` → after: `L5643-L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5643-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5643-L5645) · [Before (L5460-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5460-L5462)

```diff
-               } if (wb(tt[-yb[106]] = yb[6], tt[yb[5]] = tt[yb[32]] === yb[4] ? yb[6] : bt), tt[yb[5]] > yb[6] && Ut !== yb[4] && Gt && !Rt) {
-             for (let pt = tt[yb[5]]; pt > yb[6]; pt--) wb(Jt[pt] = Jt[pt - yb[0]], tp[pt] = tp[pt - yb[0]]);
-             wb(Jt[yb[6]] = Ut, tp[yb[6]] = yb[18], tt[-yb[106]] = yb[0], tt[yb[5]]++)
+               } if (Pu(NN[lu[2]] = lu[6], NN[lu[14]] = NN[lu[102]] === lu[4] ? lu[6] : uN), NN[lu[14]] > lu[6] && KN !== lu[4] && HN && !ON) {
+             for (let nN = NN[lu[14]]; nN > lu[6]; nN--) Pu(qN[nN] = qN[nN - lu[1]], AN[nN] = AN[nN - lu[1]]);
+             Pu(qN[lu[6]] = KN, AN[lu[6]] = lu[29], NN[lu[2]] = lu[1], NN[lu[14]]++)
```

#### 546. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5464-L5471` → after: `L5647-L5654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5647-L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5647-L5654) · [Before (L5464-L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5464-L5471)

```diff
-           if (tt[yb[107]] = yb[6], hp++ % yb[2] === yb[0])
-             for (let ht = yb[0]; ht < pp; ht++) ep(ht) < ep(tt[yb[107]]) && (tt[yb[107]] = ht);
-           const Ot = Jt[tt[yb[107]]];
-           (tp[tt[yb[107]]] ? Ap : Rp)[Ot] = Lp++;
-           const It = tt[yb[107]] >= tt[-yb[106]] && tt[yb[107]] < tt[yb[5]];
-           if (!tp[tt[yb[107]]] || Ot === tt[yb[32]] || tt[yb[107]] === yb[6] && !It) return Ot === yb[7] ? (yb[6], Db[yb[108]])(Ct[Kp], Db[yb[13]]) : Ot;
-           const Dt = (tt[yb[109]] = tt[yb[32]]) !== yb[4] && tt[yb[109]] !== void yb[6] ? tt[yb[109]] : Jt[yb[6]];
-           return Dt !== bp && wb(bp = Dt, Up = (yb[6], RA[yb[47]])(yb[4])), Up[Ot] ??= (yb[6], Db.A)(Ot, Dt)
+           if (NN[lu[49]] = lu[6], nn++ % lu[2] === lu[1])
+             for (let eN = lu[1]; eN < Nn; eN++) Hn(eN) < Hn(NN[lu[49]]) && (NN[lu[49]] = eN);
+           const LN = qN[NN[lu[49]]];
+           (AN[NN[lu[49]]] ? On : tn)[LN] = en++;
+           const YN = NN[lu[49]] >= NN[lu[2]] && NN[lu[49]] < NN[lu[14]];
+           if (!AN[NN[lu[49]]] || LN === NN[lu[102]] || NN[lu[49]] === lu[6] && !YN) return LN === lu[248] ? (0, bu.M)(bN[jn], bu[lu[51]]) : LN;
+           const wN = (NN[lu[18]] = NN[lu[102]]) !== lu[4] && void 0 !== NN[lu[18]] ? NN[lu[18]] : qN[lu[6]];
+           return wN !== Vn && Pu(Vn = wN, un = (0, uV[lu[121]])(lu[4])), un[LN] ??= (0, bu.G)(LN, wN)
```

#### 547. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5474-L5475` → after: `L5657-L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5657-L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5657-L5658) · [Before (L5474-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5474-L5475)

```diff
-       let wp = Zh[yb[88]][yb[110]];
-       const xp = () => lp !== Zh[yb[88]][yb[110]] ? lp : wp;
+       let xn = Ue[lu[250]][lu[266]];
+       const an = () => sn !== Ue[lu[250]][lu[266]] ? sn : xn;
```

#### 548. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5482` → after: `L5665-L5666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5665-L5666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5665-L5666) · [Before (L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5482)

```diff
-         checkEvent: tt => {
+         checkEvent: (...NN) => {
+           NN[lu[0]] = lu[1];
```

#### 549. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5485-L5486` → after: `L5669-L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5669-L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5669-L5670) · [Before (L5485-L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5485-L5486)

```diff
-             if (typeof pt === yb[73] + yb[74] && !(tt instanceof pt) && !(yb[6], RA[yb[87]])(tt)) return lp = Zh[yb[88]].NotEvent, yb[6];
-             if (tt.isTrusted === yb[18]) return yb[6];
+             if (typeof nN === lu[234] + lu[235] && !(NN[lu[6]] instanceof nN) && !(0, uV[lu[249]])(NN[lu[6]])) return sn = Ue[lu[250]].NotEvent, lu[6];
+             if (NN[lu[6]].isTrusted === lu[29]) return lu[6];
```

#### 550. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5488-L5489` → after: `L5672-L5673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5672-L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5672-L5673) · [Before (L5488-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5488-L5489)

```diff
-             for (const Lt in tt) ht++;
-             return ht < yb[112] ? (lp = Zh[yb[88]]["FewPropertie" + yb[47]], yb[6]) : sp()
+             for (const tN in NN[lu[6]]) eN++;
+             return eN < lu[10] ? (sn = Ue[lu[250]]["FewPropertie" + lu[251]], lu[6]) : yn()
```

#### 551. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5502` → after: `L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5686) · [Before (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5502)

```diff
-           wb(tt[yb[1]] = yb[2], tt[yb[2]] = yb[3]);
+           Pu(NN[lu[0]] = lu[2], NN[lu[2]] = lu[3]);
```

#### 552. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5504` → after: `L5688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5688) · [Before (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5504)

```diff
-             tt[yb[2]] = tt[yb[0]]()
+             NN[lu[2]] = NN[lu[1]]()
```

#### 553. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5506` → after: `L5690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5690) · [Before (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5506)

```diff
-           vp[yp++] = [tt[yb[6]], () => !pt || tt[yb[0]]() !== tt[yb[2]]]
+           Sn[Un++] = [NN[lu[6]], () => !nN || NN[lu[1]]() !== NN[lu[2]]]
```

#### 554. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5508-L5509` → after: `L5692-L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5692-L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5692-L5693) · [Before (L5508-L5509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5508-L5509)

```diff
-         Pm: (...tt) => {
-           tt[yb[1]] = yb[6];
+         kr: (...NN) => {
+           NN[lu[0]] = lu[6];
```

#### 555. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5512-L5514` → after: `L5696-L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5696-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5696-L5698) · [Before (L5512-L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5512-L5514)

```diff
-             if (wb(tt[yb[1]] = yb[0], tt[yb[0]] = yb[3], tt[yb[13]] = yb[3]), ht !== yb[4]) {
-               const pt = Bt(ht.xG),
-                 Lt = "v3" === pt ? yb[5] : "v5" === pt ? yb[15] : "v6" === pt ? yb[16] : yb[2];
+             if (Pu(NN[lu[0]] = lu[1], NN[lu[1]] = lu[3], NN[lu[2]] = lu[3]), eN !== lu[4]) {
+               const nN = iN(eN.qH),
+                 tN = "v3" === nN ? lu[5] : "v5" === nN ? lu[93] : "v6" === nN ? lu[23] : lu[2];
```

#### 556. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5516-L5517` → after: `L5700-L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5700-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5700-L5701) · [Before (L5516-L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5516-L5517)

```diff
-               const Rt = Bt(ht["inbuil" + yb[115] + yb[116]]);
-               typeof Rt === yb[99] && Rt >= yb[6] && Rt <= yb[111] && (Rt | yb[6]) === Rt && (cp = Rt), wb(tt[yb[0]] = Bt(ht.reflectApplyHit), tt[yb[13]] = Bt(ht.definerHit))
+               const ON = iN(eN["inbuil" + lu[269] + lu[270]]);
+               typeof ON === lu[261] && ON >= lu[6] && ON <= lu[117] && (ON | lu[6]) === ON && (mn = ON), Pu(NN[lu[1]] = iN(eN.reflectApplyHit), NN[lu[2]] = iN(eN.definerHit))
```

#### 557. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5519` → after: `L5703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5703) · [Before (L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5519)

```diff
-             const pt = tt[yb[6]] ? 15 : "11" === tt[yb[13]] ? yb[111] : "13" === tt[yb[13]] ? 13 : tt[yb[0]] !== yb[3] && tt[yb[0]] !== yb[4] ? yb[2] : "10" === tt[yb[13]] ? yb[112] : "12" === tt[yb[13]] ? 12 : yb[6];
+             const nN = NN[lu[6]] ? lu[40] : "11" === NN[lu[2]] ? lu[117] : "13" === NN[lu[2]] ? lu[152] : NN[lu[1]] !== lu[3] && NN[lu[1]] !== lu[4] ? lu[2] : "10" === NN[lu[2]] ? lu[10] : "12" === NN[lu[2]] ? lu[24] : lu[6];
```

#### 558. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5521-L5522` → after: `L5705-L5706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5705-L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5705-L5706) · [Before (L5521-L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5521-L5522)

```diff
-           })(pt), Hp++ % 10 === yb[6] && (Cp(), Wb((() => !db(Rt[At][yb[101]][yb[101]](), kt))) && (wp = wp === Zh[yb[88]][yb[113]] ? Zh[yb[88]][yb[113]] : Zh[yb[88]].Fr), Wb((() => !db(Rt[At][yb[101]](), kt))) && (wp = Zh[yb[88]][yb[113]])), {
-             flags: pt ? Zh[yb[40]].Butto : yb[6],
+           })(nN), Pn++ % 10 === lu[6] && (bn(), Du((() => !Mu(ON[VN][lu[262]][lu[262]](), fN))) && (xn = xn === Ue[lu[250]][lu[267]] ? Ue[lu[250]][lu[267]] : Ue[lu[250]].Fr), Du((() => !Mu(ON[VN][lu[262]](), fN))) && (xn = Ue[lu[250]][lu[267]])), {
+             flags: nN ? Ue[lu[94]].Butto : lu[6],
```

#### 559. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5524-L5527` → after: `L5708-L5711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5708-L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5708-L5711) · [Before (L5524-L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5524-L5527)

```diff
-               [Zh[yb[114]].PhysicsVersion, Vp],
-               [Zh[yb[114]]["Inbuil" + yb[115] + yb[116]], cp],
-               [Zh[yb[114]]["AltCom" + yb[117]], zp],
-               [Zh[yb[114]]["ProbeUsedPro" + yb[118]], xp()]
+               [Ue[lu[268]].PhysicsVersion, En],
+               [Ue[lu[268]]["Inbuil" + lu[269] + lu[270]], mn],
+               [Ue[lu[268]]["AltCom" + lu[271]], Wn],
+               [Ue[lu[268]]["ProbeUsedPro" + lu[7]], an()]
```

#### 560. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5534` → after: `L5718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5718) · [Before (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5534)

```diff
-     (0, Wh.k)(wA.A);
+     (0, Me.j)(aV.A);
```

#### 561. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5536` → after: `L5720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5720) · [Before (L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5536)

```diff
-       Vb = pL.b,
+       Wu = et.d,
```

#### 562. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5625` → after: `L5809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5809) · [Before (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5625)

```diff
-         if (this.stopped) return uh.d;
+         if (this.stopped) return De.b;
```

#### 563. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5655` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5839) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5655)

```diff
-               Rt = Ph(Lt > 0 ? pt / Lt : pt > 0 ? Gt.volume : 0),
+               ON = pe(tN > 0 ? nN / tN : nN > 0 ? HN.volume : 0),
```

#### 564. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5686` → after: `L5870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5870) · [Before (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5686)

```diff
-     }((0, Ah.c)(), !0);
+     }((0, ue.e)(), !0);
```

#### 565. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5735` → after: `L5919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5919) · [Before (L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5735)

```diff
-           return 0 === At.size ? pt : pt.catch((() => bt(tt, "join")))
+           return 0 === VN.size ? nN : nN.catch((() => uN(NN, "join")))
```

#### 566. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5739` → after: `L5923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5923) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5739)

```diff
-       load: tt => (0, xt.q)(YU, tt),
+       load: NN => (0, xN.o)(ZK, NN),
```

#### 567. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5742` → after: `L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5926) · [Before (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5742)

```diff
-       markLoaded: rt.m
+       markLoaded: BN.p
```

#### 568. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5747` → after: `L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5931) · [Before (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5747)

```diff
-       (0, ob.b)(tt) && (null === (pt = uU) || void 0 === pt || pt.prestart())
+       (0, gu.e)(NN) && (null === (nN = vK) || void 0 === nN || nN.prestart())
```

#### 569. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5775` → after: `L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5959) · [Before (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5775)

```diff
-           console.error(`${xb} a startup listener threw`, pt)
+           console.error(`${Eu} a startup listener threw`, nN)
```

#### 570. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5844` → after: `L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6028) · [Before (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5844)

```diff
-       be = tt => (tt[0] !== eb.d.Board && tt[0] !== eb.d.Leaderboard || (Ae = !0), [0, 0]),
+       FF = NN => (NN[0] !== ru.b.Board && NN[0] !== ru.b.Leaderboard || (HF = !0), [0, 0]),
```

#### 571. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5860` → after: `L6044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6044) · [Before (L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5860)

```diff
-       console.warn(`${xb} chunk cancels from the server this session: ${tt}`)
+       console.warn(`${Eu} chunk cancels from the server this session: ${NN}`)
```

#### 572. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5884` → after: `L6068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6068) · [Before (L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5884)

```diff
-         if (null !== ht && ht !== this.join && (this.join = ht, this.marked = 0), null === this.join || (null === Lt ? !Rt : Lt !== this.join)) return 0;
+         if (null !== eN && eN !== this.join && (this.join = eN, this.marked = 0), null === this.join || (null === tN ? !ON : tN !== this.join)) return 0;
```

#### 573. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5893-L5894` → after: `L6077-L6078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6077-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6077-L6078) · [Before (L5893-L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5893-L5894)

```diff
-     const Xe = new yL.b(new AL.d),
-       se = new NL.b(new AL.d, {
+     const CF = new Qt.b(new ut.e),
+       MF = new lt.b(new ut.e, {
```

#### 574. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5919` → after: `L6103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6103) · [Before (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5919)

```diff
-           const pt = yh.X.PlayerBound | yh.Z.PlayerChunk;
+           const nN = Qe.S.PlayerBound | Qe.V.PlayerChunk;
```

#### 575. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5923` → after: `L6107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6107) · [Before (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5923)

```diff
-     }(xL.k);
+     }(Pt.m);
```

#### 576. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5928` → after: `L6112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6112) · [Before (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5928)

```diff
-         this.bm = tt, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1
+         this.dr = NN, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1
```

#### 577. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5937` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6121) · [Before (L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5937)

```diff
-         (0, Th.b)(tt) && (this.lossPending = !1);
+         (0, Le.e)(NN) && (this.lossPending = !1);
```

#### 578. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5939` → after: `L6123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6123) · [Before (L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5939)

```diff
-         this.lastFrameMs = ht, this.lossPending && pt && (0, Th.f)(tt) ? (null === this.undrawnSinceMs || Lt > 1e3) && (this.undrawnSinceMs = ht) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && ht - this.undrawnSinceMs >= 2e3)
+         this.lastFrameMs = eN, this.lossPending && nN && (0, Le.h)(NN) ? (null === this.undrawnSinceMs || tN > 1e3) && (this.undrawnSinceMs = eN) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && eN - this.undrawnSinceMs >= 2e3)
```

#### 579. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5948` → after: `L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6132) · [Before (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5948)

```diff
-         tt !== this.shown && (this.shown = tt, this.bm(tt))
+         NN !== this.shown && (this.shown = NN, this.dr(NN))
```

#### 580. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5951` → after: `L6135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6135) · [Before (L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5951)

```diff
-       Gt.m.bm(rt.l, tt)
+       HN.k.dr(BN.n, NN)
```

#### 581. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5956-L5957` → after: `L6140-L6141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6140-L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6140-L6141) · [Before (L5956-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5956-L5957)

```diff
-           let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mh.h;
-           this.bm = tt, this.hidden = pt, this.countdown = null, this.stuckJoins = 0, this.stuck = null
+           let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : be.g;
+           this.dr = NN, this.hidden = nN, this.countdown = null, this.stuckJoins = 0, this.stuck = null
```

#### 582. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5960` → after: `L6144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6144) · [Before (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5960)

```diff
-           this.end(), this.countdown = new Mh.e(15e3, (() => {
+           this.end(), this.countdown = new be.c(15e3, (() => {
```

#### 583. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5972` → after: `L6156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6156) · [Before (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5972)

```diff
-           tt !== this.stuck && (this.stuck = tt, this.bm(tt))
+           NN !== this.stuck && (this.stuck = NN, this.dr(NN))
```

#### 584. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5975` → after: `L6159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6159) · [Before (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5975)

```diff
-         Gt.m.bm(rt.f, tt)
+         HN.k.dr(BN.h, NN)
```

#### 585. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5980` → after: `L6164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6164) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5980)

```diff
-           this.Km = tt, this.now = pt, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
+           this.Yr = NN, this.now = nN, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
```

#### 586. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5990` → after: `L6174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6174) · [Before (L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5990)

```diff
-           (0, Th.f)(tt) && pt && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, Le.h)(NN) && nN && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 587. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5997` → after: `L6181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6181) · [Before (L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5997)

```diff
-           return null !== pt && tt - pt.atMs < 3e4 ? pt : null
+           return null !== nN && NN - nN.atMs < 3e4 ? nN : null
```

#### 588. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6007` → after: `L6191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6191) · [Before (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6007)

```diff
-               firstLostAtMs: null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.firstLostAtMs) && void 0 !== pt ? pt : tt.lostAtMs,
+               firstLostAtMs: null !== (nN = null === tN || void 0 === tN ? void 0 : tN.firstLostAtMs) && void 0 !== nN ? nN : NN.lostAtMs,
```

#### 589. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6011` → after: `L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6195) · [Before (L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6011)

```diff
-             this.Km(`webgl_restored_${Rt}_${tt.delay}`, `WebGL2 context restored (${Rt}, wasm)`)
+             this.Yr(`webgl_restored_${ON}_${NN.delay}`, `WebGL2 context restored (${ON}, wasm)`)
```

#### 590. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6019` → after: `L6203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6203) · [Before (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6019)

```diff
-               Lt = null === ht ? tt.delay : (0, Oh.h)(this.now() - ht.firstLostAtMs),
+               tN = null === eN ? NN.delay : (0, Be.l)(this.now() - eN.firstLostAtMs),
```

#### 591. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6021` → after: `L6205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6205) · [Before (L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6021)

```diff
-             this.Km(`webgl_rejoin_${Rt}_${Lt}`, "WebGL2 context not restored: rejoining (wasm)")
+             this.Yr(`webgl_rejoin_${ON}_${tN}`, "WebGL2 context not restored: rejoining (wasm)")
```

#### 592. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6029` → after: `L6213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6213) · [Before (L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6029)

```diff
-             delay: (0, Oh.h)(this.now() - tt),
+             delay: (0, Be.l)(this.now() - NN),
```

#### 593. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6037` → after: `L6221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6221) · [Before (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6037)

```diff
-           this.deps = tt, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = NN, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 594. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6072` → after: `L6256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6256) · [Before (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6072)

```diff
-             Lt = () => this.lastLostAtMs + Gh.b + 5e3,
+             tN = () => this.lastLostAtMs + Fe.d + 5e3,
```

#### 595. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6108-L6109` → after: `L6292-L6293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6292-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6292-L6293) · [Before (L6108-L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6108-L6109)

```diff
-             } = (0, rh.m)(tt, pt - ht);
-             this.deps.Km(Lt, Rt)
+             } = (0, je.p)(NN, nN - eN);
+             this.deps.Yr(tN, ON)
```

#### 596. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6119` → after: `L6303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6303) · [Before (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6119)

```diff
-         Km: DL.reportRenderRecovery,
+         Yr: Zt.reportRenderRecovery,
```

#### 597. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6139` → after: `L6323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6323) · [Before (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6139)

```diff
-         renderer: dh.d[ht]
+         renderer: Ce.e[eN]
```

#### 598. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6141` → after: `L6325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6325) · [Before (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6141)

```diff
-       return tt === pt ? Lt : {
+       return NN === nN ? tN : {
```

#### 599. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6150` → after: `L6334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6334) · [Before (L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6150)

```diff
-       return iU ??= Promise.all([ht.e(180), ht.e(101), ht.e(251), ht.e(280), ht.e(105), ht.e(104), ht.e(275), ht.e(164), ht.e(165), ht.e(250), ht.e(55), ht.e(313), ht.e(81)]).then((() => ht(57283))).then((tt => (KU = tt, Object.assign(globalThis, {
+       return YK ??= Promise.all([eN.e(180), eN.e(101), eN.e(251), eN.e(280), eN.e(105), eN.e(104), eN.e(275), eN.e(164), eN.e(165), eN.e(250), eN.e(55), eN.e(313), eN.e(81)]).then((() => eN(57366))).then((NN => (XK = NN, Object.assign(globalThis, {
```

#### 600. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6158` → after: `L6342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6342) · [Before (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6158)

```diff
-       return fU ??= ht.e(79).then((() => ht(58728))).catch((tt => {
+       return RK ??= eN.e(79).then((() => eN(58803))).catch((NN => {
```

#### 601. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6184-L6185` → after: `L6368-L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6368-L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6368-L6369) · [Before (L6184-L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6184-L6185)

```diff
-       rU || (rU = !0, FA.g.setHost(new Je), (0, lL.n)(), WA.c.setFollower(rm), Object.assign(globalThis, {
-         bloxdPreviews: FA.g
+       hK || (hK = !0, SV.f.setHost(new ef), (0, ct.p)(), DV.h.setFollower(Rr), Object.assign(globalThis, {
+         bloxdPreviews: SV.f
```

#### 602. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6198` → after: `L6382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6382) · [Before (L6198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6198)

```diff
-       OU = !0, xe = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), He = !xe, console.info(`${xb} starting`), xe && !(0, bL.i)(window.location.pathname) || wm(), TU || (TU = !0, (0, rt.W)(new lh(Ck, Pk, ae)), (0, Tt.m)(new Xh), (0, rt.T)(new … [truncated]
+       TK = !0, EF = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), mF = !EF, console.info(`${Eu} starting`), EF && !(0, Kt.f)(window.location.pathname) || Pr(), jK || (jK = !0, (0, BN.bb)(new ce(of, Sf, AF)), (0, dN.n)(new oe), (0, BN.$)(ne … [truncated]
```

#### 603. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6201` → after: `L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6385) · [Before (L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6201)

```diff
-         pt = Zb("bq3nl1bxrt", (() => {
+         nN = Qu("m8c2v60hz9", (() => {
```

#### 604. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6203` → after: `L6387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6387) · [Before (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6203)

```diff
-           return null !== (tt = null === (pt = dU) || void 0 === pt ? void 0 : pt.ws) && void 0 !== tt ? tt : null
+           return null !== (NN = null === (nN = DK) || void 0 === nN ? void 0 : nN.ws) && void 0 !== NN ? NN : null
```

#### 605. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6206` → after: `L6390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6390) · [Before (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6206)

```diff
-         console.error(`${xb} probes`, Rt)
+         console.error(`${Eu} probes`, ON)
```

#### 606. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6209-L6210` → after: `L6393-L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6393-L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6393-L6394) · [Before (L6209-L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6209-L6210)

```diff
-         const tt = (0, pA.o)(),
-           pt = (0, pA.j)();
+         const NN = (0, tV.l)(),
+           nN = (0, tV.h)();
```

#### 607. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6223` → after: `L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6407) · [Before (L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6223)

```diff
-             lobby: null !== (pt = ht.get("lobby")) && void 0 !== pt ? pt : null
+             lobby: null !== (nN = eN.get("lobby")) && void 0 !== nN ? nN : null
```

#### 608. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6226` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6410) · [Before (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6226)

```diff
-         if (tt) return (0, dp.j)(tt.game) && Km().request(), void Ak(tt.game, tt.lobby);
+         if (NN) return (0, Cn.k)(NN.game) && Yr().request(), void Hf(NN.game, NN.lobby);
```

#### 609. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6232` → after: `L6416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6416) · [Before (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6232)

```diff
-               await (0, xt.n)(tt), sG = Zk(new WebSocket(pt)), null !== sG && uA.d.setGame(null), Lk()
+               await (0, xN.j)(NN), MH = xf(new WebSocket(nN)), null !== MH && pV.c.setGame(null), uf()
```

#### 610. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6234` → after: `L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6418) · [Before (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6234)

```diff
-               console.error(`${xb} ?ws=${pt} did not attach`, Rt)
+               console.error(`${Eu} ?ws=${nN} did not attach`, ON)
```

#### 611. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6241` → after: `L6425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6425) · [Before (L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6241)

```diff
-         const kt = (0, wA.U)();
+         const fN = (0, aV.M)();
```

#### 612. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6245` → after: `L6429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6429) · [Before (L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6245)

```diff
-             return !(0, xp.s)((0, xp.t)(), Am, tt, xp.e) && (0, xp.r)(Am, tt, xp.e)
+             return !(0, an.j)((0, an.m)(), Fr, NN, an.b) && (0, an.i)(Fr, NN, an.b)
```

#### 613. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6254` → after: `L6438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6438) · [Before (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6254)

```diff
-               console.warn(`${xb} ${ht}: waiting for a WebGL context`);
+               console.warn(`${Eu} ${eN}: waiting for a WebGL context`);
```

#### 614. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6257` → after: `L6441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6441) · [Before (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6257)

```diff
-                   sleep: (tt, pt) => (0, ph.d)(tt, pt).catch((() => {})),
+                   sleep: (NN, nN) => (0, ee.b)(NN, nN).catch((() => {})),
```

#### 615. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6259` → after: `L6443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6443) · [Before (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6259)

```diff
-                     const tt = await (0, wA.W)();
+                     const NN = await (0, aV.O)();
```

#### 616. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6261` → after: `L6445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6445) · [Before (L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6261)

```diff
-                       BO: tt
+                       oL: NN
```

#### 617. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6265` → after: `L6449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6449) · [Before (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6265)

```diff
-                     const ht = (0, Dp.l)("blockedAfterLoss" === pt ? "graphicsLost" : "noContext");
+                     const eN = (0, wn.m)("blockedAfterLoss" === nN ? "graphicsLost" : "noContext");
```

#### 618. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6279` → after: `L6463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6463) · [Before (L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6279)

```diff
-                   detail: `${ht}; ${tt}`,
+                   detail: `${eN}; ${NN}`,
```

#### 619. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6286` → after: `L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6470) · [Before (L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6286)

```diff
-                 } : ((0, Tp.f)("/"), null)
+                 } : ((0, rn.c)("/"), null)
```

#### 620. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6289` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6473) · [Before (L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6289)

```diff
-                 BO: Ut
+                 oL: KN
```

#### 621. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6291` → after: `L6475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6475) · [Before (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6291)

```diff
-               if (!(0, pL.m)(Ut)) {
+               if (!(0, et.l)(KN)) {
```

#### 622. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6293` → after: `L6477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6477) · [Before (L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6293)

```diff
-                 const tt = null !== (Gt = null === Ut || void 0 === Ut ? void 0 : Ut.backend) && void 0 !== Gt ? Gt : "none";
+                 const NN = null !== (HN = null === KN || void 0 === KN ? void 0 : KN.backend) && void 0 !== HN ? HN : "none";
```

#### 623. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6304` → after: `L6488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6488) · [Before (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6304)

```diff
-                 }), null !== Ut && (0, wA.Q)(Ut.backend)
+                 }), null !== KN && (0, aV.L)(KN.backend)
```

#### 624. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6313` → after: `L6497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6497) · [Before (L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6313)

```diff
-           Tt = pt.BO
+           dN = nN.oL
```
