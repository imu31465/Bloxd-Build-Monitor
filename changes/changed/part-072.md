# Changed — Bundle Modifications Report (Part 072 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `72 / 82` (**364** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1061 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 237. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2986` → after: `L2988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L2988) · [Before (L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L2986)

```diff
-         this.arm = xx, this.offscreen = px, this.host = gx, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new zP, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
+         this.arm = PP, this.offscreen = JP, this.host = RP, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new wf, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
```

#### 238. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2993` → after: `L2995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L2995) · [Before (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L2993)

```diff
-         } = (0, DZ.h)();
+         } = (0, XA.k)();
```

#### 239. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3029` → after: `L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3031) · [Before (L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3029)

```diff
-         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && xx && !(0, AZ.g)(ZP, px)
+         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && PP && !(0, uA.h)(Af, JP)
```

#### 240. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3039` → after: `L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3041) · [Before (L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3039)

```diff
-         if (null !== Ux && this.fallBack(Ux), this.hold.set(this.holds(Px, Zx)), Zx - this.since >= 6e4 && this.Fs(Zx), !this.drawsMids) return;
+         if (null !== sP && this.fallBack(sP), this.hold.set(this.holds(fP, AP)), AP - this.since >= 6e4 && this.xg(AP), !this.drawsMids) return;
```

#### 241. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3057` → after: `L3059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3059) · [Before (L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3057)

```diff
-             }), (0, Nx.v)({
+             }), (0, yP.A)({
```

#### 242. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3064` → after: `L3066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3066) · [Before (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3064)

```diff
-         this.clearTimer(), this.hold.set(!1), bP = !1, this.Fs(performance.now())
+         this.clearTimer(), this.hold.set(!1), Sf = !1, this.xg(performance.now())
```

#### 243. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3067` → after: `L3069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3069) · [Before (L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3067)

```diff
-         return xx ? document.hidden ? "hidden" : (0, AZ.g)(ZP, Px) ? "projected" : px >= xP && px <= 20 ? "paced" === gx ? "gpu_paced" : Math.max(Zx, this.midCostMs) > px / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
+         return PP ? document.hidden ? "hidden" : (0, uA.h)(Af, fP) ? "projected" : JP >= Pf && JP <= 20 ? "paced" === RP ? "gpu_paced" : Math.max(AP, this.midCostMs) > JP / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
```

#### 244. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3071` → after: `L3073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3073) · [Before (L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3071)

```diff
-         if ((0, AZ.g)(ZP, performance.now())) return void this.skip("projected");
+         if ((0, uA.h)(Af, performance.now())) return void this.skip("projected");
```

#### 245. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3076` → after: `L3078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3078) · [Before (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3076)

```diff
-           case tg.Xb.Drawn:
+           case kR.Jb.Drawn:
```

#### 246. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3079` → after: `L3081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3081) · [Before (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3079)

```diff
-           case tg.Xb.Paced:
+           case kR.Jb.Paced:
```

#### 247. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3082` → after: `L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3084) · [Before (L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3082)

```diff
-           case tg.Xb.NotDrawn:
+           case kR.Jb.NotDrawn:
```

#### 248. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3085` → after: `L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3087) · [Before (L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3085)

```diff
-           case tg.Xb.Refused:
+           case kR.Jb.Refused:
```

#### 249. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3094` → after: `L3096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3096) · [Before (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3094)

```diff
-         this.skips.set(xx, (null !== (px = this.skips.get(xx)) && void 0 !== px ? px : 0) + 1), null !== this.lagSamples && this.count(`skip_${xx}`)
+         this.skips.set(PP, (null !== (JP = this.skips.get(PP)) && void 0 !== JP ? JP : 0) + 1), null !== this.lagSamples && this.count(`skip_${PP}`)
```

#### 250. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3100` → after: `L3102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3102) · [Before (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3100)

```diff
-         for (let gx = 0; gx < 32; gx++) px & 1 << gx && this.count(`refused_bit_${gx}`)
+         for (let RP = 0; RP < 32; RP++) JP & 1 << RP && this.count(`refused_bit_${RP}`)
```

#### 251. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3104` → after: `L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3106) · [Before (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3104)

```diff
-         null !== this.lagSamples && null !== UP && (UP[xx] = (null !== (px = UP[xx]) && void 0 !== px ? px : 0) + 1)
+         null !== this.lagSamples && null !== sf && (sf[PP] = (null !== (JP = sf[PP]) && void 0 !== JP ? JP : 0) + 1)
```

#### 252. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3128` → after: `L3130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3130) · [Before (L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3128)

```diff
-         for (const [bx, Fx] of this.skips) Ux[`skip_${bx}`] = Fx;
+         for (const [SP, GP] of this.skips) sP[`skip_${SP}`] = GP;
```

#### 253. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3137` → after: `L3139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3139) · [Before (L3137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3137)

```diff
-           return 0 === px.length ? null : null !== (gx = px[Math.min(px.length - 1, Math.ceil(xx * px.length) - 1)]) && void 0 !== gx ? gx : null
+           return 0 === JP.length ? null : null !== (RP = JP[Math.min(JP.length - 1, Math.ceil(PP * JP.length) - 1)]) && void 0 !== RP ? RP : null
```

#### 254. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3146` → after: `L3148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3148) · [Before (L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3146)

```diff
-     const wP = new Set([tg.Cb.KeyDown, tg.Cb.MouseMove, tg.Cb.MouseDown, tg.Cb.Wheel, tg.Cb.TouchStart, tg.Cb.TouchMove]);
+     const vf = new Set([kR.qb.KeyDown, kR.qb.MouseMove, kR.qb.MouseDown, kR.qb.Wheel, kR.qb.TouchStart, kR.qb.TouchMove]);
```

#### 255. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3149` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3151) · [Before (L3149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3149)

```diff
-       return (xx.shiftKey ? tg.Zb.Shift : 0) | (xx.ctrlKey ? tg.Zb.Ctrl : 0) | (xx.altKey ? tg.Zb.Alt : 0) | (xx.metaKey ? tg.Zb.Meta : 0) | ("repeat" in xx && xx.repeat ? tg.Zb.Repeat : 0) | (xx.isTrusted ? 0 : tg.Zb.Untrusted | function(xx) {
+       return (PP.shiftKey ? kR.Kb.Shift : 0) | (PP.ctrlKey ? kR.Kb.Ctrl : 0) | (PP.altKey ? kR.Kb.Alt : 0) | (PP.metaKey ? kR.Kb.Meta : 0) | ("repeat" in PP && PP.repeat ? kR.Kb.Repeat : 0) | (PP.isTrusted ? 0 : kR.Kb.Untrusted | function(PP) {
```

#### 256. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3154-L3155` → after: `L3156-L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3156-L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3156-L3157) · [Before (L3154-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3154-L3155)

```diff
-           } = (0, mZ.g)(xx.target);
-           return (px ? tg.Zb.UntrustedEditable : 0) | (gx ? tg.Zb.UntrustedOutsideView : 0)
+           } = (0, tA.f)(PP.target);
+           return (JP ? kR.Kb.UntrustedEditable : 0) | (RP ? kR.Kb.UntrustedOutsideView : 0)
```

#### 257. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3163` → after: `L3165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3165) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3163)

```diff
-       return "touchOnly" !== (0, iZ.d)() && "function" === typeof xx.requestPointerLock && !(0, uZ.e)(navigator.userAgent)
+       return "touchOnly" !== (0, CA.b)() && "function" === typeof PP.requestPointerLock && !(0, QA.h)(navigator.userAgent)
```

#### 258. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3167` → after: `L3169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3169) · [Before (L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3167)

```diff
-       return 0 === xx.button ? xx.altKey ? jZ.k["Alt+Left Click"] : jZ.k.Mouse1 : 1 === xx.button ? jZ.k.Mouse2 : jZ.k.Mouse3
+       return 0 === PP.button ? PP.altKey ? VA.i["Alt+Left Click"] : VA.i.Mouse1 : 1 === PP.button ? VA.i.Mouse2 : VA.i.Mouse3
```

#### 259. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3195` → after: `L3197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3197) · [Before (L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3195)

```diff
-             (0, GZ.x)(xx) || gx(xx)
+             (0, KA.u)(PP) || RP(PP)
```

#### 260. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3205` → after: `L3207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3207) · [Before (L3205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3205)

```diff
-         bx = (xx, gx, Zx, Px, Ux) => (!(0, EZ.b)() || !wP.has(xx)) && (px(xx, gx, Zx, Px, Ux), !0),
+         SP = (PP, RP, AP, fP, sP) => (!(0, bA.e)() || !vf.has(PP)) && (JP(PP, RP, AP, fP, sP), !0),
```

#### 261. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3207` → after: `L3209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3209) · [Before (L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3207)

```diff
-         fx = (0, rZ.h)(),
+         lP = (0, MA.e)(),
```

#### 262. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3209` → after: `L3211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3211) · [Before (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3209)

```diff
-           xx.ctrlKey && gx.ctrlCombosAreGames() && !(0, fZ.f)(xx.target) && xx.preventDefault()
+           PP.ctrlKey && RP.ctrlCombosAreGames() && !(0, GA.c)(PP.target) && PP.preventDefault()
```

#### 263. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3212` → after: `L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3214) · [Before (L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3212)

```diff
-           gx.inspect(xx, Zx, !1), px(tg.Cb.KeyUp, Zx, 0, 0, (0, VZ.t)(Px, xx.timeStamp)), gx.keyReleased(Zx)
+           RP.inspect(PP, AP, !1), JP(kR.qb.KeyUp, AP, 0, 0, (0, eA.q)(fP, PP.timeStamp)), RP.keyReleased(AP)
```

#### 264. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3222` → after: `L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3224) · [Before (L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3222)

```diff
-             for (const [px, gx] of wx) wx.delete(px), ax(xx, px, gx) || (sx.delete(px), kx(xx, jZ.k[px], NP(xx)))
+             for (const [JP, RP] of vP) vP.delete(JP), jP(PP, JP, RP) || (gP.delete(JP), IP(PP, VA.i[JP], yf(PP)))
```

#### 265. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3232` → after: `L3234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3234) · [Before (L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3232)

```diff
-         Yx = dx && (0, uZ.e)(navigator.userAgent);
+         ZP = HP && (0, QA.h)(navigator.userAgent);
```

#### 266. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3237` → after: `L3239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3239) · [Before (L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3237)

```diff
-           bx(tg.Cb.MouseMove, tg.bc.Point, px, gx, Zx)
+           SP(kR.qb.MouseMove, kR.Ob.Point, JP, RP, AP)
```

#### 267. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3247` → after: `L3249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3249) · [Before (L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3247)

```diff
-         "Escape" === xx.key ? (0, kg.C)(!0) : xx.repeat || (0, fZ.f)(xx.target) || (ox = !0, clearTimeout(Lx), Lx = window.setTimeout(Tx, 0))
+         "Escape" === PP.key ? (0, wR.E)(!0) : PP.repeat || (0, GA.c)(PP.target) || (hP = !0, clearTimeout(aP), aP = window.setTimeout(YP, 0))
```

#### 268. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3250` → after: `L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3252) · [Before (L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3250)

```diff
-         const px = jZ.k[xx.code];
+         const JP = VA.i[PP.code];
```

#### 269. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3252-L3253` → after: `L3254-L3255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3254-L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3254-L3255) · [Before (L3252-L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3252-L3253)

```diff
-         const Zx = (0, fZ.f)(xx.target);
-         Zx || !gx.prevents(px) && !vP.has(xx.code) || xx.preventDefault(), xx.repeat || gx.inspect(xx, px, !0), bx(tg.Cb.KeyDown, px, 0, 0, (0, VZ.t)(NP(xx), xx.timeStamp)) && sx.set(xx.code, px), Zx || gx.keyPressed(px)
+         const AP = (0, GA.c)(PP.target);
+         AP || !RP.prevents(JP) && !Lf.has(PP.code) || PP.preventDefault(), PP.repeat || RP.inspect(PP, JP, !0), SP(kR.qb.KeyDown, JP, 0, 0, (0, eA.q)(yf(PP), PP.timeStamp)) && gP.set(PP.code, JP), AP || RP.keyPressed(JP)
```

#### 270. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3258-L3259` → after: `L3260-L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3260-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3260-L3261) · [Before (L3258-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3258-L3259)

```diff
-         "Escape" === xx.key && (0, kg.C)(!1), zx(xx), sx.delete(xx.code), wx.delete(xx.code), lx(xx);
-         const px = jZ.k[xx.code];
+         "Escape" === PP.key && (0, wR.E)(!1), wP(PP), gP.delete(PP.code), vP.delete(PP.code), zP(PP);
+         const JP = VA.i[PP.code];
```

#### 271. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3265` → after: `L3267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3267) · [Before (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3265)

```diff
-         "mouse" === qx && hx() ? nx(xx, xx.movementX, xx.movementY) : Fx() ? (FP(xx.timeStamp, !0), bx(tg.Cb.MouseMove, tg.bc.Stamped, xx.movementX, xx.movementY, (0, VZ.t)(0, xx.timeStamp))) : bx(tg.Cb.MouseMove, 0, xx.movementX, xx.movementY, 0)
+         "mouse" === nP && DP() ? TP(PP, PP.movementX, PP.movementY) : GP() ? (Gf(PP.timeStamp, !0), SP(kR.qb.MouseMove, kR.Ob.Stamped, PP.movementX, PP.movementY, (0, eA.q)(0, PP.timeStamp))) : SP(kR.qb.MouseMove, 0, PP.movementX, PP.movementY, 0)
```

#### 272. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3274-L3275` → after: `L3276-L3277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3276-L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3276-L3277) · [Before (L3274-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3274-L3275)

```diff
-           const Ux = Zx <= 2 ? null !== (Px = Bx[Zx]) && void 0 !== Px ? Px : IP(xx) : void 0;
-           void 0 !== Ux && gx.inspect(xx, Ux, !1), px(tg.Cb.MouseUp, Zx, xx.clientX, xx.clientY, (0, VZ.t)(NP(xx), xx.timeStamp)), void 0 !== Ux && gx.keyReleased(Ux)
+           const sP = AP <= 2 ? null !== (fP = mP[AP]) && void 0 !== fP ? fP : pf(PP) : void 0;
+           void 0 !== sP && RP.inspect(PP, sP, !1), JP(kR.qb.MouseUp, AP, PP.clientX, PP.clientY, (0, eA.q)(yf(PP), PP.timeStamp)), void 0 !== sP && RP.keyReleased(sP)
```

#### 273. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3279` → after: `L3281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3281) · [Before (L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3279)

```diff
-           if (gx && (ex = Zx && 0 !== (xx.buttons & cP(px)) ? ex | 1 << px : ex & ~(1 << px)), !Zx) return; - 1 === px && 0 !== xx.buttons && (Xx = !0);
+           if (RP && (OP = AP && 0 !== (PP.buttons & xf(JP)) ? OP | 1 << JP : OP & ~(1 << JP)), !AP) return; - 1 === JP && 0 !== PP.buttons && (rP = !0);
```

#### 274. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3290` → after: `L3292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3292) · [Before (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3290)

```diff
-         if ((0, EZ.b)()) return;
+         if ((0, bA.e)()) return;
```

#### 275. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3293` → after: `L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3295) · [Before (L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3293)

```diff
-         if (!Fx() && (0, kg.L)() && (0, kg.g)() && (Qx = !0, !Jx)) return void(Cx |= Zx);
+         if (!GP() && (0, wR.J)() && (0, wR.d)() && (cP = !0, !NP)) return void(iP |= AP);
```

#### 276. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3296` → after: `L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3298) · [Before (L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3296)

```diff
-         void 0 !== Px && (Bx[xx.button] = Px, gx.inspect(xx, Px, !0)), hx() && nx(xx, 0, 0), px(tg.Cb.MouseDown, xx.button, xx.clientX, xx.clientY, (0, VZ.t)(NP(xx), xx.timeStamp)), Hx |= Zx, void 0 !== Px && gx.keyPressed(Px)
+         void 0 !== fP && (mP[PP.button] = fP, RP.inspect(PP, fP, !0)), DP() && TP(PP, 0, 0), JP(kR.qb.MouseDown, PP.button, PP.clientX, PP.clientY, (0, eA.q)(yf(PP), PP.timeStamp)), WP |= AP, void 0 !== fP && RP.keyPressed(fP)
```

#### 277. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3308` → after: `L3310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3310) · [Before (L3308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3308)

```diff
-         (Fx() || (0, kg.p)() && (0, SZ.w)()) && (xx.ctrlKey || fx && !document.fullscreenElement) && xx.preventDefault()
+         (GP() || (0, wR.k)() && (0, BA.r)()) && (PP.ctrlKey || lP && !document.fullscreenElement) && PP.preventDefault()
```

#### 278. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3311` → after: `L3313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3313) · [Before (L3311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3311)

```diff
-         Kx(xx), lx(xx), Dx(xx, -1, !1), bx(tg.Cb.Wheel, xx.deltaMode, xx.deltaX, xx.deltaY, 0)
+         FP(PP), zP(PP), oP(PP, -1, !1), SP(kR.qb.Wheel, PP.deltaMode, PP.deltaX, PP.deltaY, 0)
```

#### 279. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3323` → after: `L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3325) · [Before (L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3323)

```diff
-       tx((0, kg.p)()), Zx.push((0, kg.v)(tx)), Zx.push((() => {
+       qP((0, wR.k)()), AP.push((0, wR.s)(qP)), AP.push((() => {
```

#### 280. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3337-L3339` → after: `L3339-L3341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3339-L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3339-L3341) · [Before (L3337-L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3337-L3339)

```diff
-           FP(gx.timeStamp, xx === tg.Cb.TouchMove);
-           const Zx = (0, VZ.t)(NP(gx), gx.timeStamp);
-           xx !== tg.Cb.TouchStart && xx !== tg.Cb.TouchMove || ((xx, gx) => {
+           Gf(RP.timeStamp, PP === kR.qb.TouchMove);
+           const AP = (0, eA.q)(yf(RP), RP.timeStamp);
+           PP !== kR.qb.TouchStart && PP !== kR.qb.TouchMove || ((PP, RP) => {
```

#### 281. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3345` → after: `L3347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3347) · [Before (L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3345)

```diff
-                 xx || (Sx.delete(Px), px(tg.Cb.TouchCancel, Px, 0, 0, gx))
+                 PP || (QP.delete(fP), JP(kR.qb.TouchCancel, fP, 0, 0, RP))
```

#### 282. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3351-L3352` → after: `L3353-L3354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3353-L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3353-L3354) · [Before (L3351-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3351-L3352)

```diff
-             if (xx === tg.Cb.TouchStart && Mx(gx) && Vx.add(gx.identifier), Vx.has(gx.identifier)) {
-               xx !== tg.Cb.TouchEnd && xx !== tg.Cb.TouchCancel || Vx.delete(gx.identifier);
+             if (PP === kR.qb.TouchStart && KP(RP) && dP.add(RP.identifier), dP.has(RP.identifier)) {
+               PP !== kR.qb.TouchEnd && PP !== kR.qb.TouchCancel || dP.delete(RP.identifier);
```

#### 283. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3357` → after: `L3359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3359) · [Before (L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3357)

```diff
-             xx === tg.Cb.TouchStart ? Fx && Sx.add(Ux) : xx !== tg.Cb.TouchMove && Sx.delete(Ux)
+             PP === kR.qb.TouchStart ? GP && QP.add(sP) : PP !== kR.qb.TouchMove && QP.delete(sP)
```

#### 284. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3360` → after: `L3362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3362) · [Before (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3360)

```diff
-         ix = ux(tg.Cb.TouchStart);
+         MP = CP(kR.qb.TouchStart);
```

#### 285. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3362` → after: `L3364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3364) · [Before (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3362)

```diff
-         xx.preventDefault(), (0, EZ.b)() || (gx.touchStarting(), ix(xx))
+         PP.preventDefault(), (0, bA.e)() || (RP.touchStarting(), MP(PP))
```

#### 286. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3365` → after: `L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3367) · [Before (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3365)

```diff
-       }), Px(xx, "touchmove", ux(tg.Cb.TouchMove), Ux), Px(xx, "touchend", ux(tg.Cb.TouchEnd), Ux), Px(xx, "touchcancel", ux(tg.Cb.TouchCancel), Ux);
+       }), fP(PP, "touchmove", CP(kR.qb.TouchMove), sP), fP(PP, "touchend", CP(kR.qb.TouchEnd), sP), fP(PP, "touchcancel", CP(kR.qb.TouchCancel), sP);
```

#### 287. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3368` → after: `L3370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3370) · [Before (L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3368)

```diff
-           bx(xx, rx(px.pointerId), px.clientX - Ix, px.clientY - cx, (0, VZ.t)(NP(px), px.timeStamp))
+           SP(PP, UP(JP.pointerId), JP.clientX - pP, JP.clientY - xP, (0, eA.q)(yf(JP), JP.timeStamp))
```

#### 288. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3373` → after: `L3375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3375) · [Before (L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3373)

```diff
-         "pen" === xx.pointerType && 0 === xx.button && (0, kg.p)() && (0, SZ.w)() && (xx.preventDefault(), (0, EZ.b)() || (Ox.set(xx.pointerId, {
+         "pen" === PP.pointerType && 0 === PP.button && (0, wR.k)() && (0, BA.r)() && (PP.preventDefault(), (0, bA.e)() || (eP.set(PP.pointerId, {
```

#### 289. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3377` → after: `L3379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3379) · [Before (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3377)

```diff
-         }), gx.touchStarting(), mx(tg.Cb.TouchStart, xx)))
+         }), RP.touchStarting(), tP(kR.qb.TouchStart, PP)))
```

#### 290. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3381` → after: `L3383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3383) · [Before (L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3381)

```diff
-         qx = (xx => Yx && "touch" === xx.pointerType && 0 === xx.buttons)(xx) ? "mouse" : xx.pointerType, Ox.has(xx.pointerId) && mx(tg.Cb.TouchMove, xx), "mouse" !== qx && hx() && nx(xx, 0, 0)
+         nP = (PP => ZP && "touch" === PP.pointerType && 0 === PP.buttons)(PP) ? "mouse" : PP.pointerType, eP.has(PP.pointerId) && tP(kR.qb.TouchMove, PP), "mouse" !== nP && DP() && TP(PP, 0, 0)
```

#### 291. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3386` → after: `L3388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3388) · [Before (L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3386)

```diff
-       Px(window, "pointerup", Ex(tg.Cb.TouchEnd), Ux), Px(window, "pointercancel", Ex(tg.Cb.TouchCancel), Ux);
+       fP(window, "pointerup", bP(kR.qb.TouchEnd), sP), fP(window, "pointercancel", bP(kR.qb.TouchCancel), sP);
```

#### 292. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3395` → after: `L3397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3397) · [Before (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3395)

```diff
-           null !== xx && (Rx = !0, px(tg.Cb.Resize, 0, xx.cssWidth, xx.cssHeight, (0, VZ.m)(xx.renderScale))), vx(), gx.resized(), 0 === jx && (jx = requestAnimationFrame(Ax))
+           null !== PP && (EP = !0, JP(kR.qb.Resize, 0, PP.cssWidth, PP.cssHeight, (0, eA.j)(PP.renderScale))), LP(), RP.resized(), 0 === VP && (VP = requestAnimationFrame(uP))
```

#### 293. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3400` → after: `L3402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3402) · [Before (L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3400)

```diff
-         xx.isTrusted && (px(tg.Cb.Focus, 0, 0, 0, 0), gx.viewShown() && (0, kg.P)())
+         PP.isTrusted && (JP(kR.qb.Focus, 0, 0, 0, 0), RP.viewShown() && (0, wR.P)())
```

#### 294. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3405` → after: `L3407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3407) · [Before (L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3405)

```diff
-           (0, kg.C)(!1), Cx = 0
+           (0, wR.E)(!1), iP = 0
```

#### 295. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3413` → after: `L3415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3415) · [Before (L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3413)

```diff
-         pp(), (0, kg.l)();
+         JJ(), (0, wR.i)();
```

#### 296. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3419` → after: `L3421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3421) · [Before (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3419)

```diff
-           for (const [gx, Zx] of Ox) px(tg.Cb.TouchCancel, rx(gx), Zx.x, Zx.y, (0, VZ.t)(0, xx));
+           for (const [RP, AP] of eP) JP(kR.qb.TouchCancel, UP(RP), AP.x, AP.y, (0, eA.q)(0, PP));
```

#### 297. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3421` → after: `L3423-L3427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3423-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3423-L3427) · [Before (L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3421)

```diff
-         })(Zx.timeStamp), px(tg.Cb.Blur, tg.r.KeepTouches, 0, 0, 0)), fx && Zx.isTrusted && (clearTimeout(Pp), Pp = window.setTimeout((() => {
+         })(AP.timeStamp), JP(kR.qb.Blur, kR.k.KeepTouches, 0, 0, 0)), lP && AP.isTrusted && ((0, UA.f)((() => (0, BA.r)() && RP.viewShown()), (() => {
+           PP.focus({
+             preventScroll: !0
+           })
+         })), clearTimeout(fJ), fJ = window.setTimeout((() => {
```

#### 298. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3426-L3427` → after: `L3432-L3433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3432-L3433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3432-L3433) · [Before (L3426-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3426-L3427)

```diff
-         }), 0)), clearTimeout(Zp), Zp = window.setTimeout((() => {
-           document.activeElement instanceof HTMLIFrameElement && (0, SZ.w)() && gx.viewShown() && xx.focus({
+         }), UA.b)), clearTimeout(AJ), AJ = window.setTimeout((() => {
+           document.activeElement instanceof HTMLIFrameElement && (0, BA.r)() && RP.viewShown() && PP.focus({
```

#### 299. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3434` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3440) · [Before (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3434)

```diff
-         clearTimeout(Zp), clearTimeout(Pp)
+         clearTimeout(AJ), clearTimeout(fJ), (0, UA.e)()
```

#### 300. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3436` → after: `L3442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3442) · [Before (L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3436)

```diff
-         fx && px.isTrusted && !document.hasFocus() && (0, SZ.w)() && gx.viewShown() && (window.focus(), xx.focus({
+         lP && JP.isTrusted && !document.hasFocus() && (0, BA.r)() && RP.viewShown() && (window.focus(), PP.focus({
```

#### 301. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3440` → after: `L3446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3446) · [Before (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3440)

```diff
-         document.hidden ? (px(tg.Cb.Blur, 0, 0, 0, 0), gp()) : document.hasFocus() && px(tg.Cb.Focus, 0, 0, 0, 0)
+         document.hidden ? (JP(kR.qb.Blur, 0, 0, 0, 0), RJ()) : document.hasFocus() && JP(kR.qb.Focus, 0, 0, 0, 0)
```

#### 302. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3443-L3444` → after: `L3449-L3450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3449-L3450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3449-L3450) · [Before (L3443-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3443-L3444)

```diff
-       }), Zx.push((0, EZ.g)((() => {
-         pp(), px(tg.Cb.Blur, tg.r.Release, 0, 0, 0), gx.keysReleased(), Nx(), Hx = 0, gp(), px(tg.Cb.Joystick, 0, 0, 0, 0), document.hasFocus() && px(tg.Cb.Focus, 0, 0, 0, 0)
+       }), AP.push((0, bA.i)((() => {
+         JJ(), JP(kR.qb.Blur, kR.k.Release, 0, 0, 0), RP.keysReleased(), yP(), WP = 0, RJ(), JP(kR.qb.Joystick, 0, 0, 0, 0), document.hasFocus() && JP(kR.qb.Focus, 0, 0, 0, 0)
```

#### 303. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3446` → after: `L3452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3452) · [Before (L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3446)

```diff
-       const Up = () => dx && !(0, kg.p)() ? tg.zc.Lockless : tg.zc.Released,
+       const sJ = () => HP && !(0, wR.k)() ? kR.kc.Lockless : kR.kc.Released,
```

#### 304. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3448` → after: `L3454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3454) · [Before (L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3448)

```diff
-           Fx() && (Jx = !1, Qx = !1), px(tg.Cb.PointerLock, Fx() ? tg.zc.Locked : Up(), 0, 0, 0), (0, kg.J)(Fx())
+           GP() && (NP = !1, cP = !1), JP(kR.qb.PointerLock, GP() ? kR.kc.Locked : sJ(), 0, 0, 0), (0, wR.H)(GP())
```

#### 305. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3453` → after: `L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3459) · [Before (L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3453)

```diff
-         Jx ||= Qx, Qx = !1, (0, kg.u)()
+         NP ||= cP, cP = !1, (0, wR.q)()
```

#### 306. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3456-L3458` → after: `L3462-L3464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3462-L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3462-L3464) · [Before (L3456-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3456-L3458)

```diff
-       }), dx && Zx.push((0, kg.v)((() => {
-         px(tg.Cb.PointerLock, Up(), 0, 0, 0)
-       }))), xp(), px(document.hasFocus() ? tg.Cb.Focus : tg.Cb.Blur, 0, 0, 0, 0), bp(), () => {
+       }), HP && AP.push((0, wR.s)((() => {
+         JP(kR.qb.PointerLock, sJ(), 0, 0, 0)
+       }))), PJ(), JP(document.hasFocus() ? kR.qb.Focus : kR.qb.Blur, 0, 0, 0, 0), SJ(), () => {
```

#### 307. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3462-L3466` → after: `L3468-L3472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3468-L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3468-L3472) · [Before (L3462-L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3462-L3466)

```diff
-     var oP = gx(5174),
-       LP = gx(36855),
-       TP = gx(36846),
-       CP = gx(2383);
-     const HP = new Map(jZ.d.map(((xx, px) => [xx, px]))),
+     var hf = RP(5295),
+       af = RP(37023),
+       Yf = RP(37009),
+       Wf = RP(2380);
+     const mf = new Map(VA.b.map(((PP, JP) => [PP, JP]))),
```

#### 308. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3471` → after: `L3477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3477) · [Before (L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3471)

```diff
-       return `${CP.b}${xx}`
+       return `${Wf.d}${PP}`
```

#### 309. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3473` → after: `L3479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3479) · [Before (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3473)

```diff
-     const yP = ["forward", "backward", "left", "right", "sprint", "jump"];
+     const of = ["forward", "backward", "left", "right", "sprint", "jump"];
```

#### 310. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3478` → after: `L3484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3484) · [Before (L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3478)

```diff
-         const xx = "string" === typeof gx ? jZ.k[gx] : void 0;
+         const PP = "string" === typeof RP ? VA.i[RP] : void 0;
```

#### 311. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3486` → after: `L3492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3492) · [Before (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3486)

```diff
-         for (const [xx, px] of Object.entries(jZ.h)) this.keys.set(xx, px);
+         for (const [PP, JP] of Object.entries(VA.c)) this.keys.set(PP, JP);
```

#### 312. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3501` → after: `L3507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3507) · [Before (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3501)

```diff
-             Ux = Array.isArray(Px) ? DP(Px) : jZ.h[gx];
+             sP = Array.isArray(fP) ? Nf(fP) : VA.c[RP];
```

#### 313. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3508-L3509` → after: `L3514-L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3514-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3514-L3515) · [Before (L3508-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3508-L3509)

```diff
-           gx(tg.Cb.Binding, 0, 0, 0, Zx | tg.n.Clear << 8);
-           for (const Ux of [...px, ...null !== (Px = jZ.j[xx]) && void 0 !== Px ? Px : []]) {
+           RP(kR.qb.Binding, 0, 0, 0, AP | kR.j.Clear << 8);
+           for (const sP of [...JP, ...null !== (fP = VA.e[PP]) && void 0 !== fP ? fP : []]) {
```

#### 314. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3511` → after: `L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3517) · [Before (L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3511)

```diff
-             gx(tg.Cb.Binding, Ux, 0, 0, Zx | tg.n.Add << 8)
+             RP(kR.qb.Binding, sP, 0, 0, AP | kR.j.Add << 8)
```

#### 315. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3518-L3519` → after: `L3524-L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3524-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3524-L3525) · [Before (L3518-L3519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3518-L3519)

```diff
-         for (const Zx of jZ.n)
-           for (const px of null !== (xx = this.keys.get(jZ.d[Zx])) && void 0 !== xx ? xx : []) {
+         for (const AP of VA.j)
+           for (const JP of null !== (PP = this.keys.get(VA.b[AP])) && void 0 !== PP ? PP : []) {
```

#### 316. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3524-L3525` → after: `L3530-L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3530-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3530-L3531) · [Before (L3524-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3524-L3525)

```diff
-         for (const Zx of yP)
-           for (const xx of null !== (px = this.keys.get(Zx)) && void 0 !== px ? px : []) {
+         for (const AP of of)
+           for (const PP of null !== (JP = this.keys.get(AP)) && void 0 !== JP ? JP : []) {
```

#### 317. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3535` → after: `L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3541) · [Before (L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3535)

```diff
-             for (const px of null !== (gx = this.keys.get(xx)) && void 0 !== gx ? gx : []) {
+             for (const JP of null !== (RP = this.keys.get(PP)) && void 0 !== RP ? RP : []) {
```

#### 318. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3542-L3543` → after: `L3548-L3549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3548-L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3548-L3549) · [Before (L3542-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3542-L3543)

```diff
-     var QP = gx(6832),
-       KP = gx(40174);
+     var kf = RP(6859),
+       qf = RP(40458);
```

#### 319. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3547` → after: `L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3553) · [Before (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3547)

```diff
-       return "inGame" === ap.e.get("gameState") && !(0, MZ.u)()
+       return "inGame" === jJ.e.get("gameState") && !(0, dA.p)()
```

#### 320. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3555` → after: `L3561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3561) · [Before (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3555)

```diff
-         return gx ? `${xx} ${gx}` : String(xx)
+         return RP ? `${PP} ${RP}` : String(PP)
```

#### 321. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3561` → after: `L3567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3567) · [Before (L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3561)

```diff
-       xx === tg.ab.InputAction && Zx === tg.xb && MP.push(px.getUint32(gx, !0))
+       PP === kR.Q.InputAction && AP === kR.lb && Qf.push(JP.getUint32(RP, !0))
```

#### 322. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3563-L3564` → after: `L3569-L3570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3569-L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3569-L3570) · [Before (L3563-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3563-L3564)

```diff
-     var SP = gx(44862),
-       uP = gx(39497);
+     var Mf = RP(45288),
+       Uf = RP(39721);
```

#### 323. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3567-L3570` → after: `L3573-L3576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3573-L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3573-L3576) · [Before (L3567-L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3567-L3570)

```diff
-     var mP = gx(5718);
-     var EP = gx(39588),
-       jP = gx(44865),
-       RP = gx(12);
+     var Vf = RP(5787);
+     var Ef = RP(39811),
+       uf = RP(45294),
+       Ps = RP(5);
```

#### 324. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3573` → after: `L3579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3579) · [Before (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3573)

```diff
-       const gx = RP.fb.encode(px);
+       const RP = Ps.lb.encode(JP);
```

#### 325. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3575` → after: `L3581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3581) · [Before (L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3575)

```diff
-         let gx = px >= 0 ? 2 * px : 2 * -px - 1;
+         let RP = JP >= 0 ? 2 * JP : 2 * -JP - 1;
```

#### 326. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3583` → after: `L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3589) · [Before (L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3583)

```diff
-       const xx = [!1, 0, "t", "e", "length", 1, !0, 2, 51, 3, "a", "resolv", "then", void 0, "postCo", "okies", 5, 6, 4, 168, 200, "c", 7, 197, 72];
+       const PP = [0, null, "length", 1, 2, !1, "v", "c", "e", 7, 139, 17, 206, 10, 111, 130, "resolv", "then", "a", "postCo", "okies", 3, 5, "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", !0, void 0, 138, 106, 197, 8, "f", 146, "i", 70, " … [truncated]
```

#### 327. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3586-L3600` → after: `L3592-L3613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3592-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3592-L3613) · [Before (L3586-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3586-L3600)

```diff
-       "nN5FCS" in px && (module.exports = async (px = () => {
-         throw new Error("No redacted path provided")
-       }) => {
-         const gx = new Set(process.argv.slice(xx[7]));
-         if (!gx.has("--version")) {
-           if (gx.size !== xx[5]) return xx[0];
-           if (!gx.has("-v")) return xx[0]
-         }
-         return await (async () => void 0 === await px() ? " (local)" : "")(), xx[6]
-       });
-       const Zx = (0, RP[xx[2]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
-         Px = (0, RP[xx[2]])("QkFCWUxPTg=="),
-         Ux = (0, RP[xx[2]])("QW5kZXNpdGU="),
-         bx = (0, RP[xx[2]])("U21vb3RoIEdyYW5pdGU="),
-         Fx = (0, RP[xx[2]])("RGlvcml0ZQ=="),
+       "cWQlOtn" in JP && function() {
+         var JP = function(...JP) {
+           IP(JP[PP[2]] = PP[3], this.capacity = JP[PP[0]], this.length = PP[0], this.map = {}, this.head = PP[1], this.tail = PP[1])
+         };
+         IP(JP.prototype.get = function(...JP) {
+           var RP;
+           return IP(JP[PP[2]] = PP[3], RP = this.map[JP[PP[0]]]), RP ? (this.remove(RP), this.insert(RP.key, RP.val), RP.val) : -PP[3]
+         }, JP.prototype.put = function(...JP) {
+           IP(JP[PP[2]] = PP[4], this.map[JP[PP[0]]] ? (this.remove(this.map[JP[PP[0]]]), this.insert(JP[PP[0]], JP[PP[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(JP[PP[0]], JP[PP[3]])) : (this.insert(JP[PP[0]], JP[PP[3]]), this.length++))
+         }, JP.prototype.remove = function(PP) {
+           var JP, RP = PP.prev;
+           (JP = PP.next) && (JP.prev = RP), RP && (RP.next = JP), this.head === PP && (this.head = JP), this.tail === PP && (this.tail = RP), delete this.map[PP.key]
+         }, JP.prototype.insert = function(PP, JP) {
+           var RP = new List(PP, JP);
+           IP(this.tail ? (this.tail.next = RP, RP.prev = this.tail, this.tail = RP) : (this.tail = RP, this.head = RP), this.map[PP] = RP)
+         }, console.log(JP))
+ ... (6 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3607-L3657` → after: `L3627-L3629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3627-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3627-L3629) · [Before (L3607-L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3607-L3657)

```diff
-           }] = await Promise.all([Promise[xx[11] + xx[3]]()[xx[12]]((() => ("qF0DZo" + xx[3] in px && function(...px) {
-             px[xx[4]] = xx[1];
-             const gx = require("big-integer");
-             kx(px[xx[10]] = class {
-               static randomPrime(...px) {
-                 px[xx[4]] = xx[5];
-                 const Zx = gx.one.shiftLeft(px[xx[1]] - xx[5]),
-                   Px = gx.one.shiftLeft(px[xx[1]]).prev();
-                 for (; xx[6];) {
-                   let xx = gx.randBetween(Zx, Px);
-                   if (xx.isProbablePrime(256)) return xx
-                 }
-               }
-               static generate(...px) {
-                 px[xx[4]] = xx[5];
-                 const Zx = gx(65537);
- ... (35 more removed lines; see GitHub link above)
+           }] = await Promise.all([Promise[PP[16] + PP[8]]()[PP[17]](((...JP) => (JP[PP[2]] = PP[0], RP(1453)))), Promise[PP[16] + PP[8]]()[PP[17]](((...AP) => (AP[PP[2]] = PP[0], "zDiOVoH" in JP && function(...JP) {
+             IP(JP[PP[2]] = PP[0], JP[PP[18]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", JP[PP[3]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", JP[PP[7]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)] … [truncated]
+           }(), RP(1364))))]), gP = GP.getHttpUrlFromWebSocketUrl(AP.endpoint), jP = AP[PP[19] + PP[20]] === PP[1] ? PP[32] : await AP[PP[19] + PP[20]]();
```

#### 329. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3670-L3671` → after: `L3649-L3659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3649-L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3649-L3659) · [Before (L3670-L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3670-L3671)

```diff
-           await fx(gx, "/persisted/keep-alive", {
-             type: "xs",
+           "C3puwc" in JP && (module.exports = async (JP = () => {
+             throw new Error(PP[23])
+           }) => {
+             const RP = new Set(process.argv.slice(PP[4]));
+             if (!RP.has(PP[24])) {
+               if (RP.size !== PP[3]) return PP[5];
+               if (!RP.has(PP[25])) return PP[5]
+             }
+             return await (async () => void 0 === await JP() ? PP[29] + PP[30] : "")(), PP[31]
+           }), await lP(RP, "/persisted/keep-alive", {
+             type: "Ig",
```

#### 330. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3673` → after: `L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3661) · [Before (L3673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3673)

```diff
-           }, xx[9])
+           }, PP[21])
```

#### 331. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3676-L3680` → after: `L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3664) · [Before (L3676-L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3676-L3680)

```diff
-             kx(px[xx[4]] = xx[1], px[-xx[20]] = function(...gx) {
-               return kx(gx[xx[4]] = xx[9], gx[xx[9]] = {}), gx[xx[7]].length !== gx[xx[1]].length + gx[xx[5]].length ? xx[0] : px[xx[5]](gx[xx[1]], gx[xx[5]], gx[xx[7]], xx[1], xx[1], xx[1], gx[xx[9]])
-             }, px[xx[5]] = function(...gx) {
-               return kx(gx[xx[4]] = xx[22], gx[-xx[19]] = xx[0]), gx[xx[16]] >= gx[xx[7]].length ? xx[6] : gx[xx[17]]["" + gx[xx[9]] + gx[xx[18]] + gx[xx[16]]] !== xx[13] ? gx[xx[17]]["" + gx[xx[9]] + gx[xx[18]] + gx[xx[16]]] : (gx[xx[7]][gx[xx[16]]] === gx[xx[1]][gx[xx[9]]] && g … [truncated]
-             }, console.log(px[-xx[20]]))
+             JP[PP[2]] = PP[0]
```

#### 332. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3682` → after: `L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3666) · [Before (L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3682)

```diff
-           "e8yerT" in px && Fx(), console.warn(Px)
+           "oAGOlhP" in JP && GP(), console.warn(SP)
```

#### 333. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3685` → after: `L3669-L3677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3669-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3669-L3677) · [Before (L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3685)

```diff
-       const zx = (xx, px) => Object.getOwnPropertyDescriptor(xx, px);
+       const wP = (...RP) => (RP[PP[2]] = PP[4], "gAm2EiB" in JP && function(...JP) {
+         IP(JP[PP[2]] = PP[0], JP[-PP[40]] = function(...JP) {
+           if (IP(JP[PP[2]] = PP[3], JP[-PP[33]] = JP[PP[0]].length), JP[-PP[33]] < PP[4]) return PP[0];
+           if (IP(JP[-PP[34]] = Math.max(...JP[PP[0]]), JP[PP[35]] = Math.min(...JP[PP[0]])), JP[-PP[34]] === JP[PP[35]]) return PP[0];
+           for (IP(JP[PP[38]] = Array(JP[-PP[33]] - PP[3]).fill(Number.MAX_SAFE_INTEGER), JP[PP[8]] = Array(JP[-PP[33]] - PP[3]).fill(Number.MIN_SAFE_INTEGER), JP[PP[37]] = Math.ceil((JP[-PP[34]] - JP[PP[35]]) / (JP[-PP[33]] - PP[3])), JP[PP[9]] = PP[0]), JP[PP[36]] = PP[0]; JP[PP … [truncated]
+           for (IP(JP[PP[39]] = Number.MIN_SAFE_INTEGER, JP[PP[13]] = JP[PP[35]]), JP[-PP[35]] = PP[0]; JP[-PP[35]] < JP[-PP[33]] - PP[3]; JP[-PP[35]]++) JP[PP[38]][JP[-PP[35]]] === Number.MAX_SAFE_INTEGER && JP[PP[8]][JP[-PP[35]]] === Number.MIN_SAFE_INTEGER || IP(JP[PP[39]] = Ma … [truncated]
+           return JP[PP[39]] = Math.max(JP[PP[39]], JP[-PP[34]] - JP[PP[13]]), JP[PP[39]]
+         }, console.log(JP[-PP[40]]))
+       }(), Object.getOwnPropertyDescriptor(RP[PP[0]], RP[PP[3]]));
```

#### 334. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3690-L3696` → after: `L3682-L3717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3682-L3717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3682-L3717) · [Before (L3690-L3696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3690-L3696)

```diff
-       pU = () => ((0, RP.H)(), zx(navigator, Zx) !== xx[13] ? Ux : zx(window, Px) === xx[13] ? bx : Fx), gU = async Zx => {
-         "PIvARo" in px && function(...px) {
-           kx(px[xx[4]] = xx[1], px[xx[24]] = function(...gx) {
-             return kx(gx[xx[4]] = xx[9], gx[xx[9]] = {}), gx[xx[7]].length !== gx[xx[1]].length + gx[xx[5]].length ? xx[0] : px[xx[21]](gx[xx[1]], gx[xx[5]], gx[xx[7]], xx[1], xx[1], xx[1], gx[xx[9]])
-           }, px[xx[21]] = function(...gx) {
-             return kx(gx[xx[4]] = xx[22], gx[-xx[23]] = xx[0]), gx[xx[16]] >= gx[xx[7]].length ? xx[6] : gx[xx[17]]["" + gx[xx[9]] + gx[xx[18]] + gx[xx[16]]] !== xx[13] ? gx[xx[17]]["" + gx[xx[9]] + gx[xx[18]] + gx[xx[16]]] : (gx[xx[7]][gx[xx[16]]] === gx[xx[1]][gx[xx[9]]] && gx[ … [truncated]
-           }, console.log(px[xx[24]]))
+       fs = () => {
+         if ((PP[0], Ps.N)(), wP(navigator, AP) !== PP[32]) {
+           function RP(...JP) {
+             IP(JP[PP[2]] = PP[0], JP[-PP[45]] = function(RP, AP) {
+               return JP[PP[41]]({}, RP, AP)
+             }, JP[PP[41]] = function(...RP) {
+               if (IP(RP[PP[2]] = PP[21], RP[PP[21]] = {}), RP[PP[0]][RP[PP[3]] + RP[PP[4]]] !== PP[32]) return RP[PP[0]][RP[PP[3]] + RP[PP[4]]];
+               if (RP[PP[3]] === RP[PP[4]]) return PP[31];
+               for (RP[PP[42]] = PP[0]; RP[PP[42]] < RP[PP[3]].length; RP[PP[42]]++) RP[PP[21]][RP[PP[3]][RP[PP[42]]]] === PP[32] && (RP[PP[21]][RP[PP[3]][RP[PP[42]]]] = PP[0]), RP[PP[21]][RP[PP[4]][RP[PP[42]]]] === PP[32] && (RP[PP[21]][RP[PP[4]][RP[PP[42]]]] = PP[0]), IP(RP[PP[2 … [truncated]
+               for (RP[PP[43]] in RP[PP[21]])
+                 if (RP[PP[21]][RP[PP[43]]] !== PP[0]) return RP[PP[0]][RP[PP[3]] + RP[PP[4]]] = PP[5], PP[5];
+               for (RP[-PP[44]] = PP[3]; RP[-PP[44]] < RP[PP[3]].length; RP[-PP[44]]++)
+                 if (JP[PP[41]](RP[PP[0]], RP[PP[3]].substr(PP[0], RP[-PP[44]]), RP[PP[4]].substr(PP[0], RP[-PP[44]])) && JP[PP[41]](RP[PP[0]], RP[PP[3]].substr(RP[-PP[44]]), RP[PP[4]].substr(RP[-PP[44]])) || JP[PP[41]](RP[PP[0]], RP[PP[3]].substr(PP[0], RP[-PP[44]]), RP[PP[4]].su … [truncated]
+               return RP[PP[0]][RP[PP[3]] + RP[PP[4]]] = PP[5], PP[5]
+             }, console.log(JP[-PP[45]]))
+           }
+ ... (20 more added lines; see GitHub link above)
```

#### 335. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3702-L3703` → after: `L3723-L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3723-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3723-L3783) · [Before (L3702-L3703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3702-L3703)

```diff
-             } = await Promise[xx[11] + xx[3]]()[xx[12]]((() => gx(2208)));
-           await Px("Block image post", (() => fx(Zx, "/images/" + px + ".png", {
+             } = await Promise[PP[16] + PP[8]]()[PP[17]](((...AP) => (AP[PP[2]] = PP[0], "qz_cFV" in JP && function() {
+               ! function(...JP) {
+                 function RP(JP) {
+                   var RP, AP, fP, sP, SP = [];
+                   for (IP(RP = PP[0], AP = JP.length, fP = void 0, sP = void 0); RP < AP;) IP(fP = JP.charCodeAt(RP++), fP >= PP[56] && fP <= 56319 && RP < AP ? (64512 & (sP = JP.charCodeAt(RP++))) == PP[57] ? SP.push(((fP & PP[52]) << PP[13]) + (sP & PP[52]) + PP[54]) : (SP.push … [truncated]
+                   return SP
+                 }
+ 
+                 function AP(...RP) {
+                   for (IP(RP[PP[2]] = PP[3], RP[-PP[53]] = RP[PP[0]].length, RP[PP[4]] = -PP[3], RP[PP[7]] = PP[32], RP[PP[42]] = ""); ++RP[PP[4]] < RP[-PP[53]];) RP[PP[7]] = RP[PP[0]][RP[PP[4]]], RP[PP[7]] > 65535 && IP(RP[PP[7]] -= PP[54], RP[PP[42]] += JP[-PP[55]](RP[PP[7]] >> … [truncated]
+                   return RP[PP[42]]
+                 }
+ 
+                 function fP(...JP) {
+                   if (JP[PP[2]] = PP[3], JP[PP[0]] >= PP[56] && JP[PP[0]] <= 57343) throw Error("Lone surrogate U+" + JP[PP[0]].toString(16).toUpperCase() + " is not a scalar value")
+                 }
+ ... (45 more added lines; see GitHub link above)
```

#### 336. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3705` → after: `L3785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3785) · [Before (L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3705)

```diff
-           }, xx[1])), 8e3)
+           }, PP[0])), 8e3)
```

#### 337. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3707` → after: `L3787-L3801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3787-L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3787-L3801) · [Before (L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3707)

```diff
-           console.error("Block image post failed:", Ux)
+           function wP(...JP) {
+             IP(JP[PP[2]] = PP[0], JP[-PP[77]] = function(...RP) {
+               return RP[PP[2]] = PP[4], JP[-PP[73]]({}, RP[PP[0]], RP[PP[3]])
+             }, JP[-PP[73]] = function(...RP) {
+               if (IP(RP[PP[2]] = PP[21], RP[PP[75]] = {}), RP[PP[0]][RP[PP[3]] + RP[PP[4]]] !== PP[32]) return RP[PP[0]][RP[PP[3]] + RP[PP[4]]];
+               if (RP[PP[3]] === RP[PP[4]]) return PP[31];
+               for (RP[-PP[74]] = PP[0]; RP[-PP[74]] < RP[PP[3]].length; RP[-PP[74]]++) RP[PP[75]][RP[PP[3]][RP[-PP[74]]]] === PP[32] && (RP[PP[75]][RP[PP[3]][RP[-PP[74]]]] = PP[0]), RP[PP[75]][RP[PP[4]][RP[-PP[74]]]] === PP[32] && (RP[PP[75]][RP[PP[4]][RP[-PP[74]]]] = PP[0]), IP( … [truncated]
+               for (RP[PP[76]] in RP[PP[75]])
+                 if (RP[PP[75]][RP[PP[76]]] !== PP[0]) return RP[PP[0]][RP[PP[3]] + RP[PP[4]]] = PP[5], PP[5];
+               for (RP[-PP[71]] = PP[3]; RP[-PP[71]] < RP[PP[3]].length; RP[-PP[71]]++)
+                 if (JP[-PP[73]](RP[PP[0]], RP[PP[3]].substr(PP[0], RP[-PP[71]]), RP[PP[4]].substr(PP[0], RP[-PP[71]])) && JP[-PP[73]](RP[PP[0]], RP[PP[3]].substr(RP[-PP[71]]), RP[PP[4]].substr(RP[-PP[71]])) || JP[-PP[73]](RP[PP[0]], RP[PP[3]].substr(PP[0], RP[-PP[71]]), RP[PP[4]] … [truncated]
+               return RP[PP[0]][RP[PP[3]] + RP[PP[4]]] = PP[5], PP[5]
+             }, console.log(JP[-PP[77]]))
+           }
+           "ZHlKKaU" in JP && wP(), console.error(PP[78] + PP[79] + "post failed:", sP)
```

#### 338. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3711-L3712` → after: `L3805-L3806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3805-L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3805-L3806) · [Before (L3711-L3712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3711-L3712)

```diff
-     var ZU = gx(44788);
-     const PU = 1e3 * ZU.b.seatReservationSeconds - 3e3;
+     var Ss = RP(45240);
+     const Gs = 1e3 * Ss.c.seatReservationSeconds - 3e3;
```

#### 339. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3717-L3719` → after: `L3811-L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3811-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3811-L3813) · [Before (L3717-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3717-L3719)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
-         const bx = null !== (Px = Ux.fetch) && void 0 !== Px ? Px : fetch;
-         this.seat = (0, lZ.g)(xx.endpoint, xx.roomName, xx.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
+         const SP = null !== (fP = sP.fetch) && void 0 !== fP ? fP : fetch;
+         this.seat = (0, yA.e)(PP.endpoint, PP.roomName, PP.joinOptions, {
```

#### 340. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3740` → after: `L3834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3834) · [Before (L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3740)

```diff
-         (0, Ap.o)(xx);
+         (0, EJ.u)(PP);
```

#### 341. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3743` → after: `L3837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3837) · [Before (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3743)

```diff
-             this.abort((0, Ap.d)(xx))
+             this.abort((0, EJ.f)(PP))
```

#### 342. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3752` → after: `L3846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3846) · [Before (L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3752)

```diff
-           if ((0, Ap.o)(xx), !px) throw Px;
+           if ((0, EJ.u)(PP), !JP) throw fP;
```

#### 343. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3757` → after: `L3851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3851) · [Before (L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3757)

```diff
-         if ((0, Ap.o)(xx), !(this.ageMs() > PU)) return this.use = "taken", Zx;
+         if ((0, EJ.u)(PP), !(this.ageMs() > Gs)) return this.use = "taken", AP;
```

#### 344. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3765` → after: `L3859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3859) · [Before (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3765)

```diff
-           if (!(gx instanceof pp.q) || gx.code !== Zx.d.duplicateLobbyNameError.code || 0 === Px) throw gx;
+           if (!(RP instanceof JJ.m) || RP.code !== AP.b.duplicateLobbyNameError.code || 0 === fP) throw RP;
```

#### 345. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3777` → after: `L3871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3871) · [Before (L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3777)

```diff
-           iW: Math.round(this.ageMs())
+           jB: Math.round(this.ageMs())
```

#### 346. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3786` → after: `L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3880) · [Before (L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3786)

```diff
-         const px = null !== (xx = this.answeredAt) && void 0 !== xx ? xx : {
+         const JP = null !== (PP = this.answeredAt) && void 0 !== PP ? PP : {
```

#### 347. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3791` → after: `L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3885) · [Before (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3791)

```diff
-         return Math.max(0, 1e3 * ZU.b.seatReservationSeconds - gx)
+         return Math.max(0, 1e3 * Ss.c.seatReservationSeconds - RP)
```

#### 348. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3797` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3891) · [Before (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3797)

```diff
-         (0, Ap.g)(this.follow.controller, xx)
+         (0, EJ.l)(this.follow.controller, PP)
```

#### 349. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3800-L3801` → after: `L3894-L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3894-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3894-L3895) · [Before (L3800-L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3800-L3801)

```diff
-     var bU = gx(39188),
-       FU = gx(44870);
+     var ws = RP(39415),
+       Is = RP(45303);
```

#### 350. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3833` → after: `L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3927) · [Before (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3833)

```diff
-         if (xx === tg.ee.Retire) return void(Zx && !Zx.gone && (this.endWorker(px), Zx.started = !1, this.giveUp(px, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (PP === kR.Ud.Retire) return void(AP && !AP.gone && (this.endWorker(JP), AP.started = !1, this.giveUp(JP, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 351. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3838` → after: `L3932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3932) · [Before (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3838)

```diff
-         xx === tg.ee.Mesh && Zx.heapRetries > 0 && (Zx.heapRetries--, bx = this.pooled(Ux, !0)), bx ??= this.buffer(Ux), new Uint8Array(bx, 0, Ux).set(gx), Px.postMessage({
+         PP === kR.Ud.Mesh && AP.heapRetries > 0 && (AP.heapRetries--, SP = this.pooled(sP, !0)), SP ??= this.buffer(sP), new Uint8Array(SP, 0, sP).set(RP), fP.postMessage({
```

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3882` → after: `L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3976) · [Before (L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3882)

```diff
-         if (px.startsWithoutResult >= zU) return void this.giveUp(xx, `failed to start ${zU} times in a row`, "no meshing worker would start");
+         if (JP.startsWithoutResult >= vs) return void this.giveUp(PP, `failed to start ${vs} times in a row`, "no meshing worker would start");
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3888` → after: `L3982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L3982) · [Before (L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3888)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${xx} did not start`, Ux), void this.failStart(xx, `it did not start: ${(0,bU.m)(Ux)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${PP} did not start`, sP), void this.failStart(PP, `it did not start: ${(0,ws.j)(sP)}`)
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3907` → after: `L4001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4001) · [Before (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3907)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${xx} could not be sent the module`, Ux), Px.terminate(), px.worker = null, void this.failStart(xx, `it could not be sent the module: ${(0,bU.m)(Ux)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${PP} could not be sent the module`, sP), fP.terminate(), JP.worker = null, void this.failStart(PP, `it could not be sent the module: ${(0,ws.j)(sP)}`)
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3909-L3910` → after: `L4003-L4004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4003-L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4003-L4004) · [Before (L3909-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3909-L3910)

```diff
-         px.watch = new FU.j(FU.d, (px => {
-           this.lose(xx, (0, FU.l)(px), (() => {
+         JP.watch = new Is.h(Is.d, (JP => {
+           this.lose(PP, (0, Is.j)(JP), (() => {
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3919` → after: `L4013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4013) · [Before (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3919)

```diff
-             aU(gx), gx.started = !0, this.options.write(0, tg.be.WorkerStarted, 0, xx, 0, kU);
+             ps(RP), RP.started = !0, this.options.write(0, kR.Rd.WorkerStarted, 0, PP, 0, ys);
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3929` → after: `L4023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4023) · [Before (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3929)

```diff
-             const Zx = px.status === tg.Gb.Trapped;
+             const AP = JP.status === kR.sb.Trapped;
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3932` → after: `L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4026) · [Before (L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3932)

```diff
-               else if (gx.startsWithoutResult = 0, gx.trapsWithoutResult = 0, px.status === tg.Gb.Refused) {
+               else if (RP.startsWithoutResult = 0, RP.trapsWithoutResult = 0, JP.status === kR.sb.Refused) {
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3939` → after: `L4033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4033) · [Before (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3939)

```diff
-                 this.countFailedJob(Gg.b.test(gx), "light_refused_input", gx), this.logRefusal(xx, gx)
+                 this.countFailedJob(KR.d.test(RP), "light_refused_input", RP), this.logRefusal(PP, RP)
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3941` → after: `L4035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4035) · [Before (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3941)

```diff
-               px.status === tg.Gb.HeapRefused && (gx.heapRetries = Math.min(gx.heapRetries + 1, 4), this.logHeapRefusal(xx))
+               JP.status === kR.sb.HeapRefused && (RP.heapRetries = Math.min(RP.heapRetries + 1, 4), this.logHeapRefusal(PP))
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3943` → after: `L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4037) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3943)

```diff
-             if (this.options.write(px.jobId, tg.be.JobResult, px.status, xx, px.workerUs, new Uint8Array(px.bytes, 0, px.len)), this.recycle(px.bytes), px.spare && this.recycle(px.spare), !Zx) break;
+             if (this.options.write(JP.jobId, kR.Rd.JobResult, JP.status, PP, JP.workerUs, new Uint8Array(JP.bytes, 0, JP.len)), this.recycle(JP.bytes), JP.spare && this.recycle(JP.spare), !AP) break;
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3945` → after: `L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4039) · [Before (L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3945)

```diff
-               this.lose(xx, `the tables trapped its wasm: ${px.trap}`);
+               this.lose(PP, `the tables trapped its wasm: ${JP.trap}`);
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3950` → after: `L4044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4044) · [Before (L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3950)

```diff
-             gx.gone ||= Px, this.lose(xx, `a job trapped its wasm: ${px.trap}`), Px && this.giveUp(xx, `trapped ${gx.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             RP.gone ||= fP, this.lose(PP, `a job trapped its wasm: ${JP.trap}`), fP && this.giveUp(PP, `trapped ${RP.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3965-L3966` → after: `L4059-L4060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4059-L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4059-L4060) · [Before (L3965-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3965-L3966)

```diff
-         const Zx = (null !== (gx = this.refusals.get(px)) && void 0 !== gx ? gx : 0) + 1;
-         this.refusals.set(px, Zx), (0, dZ.x)(Zx) && console.warn(`[bloxd-wasm-client] meshing worker ${xx} refused a chunk (${Zx} so far for this reason): ${px}`)
+         const AP = (null !== (RP = this.refusals.get(JP)) && void 0 !== RP ? RP : 0) + 1;
+         this.refusals.set(JP, AP), (0, LA.D)(AP) && console.warn(`[bloxd-wasm-client] meshing worker ${PP} refused a chunk (${AP} so far for this reason): ${JP}`)
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3969` → after: `L4063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4063) · [Before (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3969)

```diff
-         this.heapRefusals++, (0, dZ.x)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${xx} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, LA.D)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${PP} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3976` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4070) · [Before (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3976)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${xx} ${px}: giving up on it`), this.slots.every((xx => xx.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${PP} ${JP}: giving up on it`), this.slots.every((PP => PP.gone))) {
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3984` → after: `L4078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4078) · [Before (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3984)

```diff
-               return `worker ${px} ${null!==(gx=null===(Zx=xx.goneFor)||void 0===Zx?void 0:Zx.why)&&void 0!==gx?gx:"went"}`
+               return `worker ${JP} ${null!==(RP=null===(AP=PP.goneFor)||void 0===AP?void 0:AP.why)&&void 0!==RP?RP:"went"}`
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3986-L3987` → after: `L4080-L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4080-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4080-L4081) · [Before (L3986-L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3986-L3987)

```diff
-             Px = 1 === xx.size ? gx : `no meshing worker is left (${px.join(", ")})`;
-           this.options.fail(null === Zx.lastLoss ? Px : `${Px} (last loss: ${Zx.lastLoss})`)
+             fP = 1 === PP.size ? RP : `no meshing worker is left (${JP.join(", ")})`;
+           this.options.fail(null === AP.lastLoss ? fP : `${fP} (last loss: ${AP.lastLoss})`)
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3991` → after: `L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4085) · [Before (L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L3991)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${xx} was lost: ${px}`), this.endWorker(xx), this.slots[xx].lastLoss = px, this.stopped || (gx ? gx() : this.options.onWorkerLost(px), this.tellLost(xx), this.restart(xx))
+         console.warn(`[bloxd-wasm-client] meshing worker ${PP} was lost: ${JP}`), this.endWorker(PP), this.slots[PP].lastLoss = JP, this.stopped || (RP ? RP() : this.options.onWorkerLost(JP), this.tellLost(PP), this.restart(PP))
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4011` → after: `L4105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4105) · [Before (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4011)

```diff
-         px.started && (px.started = !1, this.options.write(0, tg.be.WorkerLost, 0, xx, 0, kU))
+         JP.started && (JP.started = !1, this.options.write(0, kR.Rd.WorkerLost, 0, PP, 0, ys))
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4015` → after: `L4109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4109) · [Before (L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4015)

```diff
-         return null !== (px = this.pooled(xx)) && void 0 !== px ? px : new ArrayBuffer(Math.max(16384, xx))
+         return null !== (JP = this.pooled(PP)) && void 0 !== JP ? JP : new ArrayBuffer(Math.max(16384, PP))
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4041-L4047` → after: `L4135-L4141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4135-L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4135-L4141) · [Before (L4041-L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4041-L4047)

```diff
-     var NU = gx(39492),
-       lU = gx(39507),
-       IU = gx(44875),
-       cU = gx(44884),
-       vU = (gx(39524), gx(39250)),
-       dU = gx(44886),
-       YU = gx(39619);
+     var Ls = RP(39714),
+       Hs = RP(39733),
+       Zs = RP(45309),
+       ns = RP(45314),
+       Ds = (RP(39753), RP(39476)),
+       Ts = RP(45323),
+       hs = RP(39828);
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4049` → after: `L4143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4143) · [Before (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4049)

```diff
-     function qU(xx) {
+     function as(PP) {
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4055` → after: `L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4149) · [Before (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4055)

```diff
-       const px = await (0, dU.m)(xx);
+       const JP = await (0, Ts.j)(PP);
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4061` → after: `L4155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4155) · [Before (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4061)

```diff
-         } = (0, YU.r)(px);
+         } = (0, hs.t)(JP);
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4065` → after: `L4159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4159) · [Before (L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4065)

```diff
-           alpha: qU(Zx)
+           alpha: as(AP)
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4074` → after: `L4168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4168) · [Before (L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4074)

```diff
-         this.session = xx, this.sources = px, this.warn = gx, this.load = Zx, this.nextPoll = 0, this.DN = !1, this.warned = new Set
+         this.session = PP, this.sources = JP, this.warn = RP, this.load = AP, this.nextPoll = 0, this.Yy = !1, this.warned = new Set
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4085` → after: `L4179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4179) · [Before (L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4085)

```diff
-         this.DN = !0
+         this.Yy = !0
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4091` → after: `L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4185) · [Before (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4091)

```diff
-           if (fx = await this.sources.blockImageUrl(xx), null === fx) throw new Error(`block image ${xx} has no URL`);
+           if (lP = await this.sources.blockImageUrl(PP), null === lP) throw new Error(`block image ${PP} has no URL`);
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4095-L4096` → after: `L4189-L4190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4189-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4189-L4190) · [Before (L4095-L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4095-L4096)

```diff
-           const px = null !== (zx = fx) && void 0 !== zx ? zx : `block image ${xx}`;
-           this.warned.has(px) || (this.warned.add(px), this.warn(`sun shadow plane texture ${px} didn't load: its blocks cast no shadow`, kx))
+           const JP = null !== (wP = lP) && void 0 !== wP ? wP : `block image ${PP}`;
+           this.warned.has(JP) || (this.warned.add(JP), this.warn(`sun shadow plane texture ${JP} didn't load: its blocks cast no shadow`, IP))
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4098-L4109` → after: `L4192-L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4192-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4192-L4203) · [Before (L4098-L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4098-L4109)

```diff
-         this.DN || this.session.setSunShadowTexture(xx, px, null !== (gx = null === (Zx = Fx) || void 0 === Zx ? void 0 : Zx.width) && void 0 !== gx ? gx : 0, null !== (Px = null === (Ux = Fx) || void 0 === Ux ? void 0 : Ux.height) && void 0 !== Px ? Px : 0, null === (bx = Fx) || … [truncated]
-       }
-     }
-     var oU = gx(39396),
-       LU = gx(39601),
-       TU = gx(44891),
-       CU = gx(44893),
-       HU = gx(39609),
-       BU = gx(39614),
-       eU = gx(37012),
-       XU = gx(36803),
-       yU = gx(44910);
+         this.Yy || this.session.setSunShadowTexture(PP, JP, null !== (RP = null === (AP = GP) || void 0 === AP ? void 0 : AP.width) && void 0 !== RP ? RP : 0, null !== (fP = null === (sP = GP) || void 0 === sP ? void 0 : sP.height) && void 0 !== fP ? fP : 0, null === (SP = GP) || … [truncated]
+       }
+     }
+     var Ws = RP(39617),
+       ms = RP(39820),
+       Os = RP(45331),
+       rs = RP(45335),
+       Xs = RP(39822),
+       os = RP(39826),
+       Ns = RP(37188),
+       cs = RP(36947),
+       Fs = RP(45348);
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4112-L4114` → after: `L4206-L4208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4206-L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4206-L4208) · [Before (L4112-L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4112-L4114)

```diff
-     const QU = new Set([...XU.c, "sceneDownload"]);
-     var KU = gx(39433),
-       WU = gx(44771);
+     const es = new Set([...cs.e, "sceneDownload"]);
+     var ds = RP(39651),
+       Ks = RP(45222);
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4166` → after: `L4260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4260) · [Before (L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4166)

```diff
-     var MU = gx(44917);
+     var Ms = RP(45356);
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4172` → after: `L4266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4266) · [Before (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4172)

```diff
-         aux: tg.qc.AdStart | (xx ? tg.qc.PreventMovement : 0),
+         aux: kR.bc.AdStart | (PP ? kR.bc.PreventMovement : 0),
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4176-L4179` → after: `L4270-L4273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4270-L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4270-L4273) · [Before (L4176-L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4176-L4179)

```diff
-     var iU = gx(36766),
-       rU = gx(5004),
-       mU = gx(988),
-       EU = gx(5091);
+     var Vs = RP(36904),
+       Es = RP(5123),
+       us = RP(977),
+       PS = RP(5207);
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4194` → after: `L4288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4288) · [Before (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4194)

```diff
-     var pb = gx(44924);
+     var sS = RP(45365);
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4213-L4214` → after: `L4307-L4308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4307-L4308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4307-L4308) · [Before (L4213-L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4213-L4214)

```diff
-           own: xx.includes(LZ.b),
-           oneShot: xx.includes(LZ.f)
+           own: PP.includes(hA.c),
+           oneShot: PP.includes(hA.g)
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4224` → after: `L4318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4318) · [Before (L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4224)

```diff
-         })), this.channel = (null !== (px = xx.openChannel) && void 0 !== px ? px : LZ.w)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (JP = PP.openChannel) && void 0 !== JP ? JP : hA.u)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4236-L4237` → after: `L4330-L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4330-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4330-L4331) · [Before (L4236-L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4236-L4237)

```diff
-           })).catch((xx => (null !== px && (0, LZ.s)(px), gx(xx), null)))
-         }((() => this.host.load(px).then((xx => (xx.setGamePackConfirm(this.confirm), this.landed = xx, xx)))), px ? this.host.store : null, this.host.Fs), this.landRequest(this.requested), this.requested
+           })).catch((PP => (null !== JP && (0, hA.o)(JP), RP(PP), null)))
+         }((() => this.host.load(JP).then((PP => (PP.setGamePackConfirm(this.confirm), this.landed = PP, PP)))), JP ? this.host.store : null, this.host.xg), this.landRequest(this.requested), this.requested
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4245` → after: `L4339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4339) · [Before (L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4245)

```diff
-           return null !== (xx = this.requested) && void 0 !== xx ? xx : null
+           return null !== (PP = this.requested) && void 0 !== PP ? PP : null
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4253-L4258` → after: `L4347-L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4347-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4347-L4352) · [Before (L4253-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4253-L4258)

```diff
-     var Zb = gx(39289),
-       Pb = gx(39485),
-       Ub = gx(6082),
-       bb = gx(39758),
-       Fb = gx(41578);
-     const fb = Og.gb + 1,
+     var GS = RP(39520),
+       lS = RP(39706),
+       wS = RP(6155),
+       IS = RP(39966),
+       gS = RP(41884);
+     const jS = qR.hb + 1,
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4262` → after: `L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4356) · [Before (L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4262)

```diff
-         this.log = xx, this.take = px, this.vk = [], this.unshown = new Map, this.latest = new Map
+         this.log = PP, this.take = JP, this.held = [], this.unshown = new Map, this.latest = new Map
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4266-L4269` → after: `L4360-L4363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4360-L4363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4360-L4363) · [Before (L4266-L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4266-L4269)

```diff
-         gx.length >= Og.eb && gx[0] > 0 && (0, RZ.i)("remesh", `${gx[0]} core records lost to a full log`);
-         const Zx = this.vk;
-         for (let Px = Og.eb; Px + Og.gb <= gx.length; Px += Og.gb) {
-           for (let xx = Px; xx < Px + Og.gb; xx++) Zx.push(gx[xx]);
+         RP.length >= qR.gb && RP[0] > 0 && (0, EA.e)("remesh", `${RP[0]} core records lost to a full log`);
+         const AP = this.held;
+         for (let fP = qR.gb; fP + qR.hb <= RP.length; fP += qR.hb) {
+           for (let PP = fP; PP < fP + qR.hb; PP++) AP.push(RP[PP]);
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4279-L4280` → after: `L4373-L4374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4373-L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4373-L4374) · [Before (L4279-L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4279-L4280)

```diff
-         const Zx = this.vk,
-           Px = (0, Fb.g)(Zx[xx + 1], Zx[xx + 2], Zx[xx + 3]),
+         const AP = this.held,
+           fP = (0, gS.d)(AP[PP + 1], AP[PP + 2], AP[PP + 3]),
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4282` → after: `L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4376) · [Before (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4282)

```diff
-           bx = Zx[xx + Og.gb];
+           SP = AP[PP + qR.hb];
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4284` → after: `L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4378) · [Before (L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4284)

```diff
-           case Og.Hb.Edit:
+           case qR.Ib.Edit:
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4287-L4288` → after: `L4381-L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4381-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4381-L4382) · [Before (L4287-L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4287-L4288)

```diff
-           case Og.Hb.Sent:
-             this.latest.set(Px, Ux), this.log.sent(Px, Ux, Zx[xx + 5], Zx[xx + 6], Zx[xx + 7], null !== (gx = this.unshown.get(Px)) && void 0 !== gx ? gx : Fb.d, bx);
+           case qR.Ib.Sent:
+             this.latest.set(fP, sP), this.log.sent(fP, sP, AP[PP + 5], AP[PP + 6], AP[PP + 7], null !== (RP = this.unshown.get(fP)) && void 0 !== RP ? RP : gS.c, SP);
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4290` → after: `L4384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4384) · [Before (L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4290)

```diff
-           case Og.Hb.Done: {
+           case qR.Ib.Done: {
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4296` → after: `L4390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4390) · [Before (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4296)

```diff
-           case Og.Hb.Failed: {
+           case qR.Ib.Failed: {
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4301` → after: `L4395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4395) · [Before (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4301)

```diff
-           case Og.Hb.Shown:
+           case qR.Ib.Shown:
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4304` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4398) · [Before (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4304)

```diff
-           case Og.Hb.Replaced:
+           case qR.Ib.Replaced:
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4307` → after: `L4401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4401) · [Before (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4307)

```diff
-           case Og.Hb.Emptied:
+           case qR.Ib.Emptied:
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4311` → after: `L4405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4405) · [Before (L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4311)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${Zx[xx]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${AP[PP]}`)
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4323-L4324` → after: `L4417-L4418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4417-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4417-L4418) · [Before (L4323-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4323-L4324)

```diff
-     var ab = gx(5277),
-       wb = gx(43581);
+     var pS = RP(5390),
+       xS = RP(43935);
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4330` → after: `L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4424) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4330)

```diff
-         this.options = xx, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.vk = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
+         this.options = PP, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4333-L4334` → after: `L4427-L4428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4427-L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4427-L4428) · [Before (L4333-L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4333-L4334)

```diff
-         if (!(this.gone || null === this.worker && null === this.vk))
-           if (xx === tg.ee.WorldgenSeed) {
+         if (!(this.gone || null === this.worker && null === this.held))
+           if (PP === kR.Ud.WorldgenSeed) {
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4345` → after: `L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4439) · [Before (L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4345)

```diff
-           } else if (xx === tg.ee.Generate) {
+           } else if (PP === kR.Ud.Generate) {
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4347-L4348` → after: `L4441-L4442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4441-L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4441-L4442) · [Before (L4347-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4347-L4348)

```diff
-           const xx = new DataView(px.buffer, px.byteOffset, tg.Wd),
-             Zx = null !== (gx = this.pool.pop()) && void 0 !== gx ? gx : new ArrayBuffer(8192);
+           const PP = new DataView(JP.buffer, JP.byteOffset, kR.Nd),
+             AP = null !== (RP = this.pool.pop()) && void 0 !== RP ? RP : new ArrayBuffer(8192);
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4363` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4457) · [Before (L4363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4363)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, tg.be.WorldgenStarted, 0, 0, Ib)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, kR.Rd.WorldgenStarted, 0, 0, ZS)))
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4371` → after: `L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4465) · [Before (L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4371)

```diff
-         null !== this.vk ? this.vk.push({
+         null !== this.held ? this.held.push({
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4380` → after: `L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4474) · [Before (L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4380)

```diff
-         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.vk ??= [])
+         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4404` → after: `L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4498) · [Before (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4404)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Px), this.lastLoss = `it did not start (${String(Px)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", fP), this.lastLoss = `it did not start (${String(fP)})`, void this.start()
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4418` → after: `L4512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4512) · [Before (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4418)

```diff
-             Is: Zx.f.Is
+             hg: AP.d.hg
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4421` → after: `L4515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4515) · [Before (L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4421)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Px), this.lastLoss = `it could not be sent the module (${String(Px)})`, gx.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", fP), this.lastLoss = `it could not be sent the module (${String(fP)})`, RP.terminate(), this.worker = null, void this.start()
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4423-L4424` → after: `L4517-L4518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4517-L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4517-L4518) · [Before (L4423-L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4423-L4424)

```diff
-         this.watch = new FU.j(FU.h, (xx => {
-           this.lose((0, FU.l)(xx), (() => {
+         this.watch = new Is.h(Is.f, (PP => {
+           this.lose((0, Is.j)(PP), (() => {
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4433` → after: `L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4527) · [Before (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4433)

```diff
-             const px = this.vk;
+             const JP = this.held;
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4435` → after: `L4529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4529) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4435)

```diff
-               this.coreWaits = !1, this.options.write(0, tg.be.WorldgenStarted, 0, 0, Ib);
+               this.coreWaits = !1, this.options.write(0, kR.Rd.WorldgenStarted, 0, 0, ZS);
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4438` → after: `L4532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4532) · [Before (L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4438)

```diff
-             this.vk = null;
+             this.held = null;
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4454` → after: `L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4548) · [Before (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4454)

```diff
-             this.generated = !0, px.status !== tg.Gb.Trapped && (this.startsWithoutResult = 0), this.options.write(px.ticket, tg.be.WorldgenResult, px.status, px.workerUs, new Uint8Array(px.bytes, 0, px.len)), this.recycle(px.bytes), px.spare && this.recycle(px.spare)
+             this.generated = !0, JP.status !== kR.sb.Trapped && (this.startsWithoutResult = 0), this.options.write(JP.ticket, kR.Rd.WorldgenResult, JP.status, JP.workerUs, new Uint8Array(JP.bytes, 0, JP.len)), this.recycle(JP.bytes), JP.spare && this.recycle(JP.spare)
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4458` → after: `L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4552) · [Before (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4458)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${xx}`), this.lastLoss = xx, this.endWorker(), this.gone || (px ? px() : this.options.onWorkerLost(xx, this.generated), this.dropHeld(), this.vk = null, this.options.write(0, tg.be.WorldgenLost, tg.he.Lost,  … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${PP}`), this.lastLoss = PP, this.endWorker(), this.gone || (JP ? JP() : this.options.onWorkerLost(PP, this.generated), this.dropHeld(), this.held = null, this.options.write(0, kR.Rd.WorldgenLost, kR.Wd.Lost … [truncated]
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4461` → after: `L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4555) · [Before (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4461)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, tg.be.WorldgenLost, tg.he.Gone, 0, Ib)
+         this.gone = !0, this.dropHeld(), this.options.write(0, kR.Rd.WorldgenLost, kR.Wd.Gone, 0, ZS)
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4468` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4562) · [Before (L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4468)

```diff
-         if (null !== this.vk) {
+         if (null !== this.held) {
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4472-L4473` → after: `L4566-L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4566-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4566-L4567) · [Before (L4472-L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4472-L4473)

```diff
-             of this.vk) "generate" === xx.type && this.recycle(xx.bytes);
-           this.vk.length = 0
+             of this.held) "generate" === PP.type && this.recycle(PP.bytes);
+           this.held.length = 0
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4480-L4486` → after: `L4574-L4580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4574-L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4574-L4580) · [Before (L4480-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4480-L4486)

```diff
-     var vb = gx(41334),
-       db = gx(61),
-       Yb = gx(3057),
-       qb = gx(44731),
-       hb = gx(44929),
-       nb = gx(39534),
-       ob = gx(41330);
+     var DS = RP(41645),
+       TS = RP(55),
+       hS = RP(3068),
+       aS = RP(45190),
+       YS = RP(45374),
+       iS = RP(39770),
+       WS = RP(41636);
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4510` → after: `L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4604) · [Before (L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4510)

```diff
-                 case tg.Cc.StackCheck:
+                 case kR.nc.StackCheck:
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4512` → after: `L4606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4606) · [Before (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4512)

```diff
-                 case tg.Cc.ConfirmMesh:
+                 case kR.nc.ConfirmMesh:
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4514` → after: `L4608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4608) · [Before (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4514)

```diff
-                 case tg.Cc.IndexPassReplaced:
+                 case kR.nc.IndexPassReplaced:
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4516` → after: `L4610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4610) · [Before (L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4516)

```diff
-                 case tg.Cc.ProductSubChanged:
+                 case kR.nc.ProductSubChanged:
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4518-L4522` → after: `L4612-L4616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4612-L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4612-L4616) · [Before (L4518-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4518-L4522)

```diff
-                 case tg.Cc.RenderStatus:
-                   return px.Hk();
-                 case tg.Cc.Held:
-                   return px.vk();
-                 case tg.Cc.PlayerKilledSubs:
+                 case kR.nc.RenderStatus:
+                   return JP.eG();
+                 case kR.nc.Held:
+                   return JP.held();
+                 case kR.nc.PlayerKilledSubs:
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4524` → after: `L4618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4618) · [Before (L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4524)

```diff
-                 case tg.lb: {
+                 case kR.$: {
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4526` → after: `L4620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4620) · [Before (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4526)

```diff
-                   return null === gx ? 0 : (0, RP.n)(RP.x, RP.fb, [gx, new RP.c((0, RP.G)(xx()), Zx, Px)]).written
+                   return null === RP ? 0 : (0, Ps.r)(Ps.C, Ps.lb, [RP, new Ps.e((0, Ps.K)(PP()), AP, fP)]).written
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4533` → after: `L4627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4627) · [Before (L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4533)

```diff
-             return tg.wc
+             return kR.fc
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4540` → after: `L4634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4634) · [Before (L4540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4540)

```diff
-         this.write = xx, this.flagsWritten = 0, this.written = (0, RP.p)(null)
+         this.write = PP, this.flagsWritten = 0, this.written = (0, Ps.s)(null)
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4548` → after: `L4642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4642) · [Before (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4548)

```diff
-         this.setFlags(px | tg.d.Ready)
+         this.setFlags(JP | kR.c.Ready)
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4555` → after: `L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4649) · [Before (L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4555)

```diff
-         0 !== px && this.write(tg.f.Flags, px, px) && (this.flagsWritten |= px)
+         0 !== JP && this.write(kR.e.Flags, JP, JP) && (this.flagsWritten |= JP)
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4558` → after: `L4652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4652) · [Before (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4558)

```diff
-         return this.write(tg.f.Flags, tg.d.OriginStackHit, tg.d.OriginStackHit)
+         return this.write(kR.e.Flags, kR.c.OriginStackHit, kR.c.OriginStackHit)
```

#### 437. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4575` → after: `L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4669) · [Before (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4575)

```diff
-     const Jb = ["length", 1, 2, void 0, null, 3, 0, "t", "c3RhY2", "cw==", "a", 241, !0, 256, 65537, 235, 100, 30, 201, 173, 1e5, "c", 4, 96, !1, 49, "b", 60, "s=", "e", 24, 1e3, "expire", "=", ";", ";path=", "/", "f", 143, "d", 245, 124, 46, "string", "stack", "name", "g", 194,  … [truncated]
+     const qS = ["length", 0, 3, 2, 1, !1, void 0, null, "v", "c3RhY2", "cw==", 197, 60, "s=", 89, 1e5, !0, "h", "string", "stack", "name", "a", 180, "b", 5, 7, 4, 45, 194, "c", 222, 113, 98, 151, "d", 124, 149, 154, 1023, 107, 102, 65536, 195, 10, 55296, 56320, 6, 12, 63, 128, 13 … [truncated]
```

#### 438. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4583-L4585` → after: `L4677-L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4677-L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4677-L4679) · [Before (L4583-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4583-L4585)

```diff
-       let px = arguments[Jb[0]] > Jb[1] && arguments[Jb[1]] !== Jb[3] ? arguments[Jb[1]] : () => Jb[4],
-         gx = arguments[Jb[0]] > Jb[2] && arguments[Jb[2]] !== Jb[3] ? arguments[Jb[2]] : Jb[4],
-         Zx = arguments[Jb[0]] > Jb[5] && arguments[Jb[5]] !== Jb[3] ? arguments[Jb[5]] : "";
+       let JP = arguments[qS[0]] > qS[4] && arguments[qS[4]] !== qS[6] ? arguments[qS[4]] : () => qS[7],
+         RP = arguments[qS[0]] > qS[3] && arguments[qS[3]] !== qS[6] ? arguments[qS[3]] : qS[7],
+         AP = arguments[qS[0]] > qS[2] && arguments[qS[2]] !== qS[6] ? arguments[qS[2]] : "";
```

#### 439. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4587-L4592` → after: `L4681-L4686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4681-L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4681-L4686) · [Before (L4587-L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4587-L4592)

```diff
-         Ux = (Jb[6], RP[Jb[7]])("RXJyb3" + Jb[115]),
-         bx = (Jb[6], RP[Jb[7]])(Jb[8] + Jb[28]),
-         Fx = (Jb[6], RP[Jb[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
-         zx = (Jb[6], RP[Jb[7]])(Jb[8] + "tUcmFjZUxpbWl0"),
-         kx = (Jb[6], RP[Jb[7]])("bmF0aXZl"),
-         sx = [(Jb[6], RP[Jb[7]])("bWFpbi5qcw=="), (Jb[6], RP[Jb[7]])("aW5kZXguanM="), (Jb[6], RP[Jb[7]])("dXNlcnNjcmlwdA=="), (Jb[6], RP[Jb[7]])("Y29udGVudC5q" + Jb[9]), (Jb[6], RP[Jb[7]])("b3B0aW9ucy5q" + Jb[9]), (Jb[6], RP[Jb[7]])("cG9wdXAuanM="), (Jb[6], RP[Jb[7]])("LnVzZXIuan … [truncated]
+         sP = (0, Ps[qS[8]])("RXJyb3" + qS[142]),
+         SP = (0, Ps[qS[8]])(qS[9] + qS[13]),
+         GP = (0, Ps[qS[8]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
+         wP = (0, Ps[qS[8]])(qS[9] + "tUcmFjZUxpbWl0"),
+         IP = (0, Ps[qS[8]])("bmF0aXZl"),
+         gP = [(0, Ps[qS[8]])("bWFpbi5qcw=="), (0, Ps[qS[8]])("aW5kZXguanM="), (0, Ps[qS[8]])("dXNlcnNjcmlwdA=="), (0, Ps[qS[8]])("Y29udGVudC5q" + qS[10]), (0, Ps[qS[8]])("b3B0aW9ucy5q" + qS[10]), (0, Ps[qS[8]])("cG9wdXAuanM="), (0, Ps[qS[8]])("LnVzZXIuanM="), (0, Ps[qS[8]])("Y2hy … [truncated]
```

#### 440. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4594-L4644` → after: `L4688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4688) · [Before (L4594-L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4594-L4644)

```diff
-           "P0jFu8" in Qb && function(...xx) {
-             xx[Jb[0]] = Jb[6];
-             const px = require("big-integer");
-             Kb(xx[Jb[11]] = class {
-               static randomPrime(...xx) {
-                 xx[Jb[0]] = Jb[1];
-                 const gx = px.one.shiftLeft(xx[Jb[6]] - Jb[1]),
-                   Zx = px.one.shiftLeft(xx[Jb[6]]).prev();
-                 for (; Jb[12];) {
-                   let xx = px.randBetween(gx, Zx);
-                   if (xx.isProbablePrime(Jb[13])) return xx
-                 }
-               }
-               static generate(...xx) {
-                 xx[Jb[0]] = Jb[1];
-                 const gx = px(Jb[14]);
- ... (35 more removed lines; see GitHub link above)
+           let JP = arguments[qS[0]] > qS[4] && arguments[qS[4]] !== qS[6] ? arguments[qS[4]] : qS[5];
```

#### 441. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4649-L4696` → after: `L4693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4693) · [Before (L4649-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4649-L4696)

```diff
-               xx[Jb[0]] = Jb[6];
-               const px = require("big-integer");
-               Kb(xx[-Jb[19]] = class {
-                 static randomPrime(...xx) {
-                   xx[Jb[0]] = Jb[1];
-                   const gx = px.one.shiftLeft(xx[Jb[6]] - Jb[1]),
-                     Zx = px.one.shiftLeft(xx[Jb[6]]).prev();
-                   for (; Jb[12];) {
-                     let xx = px.randBetween(gx, Zx);
-                     if (xx.isProbablePrime(Jb[13])) return xx
-                   }
-                 }
-                 static generate(...xx) {
-                   xx[Jb[0]] = Jb[1];
-                   const gx = px(Jb[14]);
-                   let Zx, Px;
- ... (32 more removed lines; see GitHub link above)
+               PP[qS[0]] = qS[1]
```

#### 442. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4698` → after: `L4695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4695) · [Before (L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4698)

```diff
-             "i1jpwI" in Qb && Ix(), Zx[zx] < Jb[20] && (Zx[zx] = Jb[20])
+             "X0obsX" in eS && pP(), AP[wP] < qS[15] && (AP[wP] = qS[15])
```

#### 443. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4700` → after: `L4697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4697) · [Before (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4700)

```diff
-             return Jb[4]
+             return qS[7]
```

#### 444. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4702` → after: `L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4699) · [Before (L4702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4702)

```diff
-           let fx = "string" === typeof(kx = (new gx)[bx]) ? kx : `${kx}`;
+           let lP = "string" === typeof(IP = (new RP)[SP]) ? IP : `${IP}`;
```

#### 445. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4706-L4731` → after: `L4703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4703) · [Before (L4706-L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4706-L4731)

```diff
-           if (typeof wx === Jb[106] + Jb[107]) {
-             function cx(...xx) {
-               Kb(xx[Jb[0]] = Jb[6], xx[Jb[26]] = function(...px) {
-                 return px[Jb[0]] = Jb[2], xx[Jb[21]]({}, px[Jb[6]], px[Jb[1]])
-               }, xx[Jb[21]] = function(...px) {
-                 if (Kb(px[Jb[0]] = Jb[5], px[Jb[5]] = {}), px[Jb[6]][px[Jb[1]] + px[Jb[2]]] !== Jb[3]) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]];
-                 if (px[Jb[1]] === px[Jb[2]]) return Jb[12];
-                 for (px[Jb[22]] = Jb[6]; px[Jb[22]] < px[Jb[1]].length; px[Jb[22]]++) px[Jb[5]][px[Jb[1]][px[Jb[22]]]] === Jb[3] && (px[Jb[5]][px[Jb[1]][px[Jb[22]]]] = Jb[6]), px[Jb[5]][px[Jb[2]][px[Jb[22]]]] === Jb[3] && (px[Jb[5]][px[Jb[2]][px[Jb[22]]]] = Jb[6]), Kb(px[Jb[5]][p … [truncated]
-                 for (px[Jb[23]] in px[Jb[5]])
-                   if (px[Jb[5]][px[Jb[23]]] !== Jb[6]) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[24], Jb[24];
-                 for (px[-Jb[25]] = Jb[1]; px[-Jb[25]] < px[Jb[1]].length; px[-Jb[25]]++)
-                   if (xx[Jb[21]](px[Jb[6]], px[Jb[1]].substr(Jb[6], px[-Jb[25]]), px[Jb[2]].substr(Jb[6], px[-Jb[25]])) && xx[Jb[21]](px[Jb[6]], px[Jb[1]].substr(px[-Jb[25]]), px[Jb[2]].substr(px[-Jb[25]])) || xx[Jb[21]](px[Jb[6]], px[Jb[1]].substr(Jb[6], px[-Jb[25]]), px[Jb[2]]. … [truncated]
-                 return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[24], Jb[24]
-               }, console.log(xx[Jb[26]]))
-             }
-             "SFK38W" in Qb && cx(), (Jb[6], RP[Jb[108]])(wx, gx, [ax])
- ... (10 more removed lines; see GitHub link above)
+           if (typeof vP === qS[103] + qS[104]) {
```

#### 446. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4737-L4743` → after: `L4706-L4711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4706-L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4706-L4711) · [Before (L4737-L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4737-L4743)

```diff
-                 Kb(xx[Jb[0]] = Jb[6], xx[Jb[26]] = function(...xx) {
-                   for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[42]] = Jb[6], xx[Jb[2]] = {}, xx[Jb[21]] = Jb[6], xx[Jb[39]] = Jb[6], xx[Jb[41]] = Jb[6], xx[Jb[37]] = xx[Jb[6]].length), xx[-Jb[38]] = Jb[6]; xx[-Jb[38]] < xx[Jb[37]]; xx[-Jb[38]]++) {
-                     for (Kb(xx[Jb[2]] = {}, xx[Jb[21]] = Jb[6], xx[Jb[39]] = Jb[1]), xx[Jb[40]] = xx[-Jb[38]] + Jb[1]; xx[Jb[40]] < xx[Jb[37]]; xx[Jb[40]]++) xx[Jb[6]][xx[-Jb[38]]].x !== xx[Jb[6]][xx[Jb[40]]].x || xx[Jb[6]][xx[-Jb[38]]].y !== xx[Jb[6]][xx[Jb[40]]].y ? (xx[Jb[6]][ … [truncated]
-                     Kb(xx[Jb[21]] += xx[Jb[39]], xx[Jb[42]] = Math.max(xx[Jb[42]], xx[Jb[21]]))
-                   }
-                   return xx[Jb[42]]
-                 }, console.log(xx[Jb[26]]))
+                 if (PP[qS[0]] = qS[4], !PP[qS[1]]) return -qS[4];
+                 const RP = JP(PP[qS[1]].left),
+                   AP = JP(PP[qS[1]].right),
+                   fP = Math.abs(RP - AP);
+                 if (RP === 1 / 0 || AP === 1 / 0 || fP > qS[4]) return 1 / 0;
+                 return Math.max(RP, AP) + qS[4]
```

#### 447. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4745-L4747` → after: `L4713-L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4713-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4713-L4730) · [Before (L4745-L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4745-L4747)

```diff
-               return "e3PlyH" in Qb && qx(), {
-                 [Jb[44]]: fx,
-                 [Jb[45]]: sx[dx]
+               PP[qS[0]] = qS[1], window.__GLOBAL__HELPERS__ = {
+                 buildCharacterMap: function(PP) {
+                   const JP = {};
+                   for (let RP of PP.replace(/[^w]/g, "").toLowerCase()) JP[RP] = JP[RP] + qS[4] || qS[4];
+                   return JP
+                 },
+                 isAnagrams: function(...PP) {
+                   PP[qS[0]] = qS[3];
+                   const JP = buildCharMap(PP[qS[1]]),
+                     RP = buildCharMap(PP[qS[4]]);
+                   for (let AP in JP)
+                     if (JP[AP] !== RP[AP]) return qS[5];
+                   return Object.keys(JP).length !== Object.keys(RP).length ? qS[5] : qS[16]
+                 },
+                 isBalanced: function(PP) {
+                   return JP(PP) !== 1 / 0
+ ... (2 more added lines; see GitHub link above)
```

#### 448. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4750-L4752` → after: `L4733-L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4733-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4733-L4753) · [Before (L4750-L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4750-L4752)

```diff
-             if (typeof Nx === Jb[43] && Lb(Nx, sx[dx])) return {
-               [Jb[44]]: Nx,
-               [Jb[45]]: sx[dx]
+             "ZrPxr0x" in eS && xP(), (0, Ps[qS[106]])(vP, RP, [jP])
+           }
+           let yP = jP[SP];
+           JP && (lP = (0, TS[qS[17]])(lP), typeof yP === qS[18] && (yP = (0, TS[qS[17]])(yP)));
+           const zP = PP ? gP[qS[0]] : gP[qS[0]] - qS[4];
+           for (let LP = qS[1]; LP < zP; LP++) {
+             function HP() {
+               console.log((function(PP) {
+                 var JP, RP, AP, fP, sP = PP.length;
+                 for (dS(JP = [], RP = qS[1]), AP = qS[1]; AP < sP; AP++) JP.push(AP !== qS[1] && PP[AP] > PP[AP - qS[4]] ? JP[AP - qS[4]] + qS[4] : qS[4]);
+                 for (fP = sP - qS[4]; fP >= qS[1]; fP--) fP !== sP - qS[4] && PP[fP] > PP[fP + qS[4]] && (JP[fP] = Math.max(JP[fP], JP[fP + qS[4]] + qS[4])), RP += JP[fP];
+                 return RP
+               }))
+             }
+             if ("AwajvP" + qS[99] in eS && HP(), mS(lP, gP[LP])) return {
+               [qS[19]]: lP,
+ ... (5 more added lines; see GitHub link above)
```

#### 449. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4755` → after: `L4756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4756) · [Before (L4755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4755)

```diff
-           return Jb[4]
+           return qS[7]
```

#### 450. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4758-L4759` → after: `L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4759) · [Before (L4758-L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4758-L4759)

```diff
-           let px = arguments[Jb[0]] > Jb[1] && arguments[Jb[1]] !== Jb[3] ? arguments[Jb[1]] : Jb[24];
-           return ax(xx, px) !== Jb[4]
+           return jP(PP, arguments[qS[0]] > qS[4] && arguments[qS[4]] !== qS[6] ? arguments[qS[4]] : qS[5]) !== qS[7]
```

#### 451. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4761-L4766` → after: `L4761-L4766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4761-L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4761-L4766) · [Before (L4761-L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4761-L4766)

```diff
-       let Nx = Jb[4],
-         lx = Jb[4],
-         Ix = Jb[4],
-         cx = Jb[4],
-         vx = Jb[4],
-         dx = Jb[4];
+       let yP = qS[7],
+         zP = qS[7],
+         pP = qS[7],
+         xP = qS[7],
+         LP = qS[7],
+         HP = qS[7];
```

#### 452. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4768` → after: `L4768-L4777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4768-L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4768-L4777) · [Before (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4768)

```diff
-         xx[Jb[0]] = Jb[1];
+         PP[qS[0]] = qS[4], "Liaj9X" in eS && function(...PP) {
+           dS(PP[qS[0]] = qS[1], PP[-qS[27]] = function(...JP) {
+             return dS(JP[qS[0]] = qS[3], JP[qS[21]] = [], JP[-qS[22]] = JP[qS[1]].length, JP[qS[1]].sort(((PP, JP) => PP - JP)), PP[qS[23]](JP[qS[21]], [], qS[1], JP[-qS[22]], JP[qS[1]], JP[qS[4]])), JP[qS[21]]
+           }, PP[qS[23]] = function(...JP) {
+             if (dS(JP[qS[0]] = qS[46], JP[qS[21]] = qS[7]), !(JP[qS[24]] < qS[1])) {
+               if (JP[qS[24]] === qS[1]) return JP[qS[1]].push(JP[qS[4]]);
+               for (JP[qS[25]] = JP[qS[3]]; JP[qS[25]] < JP[qS[2]] && !(JP[qS[26]][JP[qS[25]]] > JP[qS[24]]); JP[qS[25]]++) JP[qS[25]] > JP[qS[3]] && JP[qS[26]][JP[qS[25]]] === JP[qS[26]][JP[qS[25]] - qS[4]] || dS(JP[qS[21]] = Array.from(JP[qS[4]]), JP[qS[21]].push(JP[qS[26]][JP[q … [truncated]
+             }
+           }, console.log(PP[-qS[27]]))
+         }();
```

#### 453. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4771-L4779` → after: `L4780-L4789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4780-L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4780-L4789) · [Before (L4771-L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4771-L4779)

```diff
-             xx[Jb[0]] = Jb[6]
-           }
-           return "WsKTmc" + Jb[138] in Qb && px(), xx[Jb[6]]()
-         } catch {
-           function gx(...xx) {
-             Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = function(...xx) {
-               for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[1]] = Jb[6], xx[-Jb[47]] = {}, xx[Jb[21]] = Jb[6], xx[Jb[48]] = Jb[6], xx[Jb[50]] = Jb[6], xx[Jb[37]] = xx[Jb[6]].length), xx[Jb[46]] = Jb[6]; xx[Jb[46]] < xx[Jb[37]]; xx[Jb[46]]++) {
-                 for (Kb(xx[-Jb[47]] = {}, xx[Jb[21]] = Jb[6], xx[Jb[48]] = Jb[1]), xx[Jb[49]] = xx[Jb[46]] + Jb[1]; xx[Jb[49]] < xx[Jb[37]]; xx[Jb[49]]++) xx[Jb[6]][xx[Jb[46]]].x !== xx[Jb[6]][xx[Jb[49]]].x || xx[Jb[6]][xx[Jb[46]]].y !== xx[Jb[6]][xx[Jb[49]]].y ? (xx[Jb[6]][xx[Jb … [truncated]
-                 Kb(xx[Jb[21]] += xx[Jb[48]], xx[Jb[1]] = Math.max(xx[Jb[1]], xx[Jb[21]]))
+             dS(PP[qS[0]] = qS[1], PP[qS[30]] = function(...PP) {
+               for (dS(PP[qS[0]] = qS[4], PP[qS[21]] = PP[qS[1]].length, PP[-qS[11]] = [], PP[qS[29]] = qS[1], PP[qS[26]] = qS[1], PP[qS[1]].sort(((PP, JP) => PP - JP))), PP[qS[28]] = qS[1]; PP[qS[28]] < PP[qS[21]]; PP[qS[28]]++)
+                 if (!(PP[qS[28]] > qS[1] && PP[qS[1]][PP[qS[28]]] === PP[qS[1]][PP[qS[28]] - qS[4]]))
+                   for (dS(PP[qS[29]] = PP[qS[28]] + qS[4], PP[qS[26]] = PP[qS[21]] - qS[4]); PP[qS[29]] < PP[qS[26]];)
+                     if (PP[qS[1]][PP[qS[28]]] + PP[qS[1]][PP[qS[29]]] + PP[qS[1]][PP[qS[26]]] < qS[1]) PP[qS[29]]++;
+                     else if (PP[qS[1]][PP[qS[28]]] + PP[qS[1]][PP[qS[29]]] + PP[qS[1]][PP[qS[26]]] > qS[1]) PP[qS[26]]--;
+               else {
+                 for (PP[-qS[11]].push([PP[qS[1]][PP[qS[28]]], PP[qS[1]][PP[qS[29]]], PP[qS[1]][PP[qS[26]]]]); PP[qS[29]] < PP[qS[26]] && PP[qS[1]][PP[qS[29]]] === PP[qS[1]][PP[qS[29]] + qS[4]];) PP[qS[29]]++;
+                 for (; PP[qS[29]] < PP[qS[26]] && PP[qS[1]][PP[qS[26]]] === PP[qS[1]][PP[qS[26]] - qS[4]];) PP[qS[26]]--;
+                 dS(PP[qS[29]]++, PP[qS[26]]--)
```

#### 454. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4781-L4782` → after: `L4791-L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4791-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4791-L4792) · [Before (L4781-L4782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4781-L4782)

```diff
-               return xx[Jb[1]]
-             }, console.log(xx[Jb[10]]))
+               return PP[-qS[11]]
+             }, console.log(PP[qS[30]]))
```

#### 455. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4784` → after: `L4794-L4796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4794-L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4794-L4796) · [Before (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4784)

```diff
-           return "xkghl_" in Qb && gx(), Jb[12]
+           return "r2KD8t" in eS && JP(), PP[qS[1]]()
+         } catch {
+           return qS[16]
```

#### 456. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4787-L4800` → after: `L4799-L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4799-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4799-L4807) · [Before (L4787-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4787-L4800)

```diff
-       let qx = Jb[24];
-       const hx = () => {
-           if (!qx && (Jb[6], RP[Jb[93]])()) {
-             function xx(...xx) {
-               Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = function(...xx) {
-                 for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[1]] = xx[Jb[6]].length, xx[Jb[51]] = [], xx[Jb[21]] = Jb[6], xx[Jb[39]] = Jb[6], xx[Jb[6]].sort(((xx, px) => xx - px))), xx[Jb[29]] = Jb[6]; xx[Jb[29]] < xx[Jb[1]]; xx[Jb[29]]++)
-                   if (!(xx[Jb[29]] > Jb[6] && xx[Jb[6]][xx[Jb[29]]] === xx[Jb[6]][xx[Jb[29]] - Jb[1]]))
-                     for (Kb(xx[Jb[21]] = xx[Jb[29]] + Jb[1], xx[Jb[39]] = xx[Jb[1]] - Jb[1]); xx[Jb[21]] < xx[Jb[39]];)
-                       if (xx[Jb[6]][xx[Jb[29]]] + xx[Jb[6]][xx[Jb[21]]] + xx[Jb[6]][xx[Jb[39]]] < Jb[6]) xx[Jb[21]]++;
-                       else if (xx[Jb[6]][xx[Jb[29]]] + xx[Jb[6]][xx[Jb[21]]] + xx[Jb[6]][xx[Jb[39]]] > Jb[6]) xx[Jb[39]]--;
-                 else {
-                   for (xx[Jb[51]].push([xx[Jb[6]][xx[Jb[29]]], xx[Jb[6]][xx[Jb[21]]], xx[Jb[6]][xx[Jb[39]]]]); xx[Jb[21]] < xx[Jb[39]] && xx[Jb[6]][xx[Jb[21]]] === xx[Jb[6]][xx[Jb[21]] + Jb[1]];) xx[Jb[21]]++;
-                   for (; xx[Jb[21]] < xx[Jb[39]] && xx[Jb[6]][xx[Jb[39]]] === xx[Jb[6]][xx[Jb[39]] - Jb[1]];) xx[Jb[39]]--;
-                   Kb(xx[Jb[21]]++, xx[Jb[39]]--)
+       let nP = qS[5];
+       const DP = (...PP) => {
+           if (PP[qS[0]] = qS[1], "DxPxZ4" in eS && function(...PP) {
+               dS(PP[qS[0]] = qS[1], PP[qS[21]] = function(...JP) {
+                 return dS(JP[qS[0]] = qS[4], JP[-qS[31]] = []), (JP[qS[1]] === qS[4] || JP[qS[1]] >= qS[26]) && PP[-qS[32]](JP[-qS[31]], [], JP[qS[1]], qS[1]), JP[-qS[31]]
+               }, PP[-qS[32]] = function(...JP) {
+                 for (JP[qS[0]] = qS[26], JP[qS[21]] = JP[qS[2]]; JP[qS[21]] < JP[qS[3]]; JP[qS[21]]++) {
+                   if (JP[qS[4]].length !== JP[qS[21]]) return;
+                   for (JP[-qS[33]] = qS[1]; JP[-qS[33]] < JP[qS[3]]; JP[-qS[33]]++) PP[qS[30]](JP[qS[4]], [JP[qS[21]], JP[-qS[33]]]) && (dS(JP[qS[4]].push([JP[qS[21]], JP[-qS[33]]]), PP[-qS[32]](JP[qS[1]], JP[qS[4]], JP[qS[3]], JP[qS[21]] + qS[4])), JP[qS[4]].length === JP[qS[3]] … [truncated]
```

#### 457. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4802-L4820` → after: `L4809-L4816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4809-L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4809-L4816) · [Before (L4802-L4820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4802-L4820)

```diff
-                 return xx[Jb[51]]
-               }, console.log(xx[Jb[10]]))
-             }
-             "FSnDpU" in Qb && xx(), qx = Jb[12]
-           }
-         },
-         nx = xx => {
-           try {
-             function px(...xx) {
-               Kb(xx[Jb[0]] = Jb[6], xx[Jb[53]] = function(...xx) {
-                 for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[1]] = xx[Jb[6]].length, xx[Jb[26]] = [], xx[Jb[21]] = Jb[6], xx[Jb[39]] = Jb[6], xx[Jb[6]].sort(((xx, px) => xx - px))), xx[Jb[52]] = Jb[6]; xx[Jb[52]] < xx[Jb[1]]; xx[Jb[52]]++)
-                   if (!(xx[Jb[52]] > Jb[6] && xx[Jb[6]][xx[Jb[52]]] === xx[Jb[6]][xx[Jb[52]] - Jb[1]]))
-                     for (Kb(xx[Jb[21]] = xx[Jb[52]] + Jb[1], xx[Jb[39]] = xx[Jb[1]] - Jb[1]); xx[Jb[21]] < xx[Jb[39]];)
-                       if (xx[Jb[6]][xx[Jb[52]]] + xx[Jb[6]][xx[Jb[21]]] + xx[Jb[6]][xx[Jb[39]]] < Jb[6]) xx[Jb[21]]++;
-                       else if (xx[Jb[6]][xx[Jb[52]]] + xx[Jb[6]][xx[Jb[21]]] + xx[Jb[6]][xx[Jb[39]]] > Jb[6]) xx[Jb[39]]--;
-                 else {
- ... (3 more removed lines; see GitHub link above)
+               }, PP[qS[34]] = function(...PP) {
+                 for (dS(PP[qS[0]] = qS[4], PP[qS[4]] = [], PP[qS[35]] = PP[qS[1]].length), PP[qS[29]] = qS[1]; PP[qS[29]] < PP[qS[35]]; PP[qS[29]]++)
+                   for (PP[qS[4]][PP[qS[29]]] = "", PP[-qS[36]] = qS[1]; PP[-qS[36]] < PP[qS[35]]; PP[-qS[36]]++) PP[qS[4]][PP[qS[29]]] += PP[qS[1]][PP[qS[29]]][qS[4]] === PP[-qS[36]] ? qS[105] : ".";
+                 return PP[qS[4]]
+               }, PP[qS[30]] = function(...PP) {
+                 for (dS(PP[qS[0]] = qS[3], PP[qS[21]] = PP[qS[1]].length), PP[qS[2]] = qS[1]; PP[qS[2]] < PP[qS[21]]; PP[qS[2]]++) {
+                   if (PP[qS[1]][PP[qS[2]]][qS[1]] === PP[qS[4]][qS[1]] || PP[qS[1]][PP[qS[2]]][qS[4]] === PP[qS[4]][qS[4]]) return qS[5];
+                   if (Math.abs((PP[qS[1]][PP[qS[2]]][qS[1]] - PP[qS[4]][qS[1]]) / (PP[qS[1]][PP[qS[2]]][qS[4]] - PP[qS[4]][qS[4]])) === qS[4]) return qS[5]
```

#### 458. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4822-L4833` → after: `L4818-L4829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4818-L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4818-L4829) · [Before (L4822-L4833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4822-L4833)

```diff
-                 return xx[Jb[26]]
-               }, console.log(xx[Jb[53]]))
-             }
-             return "IpJQuT" in Qb && px(), xx()
-           } catch {
-             function gx(...xx) {
-               Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = function(...px) {
-                 return Kb(px[Jb[0]] = Jb[2], px[Jb[10]] = [], px[Jb[5]] = px[Jb[6]].length, px[Jb[6]].sort(((xx, px) => xx - px)), xx[Jb[1]](px[Jb[10]], [], Jb[6], px[Jb[5]], px[Jb[6]], px[Jb[1]])), px[Jb[10]]
-               }, xx[Jb[1]] = function(...px) {
-                 if (Kb(px[Jb[0]] = Jb[54], px[Jb[54]] = Jb[4]), !(px[Jb[52]] < Jb[6])) {
-                   if (px[Jb[52]] === Jb[6]) return px[Jb[6]].push(px[Jb[1]]);
-                   for (px[Jb[55]] = px[Jb[2]]; px[Jb[55]] < px[Jb[5]] && !(px[Jb[22]][px[Jb[55]]] > px[Jb[52]]); px[Jb[55]]++) px[Jb[55]] > px[Jb[2]] && px[Jb[22]][px[Jb[55]]] === px[Jb[22]][px[Jb[55]] - Jb[1]] || Kb(px[Jb[54]] = Array.from(px[Jb[1]]), px[Jb[54]].push(px[Jb[22]][ … [truncated]
+                 return qS[16]
+               }, console.log(PP[qS[21]]))
+             }(), !nP && (0, Ps.y)()) {
+             function JP() {
+               ! function(...PP) {
+                 function JP(...PP) {
+                   for (dS(PP[qS[0]] = qS[4], PP[-qS[37]] = [], PP[qS[23]] = qS[1], PP[qS[2]] = PP[qS[1]].length, PP[qS[26]] = qS[6], PP[qS[24]] = qS[6]); PP[qS[23]] < PP[qS[2]];) dS(PP[qS[26]] = PP[qS[1]].charCodeAt(PP[qS[23]]++), PP[qS[26]] >= qS[44] && PP[qS[26]] <= qS[76] && P … [truncated]
+                   return PP[-qS[37]]
+                 }
+ 
+                 function RP(...PP) {
+                   if (PP[qS[0]] = qS[4], PP[qS[1]] >= qS[44] && PP[qS[1]] <= qS[77]) throw Error(qS[112] + qS[113] + qS[114] + PP[qS[1]].toString(qS[64]).toUpperCase() + (qS[115] + qS[116] + qS[117] + qS[118]))
```

#### 459. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4835` → after: `L4831-L4873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4831-L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4831-L4873) · [Before (L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4835)

```diff
-               }, console.log(xx[Jb[10]]))
+ 
+                 function AP(...JP) {
+                   return JP[qS[0]] = qS[3], PP[-qS[42]](JP[qS[1]] >> JP[qS[4]] & qS[48] | qS[49])
+                 }
+ 
+                 function fP(...JP) {
+                   return JP[qS[0]] = qS[4], (JP[qS[1]] & qS[119]) == qS[1] ? PP[-qS[42]](JP[qS[1]]) : (JP[qS[4]] = "", (JP[qS[1]] & qS[120]) == qS[1] ? JP[qS[4]] = PP[-qS[42]](JP[qS[1]] >> qS[46] & qS[57] | qS[51]) : (JP[qS[1]] & qS[121]) == qS[1] ? dS(RP(JP[qS[1]]), JP[qS[4]] =  … [truncated]
+                 }
+ 
+                 function sP(...JP) {
+                   if (JP[qS[0]] = qS[1], PP[qS[50]] >= PP[qS[29]]) throw Error(qS[52]);
+                   if (dS(JP[qS[21]] = PP[qS[34]][PP[qS[50]]] & qS[53], PP[qS[50]]++), (JP[qS[21]] & qS[51]) == qS[49]) return JP[qS[21]] & qS[48];
+                   throw Error(qS[58])
+                 }
+ 
+                 function SP(...JP) {
+ ... (27 more added lines; see GitHub link above)
```

#### 460. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4837` → after: `L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4875) · [Before (L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4837)

```diff
-             return "bSWw5K" in Qb && gx(), Jb[3]
+             "WAjSkO" in eS && JP(), nP = qS[16]
```

#### 461. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4841-L4854` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4879) · [Before (L4841-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4841-L4854)

```diff
-           xx[Jb[0]] = Jb[1], "fPaBew" + Jb[26] in Qb && function(...xx) {
-             Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = function(...px) {
-               return px[Jb[0]] = Jb[2], xx[Jb[26]]({}, px[Jb[6]], px[Jb[1]])
-             }, xx[Jb[26]] = function(...px) {
-               if (Kb(px[Jb[0]] = Jb[5], px[Jb[10]] = {}), px[Jb[6]][px[Jb[1]] + px[Jb[2]]] !== Jb[3]) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]];
-               if (px[Jb[1]] === px[Jb[2]]) return Jb[12];
-               for (px[Jb[56]] = Jb[6]; px[Jb[56]] < px[Jb[1]].length; px[Jb[56]]++) px[Jb[10]][px[Jb[1]][px[Jb[56]]]] === Jb[3] && (px[Jb[10]][px[Jb[1]][px[Jb[56]]]] = Jb[6]), px[Jb[10]][px[Jb[2]][px[Jb[56]]]] === Jb[3] && (px[Jb[10]][px[Jb[2]][px[Jb[56]]]] = Jb[6]), Kb(px[Jb[10] … [truncated]
-               for (px[Jb[57]] in px[Jb[10]])
-                 if (px[Jb[10]][px[Jb[57]]] !== Jb[6]) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[24], Jb[24];
-               for (px[-Jb[58]] = Jb[1]; px[-Jb[58]] < px[Jb[1]].length; px[-Jb[58]]++)
-                 if (xx[Jb[26]](px[Jb[6]], px[Jb[1]].substr(Jb[6], px[-Jb[58]]), px[Jb[2]].substr(Jb[6], px[-Jb[58]])) && xx[Jb[26]](px[Jb[6]], px[Jb[1]].substr(px[-Jb[58]]), px[Jb[2]].substr(px[-Jb[58]])) || xx[Jb[26]](px[Jb[6]], px[Jb[1]].substr(Jb[6], px[-Jb[58]]), px[Jb[2]].su … [truncated]
-               return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[24], Jb[24]
-             }, console.log(xx[Jb[10]]))
-           }();
+           PP[qS[0]] = qS[4];
```

#### 462. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4856-L4859` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4881) · [Before (L4856-L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4856-L4859)

```diff
-             function px(...xx) {
-               xx[Jb[0]] = Jb[6]
-             }
-             return "MiMcz0" in Qb && px(), xx[Jb[6]](), Jb[12]
+             return PP[qS[1]]()
```

#### 463. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4861` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4883) · [Before (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4861)

```diff
-             return Jb[24]
+             return qS[6]
```

#### 464. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4864-L4887` → after: `L4886-L4888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4886-L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4886-L4888) · [Before (L4864-L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4864-L4887)

```diff
-         Lx = (Jb[6], RP[Jb[7]])("a29qbzYzb25i"),
-         Tx = (Jb[6], RP[Jb[59]])(Jb[4]);
-       let Cx = Jb[4],
-         Hx = Jb[24],
-         Bx = Jb[24];
-       const ex = (Jb[6], RP[Jb[59]])(Jb[4]);
-       let Xx = Jb[6];
-       const yx = (Jb[6], RP[Jb[59]])(Jb[4]);
-       let Dx = Jb[6];
-       const Jx = (Jb[6], RP[Jb[59]])(Jb[4]);
-       let Qx = Jb[24],
-         Kx = Jb[24];
-       const Wx = (...px) => {
-           if (px[Jb[0]] = Jb[2], px[Jb[6]] === xx) {
-             function Px(...xx) {
-               Kb(xx[Jb[0]] = Jb[6], xx[Jb[64]] = function(...xx) {
- ... (8 more removed lines; see GitHub link above)
+         hP = PP => {
+           "NcF2p6" in eS && function(...PP) {
+             dS(PP[qS[0]] = qS[1], PP[-qS[88]] = function(...PP) {
```

#### 465. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4889-L4900` → after: `L4890-L4891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4890-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4890-L4891) · [Before (L4889-L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4889-L4900)

```diff
-                 Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = function() {
-                   var xx, px, gx = Jb[6];
- 
-                   function Zx(...px) {
-                     return px[Jb[0]] = Jb[2],
-                       function(...px) {
-                         px[Jb[0]] = Jb[1];
-                         for (Kb(px[Jb[1]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", px[Jb[2]] = "", px[Jb[5]] = px[Jb[6]].length), px[Jb[39]] = Jb[6]; px[Jb[39]] < px[Jb[5]]; px[Jb[39]] += Jb[5])
-                           for (px[Jb[52]] = px[Jb[6]].charCodeAt(px[Jb[39]]) << Jb[66] | (px[Jb[39]] + Jb[1] < px[Jb[5]] ? px[Jb[6]].charCodeAt(px[Jb[39]] + Jb[1]) << Jb[65] : Jb[6]) | (px[Jb[39]] + Jb[2] < px[Jb[5]] ? px[Jb[6]].charCodeAt(px[Jb[39]] + Jb[2]) : Jb[6]), px[Jb[54]] … [truncated]
-                         return px[Jb[2]]
-                       }(Ux(Fx(px[Jb[6]]), Fx(px[Jb[1]])))
-                   }
+                 return PP[qS[0]] = qS[4], GP(sP(IP(PP[qS[1]])))
+               }
```

#### 466. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4902-L4915` → after: `L4893-L4895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4893-L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4893-L4895) · [Before (L4902-L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4902-L4915)

```diff
-                   function Px(...xx) {
-                     return xx[Jb[0]] = Jb[5],
-                       function(xx, px) {
-                         var gx, Zx, Px, Ux, bx, Fx, fx, zx, kx = px.length;
-                         for (gx = Array(), Zx = Array(Math.ceil(xx.length / Jb[2])), bx = Jb[6]; bx < Zx.length; bx++) Zx[bx] = xx.charCodeAt(bx * Jb[2]) << Jb[65] | xx.charCodeAt(bx * Jb[2] + Jb[1]);
-                         for (; Zx.length > Jb[6];) {
-                           for (Kb(zx = Array(), fx = Jb[6]), bx = Jb[6]; bx < Zx.length; bx++) Kb(fx = (fx << Jb[66]) + Zx[bx], Fx = Math.floor(fx / kx), fx -= Fx * kx), (zx.length > Jb[6] || Fx > Jb[6]) && (zx[zx.length] = Fx);
-                           Kb(gx[gx.length] = fx, Zx = zx)
-                         }
-                         for (Px = "", bx = gx.length - Jb[1]; bx >= Jb[6]; bx--) Px += px.charAt(gx[bx]);
-                         for (Ux = Math.ceil(xx.length * Jb[65] / (Math.log(px.length) / Math.log(Jb[2]))), bx = Px.length; bx < Ux; bx++) Px = px[Jb[6]] + Px;
-                         return Px
-                       }(Ux(Fx(xx[Jb[6]]), Fx(xx[Jb[1]])), xx[Jb[2]])
-                   }
+               function RP(...PP) {
+                 return PP[qS[0]] = qS[3], GP(SP(IP(PP[qS[1]]), IP(PP[qS[4]])))
+               }
```

#### 467. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4917-L4925` → after: `L4897-L4899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4897-L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4897-L4899) · [Before (L4917-L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4917-L4925)

```diff
-                   function Ux(...xx) {
-                     Kb(xx[Jb[0]] = Jb[2], xx[Jb[2]] = fx(xx[Jb[6]])), xx[Jb[2]].length > Jb[66] && (xx[Jb[2]] = vx(xx[Jb[2]], xx[Jb[6]].length * Jb[65]));
-                     var px = Array(Jb[66]),
-                       gx = Array(Jb[66]);
-                     for (xx[Jb[5]] = Jb[6]; xx[Jb[5]] < Jb[66]; xx[Jb[5]]++) Kb(px[xx[Jb[5]]] = 909522486 ^ xx[Jb[2]][xx[Jb[5]]], gx[xx[Jb[5]]] = 1549556828 ^ xx[Jb[2]][xx[Jb[5]]]);
-                     return xx[Jb[22]] = vx(px.concat(fx(xx[Jb[1]])), Jb[68] + xx[Jb[1]].length * Jb[65]), zx(vx(gx.concat(xx[Jb[22]]), function(...xx) {
-                       if (xx[Jb[0]] = Jb[5], xx[Jb[6]] === Jb[67]) return xx[Jb[1]] + xx[Jb[2]]
-                     }(Jb[67], Jb[68], Jb[13])))
-                   }
+               function AP(...PP) {
+                 return PP[qS[0]] = qS[3], lP(SP(IP(PP[qS[1]]), IP(PP[qS[4]])))
+               }
```

#### 468. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4927-L4930` → after: `L4901-L4903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4901-L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4901-L4903) · [Before (L4927-L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4927-L4930)

```diff
-                   function bx(...xx) {
-                     for (xx[Jb[0]] = Jb[1], Kb(xx[Jb[1]] = gx ? Jb[69] + "6789ABCDEF" : Jb[69] + "6789abcdef", xx[Jb[26]] = "", xx[Jb[71]] = Jb[3]), xx[Jb[70]] = Jb[6]; xx[Jb[70]] < xx[Jb[6]].length; xx[Jb[70]]++) Kb(xx[Jb[71]] = xx[Jb[6]].charCodeAt(xx[Jb[70]]), xx[Jb[26]] += xx … [truncated]
-                     return xx[Jb[26]]
-                   }
+               function fP(PP, JP, RP) {
+                 return wP(SP(IP(PP), IP(JP)), RP)
+               }
```

#### 469. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4932-L4936` → after: `L4905-L4907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4905-L4907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4905-L4907) · [Before (L4932-L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4932-L4936)

```diff
-                   function Fx(...xx) {
-                     var px, gx;
-                     for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[1]] = "", xx[Jb[2]] = -Jb[1]); ++xx[Jb[2]] < xx[Jb[6]].length;) Kb(px = xx[Jb[6]].charCodeAt(xx[Jb[2]]), gx = xx[Jb[2]] + Jb[1] < xx[Jb[6]].length ? xx[Jb[6]].charCodeAt(xx[Jb[2]] + Jb[1]) : Jb[6]), 55296 <= px && px <= 56319 & … [truncated]
-                     return xx[Jb[1]]
-                   }
+               function sP(...PP) {
+                 return PP[qS[0]] = qS[4], jP(nP(gP(PP[qS[1]]), PP[qS[1]].length * qS[65]))
+               }
```

#### 470. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4938-L4942` → after: `L4909-L4918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4909-L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4909-L4918) · [Before (L4938-L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4938-L4942)

```diff
-                   function fx(...xx) {
-                     for (Kb(xx[Jb[0]] = Jb[1], xx[-Jb[79]] = Array(xx[Jb[6]].length >> Jb[2])), xx[-Jb[78]] = Jb[6]; xx[-Jb[78]] < xx[-Jb[79]].length; xx[-Jb[78]]++) xx[-Jb[79]][xx[-Jb[78]]] = Jb[6];
-                     for (xx[-Jb[78]] = Jb[6]; xx[-Jb[78]] < xx[Jb[6]].length * Jb[65]; xx[-Jb[78]] += Jb[65]) xx[-Jb[79]][xx[-Jb[78]] >> Jb[52]] |= (xx[Jb[6]].charCodeAt(xx[-Jb[78]] / Jb[65]) & Jb[77]) << Jb[30] - xx[-Jb[78]] % Jb[80];
-                     return xx[-Jb[79]]
-                   }
+               function SP(PP, JP) {
+                 var RP, AP, fP = gP(PP);
+                 fP.length > qS[64] && (fP = nP(fP, PP.length * qS[65]));
+                 var sP = Array(qS[64]),
+                   SP = Array(qS[64]);
+                 for (RP = qS[1]; RP < qS[64]; RP++) dS(sP[RP] = 909522486 ^ fP[RP], SP[RP] = 1549556828 ^ fP[RP]);
+                 return AP = nP(sP.concat(gP(JP)), qS[68] + JP.length * qS[65]), jP(nP(SP.concat(AP), function(...PP) {
+                   if (PP[qS[0]] = qS[2], PP[qS[1]] === qS[66] + qS[67]) return PP[qS[4]] + PP[qS[3]]
+                 }(qS[66] + qS[67], qS[68], 256)))
+               }
```

#### 471. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4944-L4947` → after: `L4920-L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4920-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4920-L4929) · [Before (L4944-L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4944-L4947)

```diff
-                   function zx(...xx) {
-                     for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[10]] = ""), xx[Jb[26]] = Jb[6]; xx[Jb[26]] < xx[Jb[6]].length * Jb[80]; xx[Jb[26]] += Jb[65]) xx[Jb[10]] += String.fromCharCode(xx[Jb[6]][xx[Jb[26]] >> Jb[52]] >>> Jb[30] - xx[Jb[26]] % Jb[80] & Jb[77]);
-                     return xx[Jb[10]]
-                   }
+               function GP(JP) {
+                 var RP, AP, fP, sP;
+                 try {
+                   PP[-qS[69]]
+                 } catch (SP) {
+                   PP[-qS[69]] = qS[1]
+                 }
+                 for (dS(RP = PP[-qS[69]] ? qS[70] + "6789ABCDEF" : qS[70] + "6789abcdef", AP = "", fP = void 0), sP = qS[1]; sP < JP.length; sP++) dS(fP = JP.charCodeAt(sP), AP += RP.charAt(fP >>> qS[26] & qS[60]) + RP.charAt(fP & qS[60]));
+                 return AP
+               }
```

#### 472. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4949-L4951` → after: `L4931-L4941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4931-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4931-L4941) · [Before (L4949-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4949-L4951)

```diff
-                   function kx(...xx) {
-                     return xx[Jb[0]] = Jb[2], xx[Jb[6]] >>> xx[Jb[1]] | xx[Jb[6]] << Jb[80] - xx[Jb[1]]
-                   }
+               function lP(...JP) {
+                 JP[qS[0]] = qS[4];
+                 try {
+                   PP[qS[23]]
+                 } catch (RP) {
+                   PP[qS[23]] = ""
+                 }
+                 for (dS(JP[qS[73]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", JP[qS[3]] = "", JP[qS[29]] = JP[qS[1]].length), JP[qS[71]] = qS[1]; JP[qS[71]] < JP[qS[29]]; JP[qS[71]] += qS[2])
+                   for (JP[qS[24]] = JP[qS[1]].charCodeAt(JP[qS[71]]) << qS[64] | (JP[qS[71]] + qS[4] < JP[qS[29]] ? JP[qS[1]].charCodeAt(JP[qS[71]] + qS[4]) << qS[65] : qS[1]) | (JP[qS[71]] + qS[3] < JP[qS[29]] ? JP[qS[1]].charCodeAt(JP[qS[71]] + qS[3]) : qS[1]), JP[qS[72]] = qS[ … [truncated]
+                 return JP[qS[3]]
+               }
```

#### 473. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4953-L4955` → after: `L4943-L4953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4943-L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4943-L4953) · [Before (L4953-L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4953-L4955)

```diff
-                   function sx(...xx) {
-                     return xx[Jb[0]] = Jb[2], xx[Jb[6]] >>> xx[Jb[1]]
-                   }
+               function wP(...PP) {
+                 var JP, RP, AP, fP;
+                 for (dS(PP[qS[0]] = qS[3], PP[qS[21]] = PP[qS[4]].length, PP[qS[2]] = Array()), PP[qS[29]] = Array(Math.ceil(PP[qS[1]].length / qS[3])), JP = qS[1]; JP < PP[qS[29]].length; JP++) PP[qS[29]][JP] = PP[qS[1]].charCodeAt(JP * qS[3]) << qS[65] | PP[qS[1]].charCodeAt(JP … [truncated]
+                 for (; PP[qS[29]].length > qS[1];) {
+                   for (dS(fP = Array(), AP = qS[1]), JP = qS[1]; JP < PP[qS[29]].length; JP++) dS(AP = (AP << qS[64]) + PP[qS[29]][JP], RP = Math.floor(AP / PP[qS[21]]), AP -= RP * PP[qS[21]]), (fP.length > qS[1] || RP > qS[1]) && (fP[fP.length] = RP);
+                   dS(PP[qS[2]][PP[qS[2]].length] = AP, PP[qS[29]] = fP)
+                 }
+                 for (PP[-qS[74]] = "", JP = PP[qS[2]].length - qS[4]; JP >= qS[1]; JP--) PP[-qS[74]] += PP[qS[4]].charAt(PP[qS[2]][JP]);
+                 for (PP[qS[55]] = Math.ceil(PP[qS[1]].length * qS[65] / (Math.log(PP[qS[4]].length) / Math.log(qS[3]))), JP = PP[-qS[74]].length; JP < PP[qS[55]]; JP++) PP[-qS[74]] = PP[qS[4]][qS[1]] + PP[-qS[74]];
+                 return PP[-qS[74]]
+               }
```

#### 474. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4957-L4959` → after: `L4955-L4959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4955-L4959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4955-L4959) · [Before (L4957-L4959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4957-L4959)

```diff
-                   function ax(...xx) {
-                     return xx[Jb[0]] = Jb[5], xx[Jb[6]] & xx[Jb[1]] ^ ~xx[Jb[6]] & xx[Jb[2]]
-                   }
+               function IP(...PP) {
+                 var JP, RP;
+                 for (dS(PP[qS[0]] = qS[4], PP[qS[4]] = "", PP[-qS[75]] = -qS[4]); ++PP[-qS[75]] < PP[qS[1]].length;) dS(JP = PP[qS[1]].charCodeAt(PP[-qS[75]]), RP = PP[-qS[75]] + qS[4] < PP[qS[1]].length ? PP[qS[1]].charCodeAt(PP[-qS[75]] + qS[4]) : qS[1]), qS[44] <= JP && JP <=  … [truncated]
+                 return PP[qS[4]]
+               }
```

#### 475. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4961-L4963` → after: `L4961-L4965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4961-L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4961-L4965) · [Before (L4961-L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4961-L4963)

```diff
-                   function wx(...xx) {
-                     return xx[Jb[0]] = Jb[5], xx[Jb[6]] & xx[Jb[1]] ^ xx[Jb[6]] & xx[Jb[2]] ^ xx[Jb[1]] & xx[Jb[2]]
-                   }
+               function gP(...PP) {
+                 for (dS(PP[qS[0]] = qS[4], PP[qS[80]] = Array(PP[qS[1]].length >> qS[3])), PP[qS[3]] = qS[1]; PP[qS[3]] < PP[qS[80]].length; PP[qS[3]]++) PP[qS[80]][PP[qS[3]]] = qS[1];
+                 for (PP[qS[3]] = qS[1]; PP[qS[3]] < PP[qS[1]].length * qS[65]; PP[qS[3]] += qS[65]) PP[qS[80]][PP[qS[3]] >> qS[24]] |= (PP[qS[1]].charCodeAt(PP[qS[3]] / qS[65]) & qS[53]) << qS[81] - PP[qS[3]] % qS[83];
+                 return PP[qS[80]]
+               }
```

#### 476. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4965-L4967` → after: `L4967-L4970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4967-L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4967-L4970) · [Before (L4965-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4965-L4967)

```diff
-                   function Nx(...xx) {
-                     return xx[Jb[0]] = Jb[1], kx(xx[Jb[6]], Jb[2]) ^ kx(xx[Jb[6]], Jb[140]) ^ kx(xx[Jb[6]], 22)
-                   }
+               function jP(...PP) {
+                 for (dS(PP[qS[0]] = qS[4], PP[qS[21]] = ""), PP[-qS[82]] = qS[1]; PP[-qS[82]] < PP[qS[1]].length * qS[83]; PP[-qS[82]] += qS[65]) PP[qS[21]] += String.fromCharCode(PP[qS[1]][PP[-qS[82]] >> qS[24]] >>> qS[81] - PP[-qS[82]] % qS[83] & qS[53]);
+                 return PP[qS[21]]
+               }
```

#### 477. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4969-L4971` → after: `L4972-L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4972-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4972-L4974) · [Before (L4969-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4969-L4971)

```diff
-                   function lx(...xx) {
-                     return xx[Jb[0]] = Jb[1], kx(xx[Jb[6]], Jb[54]) ^ kx(xx[Jb[6]], Jb[61]) ^ kx(xx[Jb[6]], 25)
-                   }
+               function vP(...PP) {
+                 return PP[qS[0]] = qS[3], PP[qS[1]] >>> PP[qS[4]] | PP[qS[1]] << qS[83] - PP[qS[4]]
+               }
```

#### 478. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4973-L4975` → after: `L4976-L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4976-L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4976-L4978) · [Before (L4973-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4973-L4975)

```diff
-                   function Ix(...xx) {
-                     return xx[Jb[0]] = Jb[1], kx(xx[Jb[6]], Jb[55]) ^ kx(xx[Jb[6]], Jb[81]) ^ sx(xx[Jb[6]], Jb[5])
-                   }
+               function yP(...PP) {
+                 return PP[qS[0]] = qS[3], PP[qS[1]] >>> PP[qS[4]]
+               }
```

#### 479. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4977-L4979` → after: `L4980-L4982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4980-L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4980-L4982) · [Before (L4977-L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4977-L4979)

```diff
-                   function cx(...xx) {
-                     return xx[Jb[0]] = Jb[1], kx(xx[Jb[6]], 17) ^ kx(xx[Jb[6]], Jb[82]) ^ sx(xx[Jb[6]], Jb[63])
-                   }
+               function zP(...PP) {
+                 return PP[qS[0]] = qS[2], PP[qS[1]] & PP[qS[4]] ^ ~PP[qS[1]] & PP[qS[3]]
+               }
```

#### 480. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4981-L4988` → after: `L4984-L4986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4984-L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4984-L4986) · [Before (L4981-L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4981-L4988)

```diff
-                   function vx(...xx) {
-                     var gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, vx, Yx;
-                     for (Kb(xx[Jb[0]] = Jb[2], xx[Jb[10]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), xx[Jb[5]] = new Array(Jb[83])), Kb(xx[Jb[6]][xx[Jb[1]] >> Jb[52]] |= Jb[75] << Jb[30] - xx[Jb[1]] % Jb[80], xx[ … [truncated]
-                       for (Kb(gx = xx[Jb[10]][Jb[6]], Zx = xx[Jb[10]][Jb[1]], Px = xx[Jb[10]][Jb[2]], Ux = xx[Jb[10]][Jb[5]], bx = xx[Jb[10]][Jb[22]], Fx = xx[Jb[10]][Jb[52]], fx = xx[Jb[10]][Jb[54]], zx = xx[Jb[10]][Jb[55]]), sx = Jb[6]; sx < Jb[83]; sx++) Kb(sx < Jb[66] ? xx[Jb … [truncated]
-                       Kb(xx[Jb[10]][Jb[6]] = dx(gx, xx[Jb[10]][Jb[6]]), xx[Jb[10]][Jb[1]] = dx(Zx, xx[Jb[10]][Jb[1]]), xx[Jb[10]][Jb[2]] = dx(Px, xx[Jb[10]][Jb[2]]), xx[Jb[10]][Jb[5]] = dx(Ux, xx[Jb[10]][Jb[5]]), xx[Jb[10]][Jb[22]] = dx(bx, xx[Jb[10]][Jb[22]]), xx[Jb[10]][Jb[52]] … [truncated]
-                     }
-                     return xx[Jb[10]]
-                   }
+               function pP(...PP) {
+                 return PP[qS[0]] = qS[2], PP[qS[1]] & PP[qS[4]] ^ PP[qS[1]] & PP[qS[3]] ^ PP[qS[4]] & PP[qS[3]]
+               }
```

#### 481. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4990-L5007` → after: `L4988-L4989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4988-L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4988-L4989) · [Before (L4990-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L4990-L5007)

```diff
-                   function dx(...xx) {
-                     return Kb(xx[Jb[0]] = Jb[2], xx[-Jb[85]] = (xx[Jb[6]] & Jb[84]) + (xx[Jb[1]] & Jb[84]), xx[Jb[86]] = (xx[Jb[6]] >> Jb[66]) + (xx[Jb[1]] >> Jb[66]) + (xx[-Jb[85]] >> Jb[66])), xx[Jb[86]] << Jb[66] | xx[-Jb[85]] & Jb[84]
-                   }
-                   return xx = "", px = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 6 … [truncated]
-                     hex: function(...xx) {
-                       return xx[Jb[0]] = Jb[1], bx(function(...xx) {
-                         return xx[Jb[0]] = Jb[1], zx(vx(fx(xx[Jb[6]]), xx[Jb[6]].length * Jb[65]))
-                       }(Fx(xx[Jb[6]])))
-                     },
-                     b64: Zx,
-                     any: Px,
-                     hex_hmac: function(...xx) {
-                       return xx[Jb[0]] = Jb[2], bx(Ux(Fx(xx[Jb[6]]), Fx(xx[Jb[1]])))
-                     },
-                     b64_hmac: Zx,
-                     any_hmac: Px
- ... (2 more removed lines; see GitHub link above)
+               function xP(PP) {
+                 return vP(PP, qS[3]) ^ vP(PP, qS[167]) ^ vP(PP, 22)
```

#### 482. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5009-L5010` → after: `L4991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4991) · [Before (L5009-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5009-L5010)

```diff
-               "kBTSHP" in Qb && Ux(), Cx = typeof px[Jb[1]] === Jb[129] ? px[Jb[1]] : -Jb[1]
-             } else {
+ 
```

#### 483. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5012-L5016` → after: `L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4993) · [Before (L5012-L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5012-L5016)

```diff
-                 Kb(xx[Jb[0]] = Jb[6], xx[Jb[87]] = function(...px) {
-                   return Kb(px[Jb[0]] = Jb[5], px[Jb[10]] = {}), px[Jb[2]].length !== px[Jb[6]].length + px[Jb[1]].length ? Jb[24] : xx[Jb[1]](px[Jb[6]], px[Jb[1]], px[Jb[2]], Jb[6], Jb[6], Jb[6], px[Jb[10]])
-                 }, xx[Jb[1]] = function(...px) {
-                   return Kb(px[Jb[0]] = Jb[55], px[Jb[10]] = Jb[24]), px[Jb[52]] >= px[Jb[2]].length ? Jb[12] : px[Jb[54]]["" + px[Jb[5]] + px[Jb[22]] + px[Jb[52]]] !== Jb[3] ? px[Jb[54]]["" + px[Jb[5]] + px[Jb[22]] + px[Jb[52]]] : (px[Jb[2]][px[Jb[52]]] === px[Jb[6]][px[Jb[5]]]  … [truncated]
-                 }, console.log(xx[Jb[87]]))
+                 return PP[qS[0]] = qS[4], vP(PP[qS[1]], qS[46]) ^ vP(PP[qS[1]], qS[164]) ^ vP(PP[qS[1]], 25)
```

#### 484. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5018-L5023` → after: `L4995-L5028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4995-L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L4995-L5028) · [Before (L5018-L5023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5018-L5023)

```diff
-               "s3UZoiD" in Qb && bx(), Hx = Jb[12]
-             }
-             return
-           }
-           const gx = Tx[px[Jb[6]]];
-           if (!px[Jb[1]]) {
+ 
+               function HP(...PP) {
+                 return PP[qS[0]] = qS[4], vP(PP[qS[1]], qS[25]) ^ vP(PP[qS[1]], qS[62]) ^ yP(PP[qS[1]], qS[2])
+               }
+ 
+               function ZP(...PP) {
+                 return PP[qS[0]] = qS[4], vP(PP[qS[1]], 17) ^ vP(PP[qS[1]], qS[84]) ^ yP(PP[qS[1]], qS[43])
+               }
+ 
+               function nP(...JP) {
+                 var RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP;
+                 for (dS(JP[qS[0]] = qS[3], JP[-qS[86]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), JP[qS[2]] = new Array(qS[85])), dS(JP[qS[1]][JP[qS[4]] >> qS[24]] |= qS[49] << qS[81] - JP[qS[4]] % qS[83], JP[qS[ … [truncated]
+                   for (dS(RP = JP[-qS[86]][qS[1]], AP = JP[-qS[86]][qS[4]], fP = JP[-qS[86]][qS[3]], sP = JP[-qS[86]][qS[2]], SP = JP[-qS[86]][qS[26]], GP = JP[-qS[86]][qS[24]], lP = JP[-qS[86]][qS[46]], wP = JP[-qS[86]][qS[25]]), gP = qS[1]; gP < qS[85]; gP++) dS(JP[qS[2]][gP] = … [truncated]
+                   dS(JP[-qS[86]][qS[1]] = DP(RP, JP[-qS[86]][qS[1]]), JP[-qS[86]][qS[4]] = DP(AP, JP[-qS[86]][qS[4]]), JP[-qS[86]][qS[3]] = DP(fP, JP[-qS[86]][qS[3]]), JP[-qS[86]][qS[2]] = DP(sP, JP[-qS[86]][qS[2]]), JP[-qS[86]][qS[26]] = DP(SP, JP[-qS[86]][qS[26]]), JP[-qS[86]][ … [truncated]
+                 }
+                 return JP[-qS[86]]
+ ... (18 more added lines; see GitHub link above)
```

#### 485. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5025-L5036` → after: `L5030-L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5030-L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5030-L5034) · [Before (L5025-L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5025-L5036)

```diff
-               Kb(xx[Jb[0]] = Jb[6], xx[-Jb[91]] = function(...px) {
-                 return px[Jb[0]] = Jb[2], xx[-Jb[88]]({}, px[Jb[6]], px[Jb[1]])
-               }, xx[-Jb[88]] = function(...px) {
-                 if (Kb(px[Jb[0]] = Jb[5], px[Jb[90]] = {}), px[Jb[6]][px[Jb[1]] + px[Jb[2]]] !== Jb[3]) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]];
-                 if (px[Jb[1]] === px[Jb[2]]) return Jb[12];
-                 for (px[Jb[89]] = Jb[6]; px[Jb[89]] < px[Jb[1]].length; px[Jb[89]]++) px[Jb[90]][px[Jb[1]][px[Jb[89]]]] === Jb[3] && (px[Jb[90]][px[Jb[1]][px[Jb[89]]]] = Jb[6]), px[Jb[90]][px[Jb[2]][px[Jb[89]]]] === Jb[3] && (px[Jb[90]][px[Jb[2]][px[Jb[89]]]] = Jb[6]), Kb(px[Jb[9 … [truncated]
-                 for (px[Jb[52]] in px[Jb[90]])
-                   if (px[Jb[90]][px[Jb[52]]] !== Jb[6]) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[24], Jb[24];
-                 for (px[Jb[54]] = Jb[1]; px[Jb[54]] < px[Jb[1]].length; px[Jb[54]]++)
-                   if (xx[-Jb[88]](px[Jb[6]], px[Jb[1]].substr(Jb[6], px[Jb[54]]), px[Jb[2]].substr(Jb[6], px[Jb[54]])) && xx[-Jb[88]](px[Jb[6]], px[Jb[1]].substr(px[Jb[54]]), px[Jb[2]].substr(px[Jb[54]])) || xx[-Jb[88]](px[Jb[6]], px[Jb[1]].substr(Jb[6], px[Jb[54]]), px[Jb[2]].su … [truncated]
-                 return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[24], Jb[24]
-               }, console.log(xx[-Jb[91]]))
+               dS(PP[qS[0]] = qS[1], PP[qS[47]] = function(...PP) {
+                 for (dS(PP[qS[0]] = qS[4], PP[qS[4]] = PP[qS[1]].length, PP[qS[23]] = [], PP[qS[90]] = qS[1]), PP[-qS[89]] = qS[1]; PP[-qS[89]] < PP[qS[4]]; PP[-qS[89]]++) PP[qS[23]].push(PP[-qS[89]] !== qS[1] && PP[qS[1]][PP[-qS[89]]] > PP[qS[1]][PP[-qS[89]] - qS[4]] ? PP[qS[23] … [truncated]
+                 for (PP[qS[24]] = PP[qS[4]] - qS[4]; PP[qS[24]] >= qS[1]; PP[qS[24]]--) PP[qS[24]] !== PP[qS[4]] - qS[4] && PP[qS[1]][PP[qS[24]]] > PP[qS[1]][PP[qS[24]] + qS[4]] && (PP[qS[23]][PP[qS[24]]] = Math.max(PP[qS[23]][PP[qS[24]]], PP[qS[23]][PP[qS[24]] + qS[4]] + qS[4])) … [truncated]
+                 return PP[qS[90]]
+               }, console.log(PP[qS[47]]))
```

#### 486. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5038` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5036) · [Before (L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5038)

```diff
-             return "RMX3r8G" in Qb && Fx(), void(gx && (Bx = Jb[12]))
+             return "cntOja" in eS && JP(), qS[5]
```

#### 487. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5040-L5043` → after: `L5038-L5060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5038-L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5038-L5060) · [Before (L5040-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5040-L5043)

```diff
-           if (px[Jb[6]] !== Lx) return void(Tx[px[Jb[6]]] = px[Jb[1]]);
-           Tx[px[Jb[6]]] = Jb[12];
-           const Zx = typeof px[Jb[1]] === Jb[43] ? px[Jb[1]] : "" + px[Jb[1]];
-           if (Jx[Zx]) {
+         },
+         aP = (0, Ps[qS[8]])("a29qbzYzb25i"),
+         YP = (0, Ps[qS[91]])(qS[7]);
+       let iP = qS[7],
+         WP = qS[5],
+         mP = qS[5];
+       const OP = (0, Ps[qS[91]])(qS[7]);
+       let rP = qS[1];
+       const XP = (0, Ps[qS[91]])(qS[7]);
+       let oP = qS[1];
+       const NP = (0, Ps[qS[91]])(qS[7]);
+       let cP = qS[5],
+         FP = qS[5];
+       const kP = (...JP) => {
+           if (JP[qS[0]] = qS[3], JP[qS[1]] === PP) return void(iP === qS[7] ? iP = typeof JP[qS[4]] === qS[158] ? JP[qS[4]] : -qS[4] : WP = qS[16]);
+           const RP = YP[JP[qS[1]]];
+ ... (7 more added lines; see GitHub link above)
```

#### 488. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5045-L5049` → after: `L5062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5062) · [Before (L5045-L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5045-L5049)

```diff
-               Kb(xx[Jb[0]] = Jb[6], xx[Jb[92]] = function(...xx) {
-                 for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[1]] = xx[Jb[6]].length, xx[Jb[26]] = [], xx[Jb[5]] = Jb[6]), xx[Jb[39]] = Jb[6]; xx[Jb[39]] < xx[Jb[1]]; xx[Jb[39]]++) xx[Jb[26]].push(xx[Jb[39]] !== Jb[6] && xx[Jb[6]][xx[Jb[39]]] > xx[Jb[6]][xx[Jb[39]] - Jb[1]] ? xx[Jb[26]][xx[Jb … [truncated]
-                 for (xx[Jb[29]] = xx[Jb[1]] - Jb[1]; xx[Jb[29]] >= Jb[6]; xx[Jb[29]]--) xx[Jb[29]] !== xx[Jb[1]] - Jb[1] && xx[Jb[6]][xx[Jb[29]]] > xx[Jb[6]][xx[Jb[29]] + Jb[1]] && (xx[Jb[26]][xx[Jb[29]]] = Math.max(xx[Jb[26]][xx[Jb[29]]], xx[Jb[26]][xx[Jb[29]] + Jb[1]] + Jb[1])) … [truncated]
-                 return xx[Jb[5]]
-               }, console.log(xx[Jb[92]]))
+               PP[qS[0]] = qS[1]
```

#### 489. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5051` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5064) · [Before (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5051)

```diff
-             "gPYsPh" in Qb && fx()
+             "fgVVfM" in eS && fP(), rP < 8 ? dS(NP[AP] = qS[16], OP[rP++] = AP, cP ||= (0, DS[qS[98]])(AP)) : !cP && (0, DS[qS[98]])(AP) && dS(NP[AP] = qS[16], OP[8 - qS[4]] = AP, cP = qS[16])
```

#### 490. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5053-L5057` → after: `L5066-L5067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5066-L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5066-L5067) · [Before (L5053-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5053-L5057)

```diff
-             if ((Jb[6], vb[Jb[93]])(Zx)) {
-               function zx(...xx) {
-                 xx[Jb[0]] = Jb[6]
-               }
-               return "CYSdKq" + Jb[109] in Qb && zx(), void(Kx = Jb[12])
+             function sP(...PP) {
+               PP[qS[0]] = qS[1]
```

#### 491. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5059-L5072` → after: `L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5069) · [Before (L5059-L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5059-L5072)

```diff
-             if ((Jb[6], vb.y)(Zx))
-               if (Xx < 8) {
-                 function kx(...xx) {
-                   Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = function(...xx) {
-                     for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[10]] = Jb[6], xx[Jb[2]] = {}, xx[Jb[5]] = Jb[6], xx[-Jb[104]] = Jb[6], xx[Jb[29]] = Jb[6], xx[-Jb[103]] = xx[Jb[6]].length), xx[Jb[55]] = Jb[6]; xx[Jb[55]] < xx[-Jb[103]]; xx[Jb[55]]++) {
-                       for (Kb(xx[Jb[2]] = {}, xx[Jb[5]] = Jb[6], xx[-Jb[104]] = Jb[1]), xx[Jb[49]] = xx[Jb[55]] + Jb[1]; xx[Jb[49]] < xx[-Jb[103]]; xx[Jb[49]]++) xx[Jb[6]][xx[Jb[55]]].x !== xx[Jb[6]][xx[Jb[49]]].x || xx[Jb[6]][xx[Jb[55]]].y !== xx[Jb[6]][xx[Jb[49]]].y ? (xx[Jb[6] … [truncated]
-                       Kb(xx[Jb[5]] += xx[-Jb[104]], xx[Jb[10]] = Math.max(xx[Jb[10]], xx[Jb[5]]))
-                     }
-                     return xx[Jb[10]]
-                   }, console.log(xx[Jb[10]]))
-                 }
-                 "RkLDND" + Jb[134] in Qb && kx(), Kb(Jx[Zx] = Jb[12], ex[Xx++] = Zx, Qx ||= (Jb[6], vb[Jb[105]])(Zx))
-               } else !Qx && (Jb[6], vb[Jb[105]])(Zx) && Kb(Jx[Zx] = Jb[12], ex[8 - Jb[1]] = Zx, Qx = Jb[12]);
-             else Dx < 4 && Kb(Jx[Zx] = Jb[12], yx[Dx++] = Zx)
+             "s_od6r" + qS[99] in eS && sP(), oP < 4 && dS(NP[AP] = qS[16], XP[oP++] = AP)
```

#### 492. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5075` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5072) · [Before (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5075)

```diff
-         tx = (Jb[6], Yb[Jb[37]])(xx),
+         qP = (0, hS[qS[55]])(PP),
```

#### 493. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5080` → after: `L5084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5084) · [Before (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5080)

```diff
-             return Jb[3]
+             return qS[6]
```

#### 494. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5083-L5085` → after: `L5087-L5099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5087-L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5087-L5099) · [Before (L5083-L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5083-L5085)

```diff
-       if (ox((() => {
-           Px[xx] = Wx
-         })), typeof Ox === Jb[106] + Jb[107]) {
+       if (hP(((...JP) => {
+           JP[qS[0]] = qS[1], "RtSljM" + qS[134] in eS && function(...PP) {
+             dS(PP[qS[0]] = qS[1], PP[qS[23]] = function(JP, RP) {
+               var AP, fP = [];
+               return dS(AP = JP.length, JP.sort(((PP, JP) => PP - JP)), PP[qS[100]](fP, [], qS[1], AP, JP, RP)), fP
+             }, PP[qS[100]] = function(...JP) {
+               if (dS(JP[qS[0]] = qS[46], JP[qS[102]] = qS[7]), !(JP[qS[24]] < qS[1])) {
+                 if (JP[qS[24]] === qS[1]) return JP[qS[1]].push(JP[qS[4]]);
+                 for (JP[qS[101]] = JP[qS[3]]; JP[qS[101]] < JP[qS[2]] && !(JP[qS[26]][JP[qS[101]]] > JP[qS[24]]); JP[qS[101]]++) JP[qS[101]] > JP[qS[3]] && JP[qS[26]][JP[qS[101]]] === JP[qS[26]][JP[qS[101]] - qS[4]] || dS(JP[qS[102]] = Array.from(JP[qS[4]]), JP[qS[102]].push(JP[q … [truncated]
+               }
+             }, console.log(PP[qS[23]]))
+           }(), fP[PP] = kP
+         })), typeof eP === qS[103] + qS[104]) {
```

#### 495. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5087-L5088` → after: `L5101-L5111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5101-L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5101-L5111) · [Before (L5087-L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5087-L5088)

```diff
-         ox((() => {
-           xx(Wx)
+         hP(((...JP) => {
+           JP[qS[0]] = qS[1], "MGTDQfz" in eS && (module.exports = async (PP = () => {
+             throw new Error("No redacted path provided")
+           }) => {
+             const JP = new Set(process.argv.slice(qS[3]));
+             if (!JP.has("--version")) {
+               if (JP.size !== qS[4]) return qS[5];
+               if (!JP.has("-v")) return qS[5]
+             }
+             return await (async () => void 0 === await PP() ? " (local)" : "")(), qS[16]
+           }), PP(kP)
```

#### 496. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5093-L5094` → after: `L5116-L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5116-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5116-L5140) · [Before (L5093-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5093-L5094)

```diff
-         ox((() => {
-           for (const gx in px)(Jb[6], RP[Jb[108]])(RP[Jb[109]], px, [gx]) && gx !== xx && Wx(gx, px[gx])
+         hP(((...RP) => {
+           RP[qS[0]] = qS[1], "iMZpuV" + qS[105] in eS && function(...PP) {
+             PP[qS[0]] = qS[1];
+             const JP = require("path"),
+               {
+                 version: RP
+               } = require("../../package"),
+               {
+                 version: AP
+               } = require("@redacted/enterprise-plugin/package"),
+               {
+                 version: fP
+               } = require("@redacted/components/package"),
+               {
+                 sdkVersion: sP
+               } = require("@redacted/enterprise-plugin");
+ ... (9 more added lines; see GitHub link above)
```

#### 497. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5097-L5101` → after: `L5143-L5209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5143-L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5143-L5209) · [Before (L5097-L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5097-L5101)

```diff
-       const Vx = tx ? Jb[2] : Jb[1];
-       let Mx = Jb[24];
-       const Gx = (...px) => (px[Jb[0]] = Jb[6], Hx ? Jb[12] : (Kb(px[-Jb[87]] = Jb[24], Mx = !ox((() => {
-           px[-Jb[87]] = Px[xx] !== Wx
-         }))), px[-Jb[87]])),
+       const dP = qP ? qS[3] : qS[4];
+       let KP = qS[5];
+       const BP = () => {
+           if ("_9_0tjE" in eS && function(...PP) {
+               dS(PP[qS[0]] = qS[1], PP[qS[21]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", PP[qS[4]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", PP[qS[110]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-1 … [truncated]
+             }(), WP) {
+             function RP() {
+               ! function(...PP) {
+                 function JP(PP) {
+                   var JP, RP, AP, fP, sP = [];
+                   for (dS(JP = qS[1], RP = PP.length, AP = void 0, fP = void 0); JP < RP;) dS(AP = PP.charCodeAt(JP++), AP >= qS[44] && AP <= qS[76] && JP < RP ? ((fP = PP.charCodeAt(JP++)) & qS[111]) == qS[45] ? sP.push(((AP & qS[38]) << qS[43]) + (fP & qS[38]) + qS[41]) : (sP.p … [truncated]
+                   return sP
+                 }
+ 
+                 function RP(...PP) {
+                   if (PP[qS[0]] = qS[4], PP[qS[1]] >= qS[44] && PP[qS[1]] <= qS[77]) throw Error(qS[112] + qS[113] + qS[114] + PP[qS[1]].toString(qS[64]).toUpperCase() + (qS[115] + qS[116] + qS[117] + qS[118]))
+ ... (51 more added lines; see GitHub link above)
```

#### 498. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5103-L5105` → after: `L5211-L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5211-L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5211-L5223) · [Before (L5103-L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5103-L5105)

```diff
-           px[Jb[0]] = Jb[6];
-           const gx = (Jb[6], RP.L)(Px, xx);
-           return (gx === Jb[4] || gx === void Jb[6] ? void Jb[6] : gx.configurable) !== Jb[24] || typeof gx[Jb[131]] !== Jb[106] + Jb[107] || Cx !== Vx
+           JP[qS[0]] = qS[1], "QMlBx0" + qS[134] in eS && function(...PP) {
+             dS(PP[qS[0]] = qS[1], PP[-qS[102]] = function(JP, RP) {
+               var AP, fP = [];
+               return dS(AP = JP.length, JP.sort(((PP, JP) => PP - JP)), PP[qS[29]](fP, [], qS[1], AP, JP, RP)), fP
+             }, PP[qS[29]] = function(...JP) {
+               if (dS(JP[qS[0]] = qS[46], JP[qS[21]] = qS[7]), !(JP[qS[24]] < qS[1])) {
+                 if (JP[qS[24]] === qS[1]) return JP[qS[1]].push(JP[qS[4]]);
+                 for (JP[qS[25]] = JP[qS[3]]; JP[qS[25]] < JP[qS[2]] && !(JP[qS[26]][JP[qS[25]]] > JP[qS[24]]); JP[qS[25]]++) JP[qS[25]] > JP[qS[3]] && JP[qS[26]][JP[qS[25]]] === JP[qS[26]][JP[qS[25]] - qS[4]] || dS(JP[qS[21]] = Array.from(JP[qS[4]]), JP[qS[21]].push(JP[qS[26]][JP … [truncated]
+               }
+             }, console.log(PP[-qS[102]]))
+           }();
+           const RP = (0, Ps[qS[135]])(fP, PP);
+           return (RP === qS[7] || void 0 === RP ? void 0 : RP.configurable) !== qS[5] || typeof RP[qS[160]] !== qS[103] + qS[104] || iP !== dP
```

#### 499. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5110` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5228) · [Before (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5110)

```diff
-             return navigator[Jb[126] + "tSub"]
+             return navigator[qS[155] + "tSub"]
```

#### 500. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5117-L5121` → after: `L5235-L5239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5235-L5239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5235-L5239) · [Before (L5117-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5117-L5121)

```diff
-         Ex = mx === Jb[4] ? ((...xx) => {
-           xx[Jb[0]] = Jb[6];
-           const px = Jb[27];
-           Kb(xx[Jb[110]] = Jb[24], xx[Jb[21]] = px - Jb[1]);
-           const gx = TextDecoder[Jb[111] + Jb[112]][Jb[113]],
+         bP = tP === qS[7] ? ((...PP) => {
+           PP[qS[0]] = qS[1];
+           const JP = qS[12];
+           dS(PP[qS[137]] = qS[5], PP[-qS[136]] = JP - qS[4]);
+           const RP = TextDecoder[qS[138] + qS[139]][qS[140]],
```

#### 501. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5123-L5125` → after: `L5241-L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5241-L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5241-L5243) · [Before (L5123-L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5123-L5125)

```diff
-               xx[Jb[21]]++, xx[Jb[21]] === px && (Tb((() => wx(Jb[24], Jb[12]))) && (xx[Jb[110]] = Jb[12]), xx[Jb[21]] = Jb[6]);
-               for (var Zx = arguments[Jb[0]], Px = new Array(Zx), Ux = Jb[6]; Ux < Zx; Ux++) Px[Ux] = arguments[Ux];
-               return (Jb[6], RP[Jb[108]])(gx, this, Px)
+               PP[-qS[136]]++, PP[-qS[136]] === JP && (OS((() => vP(qS[5], qS[16]))) && (PP[qS[137]] = qS[16]), PP[-qS[136]] = qS[1]);
+               for (var AP = arguments[qS[0]], fP = new Array(AP), sP = qS[1]; sP < AP; sP++) fP[sP] = arguments[sP];
+               return (0, Ps[qS[106]])(RP, this, fP)
```

#### 502. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5128-L5140` → after: `L5246-L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5246-L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5246-L5258) · [Before (L5128-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5128-L5140)

```diff
-             TextDecoder[Jb[111] + Jb[112]][Jb[113]] = Zx
-           })), () => xx[Jb[110]] ? Jb[2] : Hb((() => TextDecoder[Jb[111] + Jb[112]][Jb[113]] !== Zx ? Jb[54] : Jb[6]))
-         })() : () => Hb((() => mx[Jb[124] + Jb[125]]())),
-         jx = (Jb[6], Zg.l)(),
-         Rx = (Jb[6], RP[Jb[59]])(Jb[4]),
-         Ax = (Jb[6], RP[Jb[59]])(Jb[4]);
-       let xp = Jb[6],
-         pp = Jb[6],
-         gp = Jb[6];
-       const Zp = (Jb[6], RP[Jb[59]])(Jb[4]),
-         Pp = (Jb[6], RP[Jb[59]])(Jb[4]);
-       let Up = Jb[4],
-         bp = (Jb[6], RP[Jb[59]])(Jb[4]);
+             TextDecoder[qS[138] + qS[139]][qS[140]] = AP
+           })), () => PP[qS[137]] ? qS[3] : XS((() => TextDecoder[qS[138] + qS[139]][qS[140]] !== AP ? qS[46] : qS[1]))
+         })() : () => XS((() => tP[qS[153] + qS[154]]())),
+         VP = (0, RR[qS[144]])(),
+         EP = (0, Ps[qS[91]])(qS[7]),
+         uP = (0, Ps[qS[91]])(qS[7]);
+       let PJ = qS[1],
+         JJ = qS[1],
+         RJ = qS[1];
+       const AJ = (0, Ps[qS[91]])(qS[7]),
+         fJ = (0, Ps[qS[91]])(qS[7]);
+       let sJ = qS[7],
+         SJ = (0, Ps[qS[91]])(qS[7]);
```

#### 503. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5142` → after: `L5260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5260) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5142)

```diff
-           Kb(xx[Jb[0]] = Jb[2], Rx[xp] = xx[Jb[6]], Ax[xp] = xx[Jb[1]], xp++)
+           dS(PP[qS[0]] = qS[3], EP[PJ] = PP[qS[1]], uP[PJ] = PP[qS[4]], PJ++)
```

#### 504. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5144-L5146` → after: `L5262-L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5262-L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5262-L5264) · [Before (L5144-L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5144-L5146)

```diff
-         fp = (...xx) => (Kb(xx[Jb[0]] = Jb[1], xx[Jb[114]] = Jb[3]), (xx[Jb[114]] = (Ax[xx[Jb[6]]] ? Pp : Zp)[Rx[xx[Jb[6]]]]) !== Jb[4] && xx[Jb[114]] !== void Jb[6] ? xx[Jb[114]] : -Jb[1]),
-         zp = (Jb[6], RP[Jb[7]])("d2lvNjQz"),
-         kp = (Jb[6], RP[Jb[7]])("amtsa2plZndu"),
+         lJ = (...PP) => (dS(PP[qS[0]] = qS[4], PP[qS[21]] = qS[6]), (PP[qS[21]] = (uP[PP[qS[1]]] ? fJ : AJ)[EP[PP[qS[1]]]]) !== qS[7] && void 0 !== PP[qS[21]] ? PP[qS[21]] : -qS[4]),
+         wJ = (0, Ps[qS[8]])("d2lvNjQz"),
+         IJ = (0, Ps[qS[8]])("amtsa2plZndu"),
```

#### 505. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5148-L5150` → after: `L5266-L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5266-L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5266-L5268) · [Before (L5148-L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5148-L5150)

```diff
-           [(Jb[6], RP[Jb[7]])("aW9qZndlODNq"), "2"],
-           [(Jb[6], RP[Jb[7]])("a3Bq"), "4"],
-           [(Jb[6], RP[Jb[7]])("dXJocmZm"), "5"]
+           [(0, Ps[qS[8]])("aW9qZndlODNq"), "2"],
+           [(0, Ps[qS[8]])("a3Bq"), qS[141]],
+           [(0, Ps[qS[8]])("dXJocmZm"), qS[99]]
```

#### 506. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5153-L5154` → after: `L5271-L5272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5271-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5271-L5272) · [Before (L5153-L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5153-L5154)

```diff
-           [(Jb[6], RP[Jb[7]])(Jb[116] + Jb[115]), Jb[59]],
-           [(Jb[6], RP[Jb[7]])(Jb[116] + "w="), Jb[133]]
+           [(0, Ps[qS[8]])(qS[143] + qS[142]), qS[172]],
+           [(0, Ps[qS[8]])(qS[143] + "w="), qS[144]]
```

#### 507. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5156-L5158` → after: `L5274-L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5274-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5274-L5276) · [Before (L5156-L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5156-L5158)

```diff
-         wp = (Jb[6], RP[Jb[7]])("eTR5bnM="),
-         Np = (Jb[6], RP[Jb[7]])("aHRleWpldA=="),
-         lp = (Jb[6], RP[Jb[7]])("c2RmbGpneGxmY2pr"),
+         vJ = (0, Ps[qS[8]])("eTR5bnM="),
+         yJ = (0, Ps[qS[8]])("aHRleWpldA=="),
+         zJ = (0, Ps[qS[8]])("c2RmbGpneGxmY2pr"),
```

#### 508. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5160-L5164` → after: `L5278-L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5278-L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5278-L5282) · [Before (L5160-L5164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5160-L5164)

```diff
-           [(Jb[6], RP[Jb[7]])("a3NhZmR1"), Jb[117]],
-           [(Jb[6], RP[Jb[7]])("ZGZnYWFzZGFz"), Jb[119]],
-           [lp, Jb[7]],
-           [(Jb[6], RP[Jb[7]])("bGFzZWRraGFz"), Jb[93]],
-           [(Jb[6], RP[Jb[7]])("cW16ZjhrM24="), Jb[10]]
+           [(0, Ps[qS[8]])("a3NhZmR1"), qS[106]],
+           [(0, Ps[qS[8]])("ZGZnYWFzZGFz"), qS[91]],
+           [zJ, qS[145]],
+           [(0, Ps[qS[8]])("bGFzZWRraGFz"), qS[146]],
+           [(0, Ps[qS[8]])("cW16ZjhrM24="), qS[21]]
```

#### 509. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5167-L5169` → after: `L5285-L5287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5285-L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5285-L5287) · [Before (L5167-L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5167-L5169)

```diff
-           [wp, Jb[132]],
-           [Np, Jb[105]],
-           [(Jb[6], RP[Jb[7]])("bmI3ZnEy"), Jb[26]]
+           [vJ, qS[8]],
+           [yJ, qS[98]],
+           [(0, Ps[qS[8]])("bmI3ZnEy"), qS[23]]
```

#### 510. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5171-L5172` → after: `L5289-L5290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5289-L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5289-L5290) · [Before (L5171-L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5171-L5172)

```diff
-         vp = (Jb[6], RP[Jb[7]])("bGtxM20="),
-         dp = (Jb[6], RP[Jb[7]])("bWtxN3" + Jb[115]),
+         LJ = (0, Ps[qS[8]])("bGtxM20="),
+         HJ = (0, Ps[qS[8]])("bWtxN3" + qS[142]),
```

#### 511. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5175` → after: `L5293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5293) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5175)

```diff
-           xx[Jb[0]] = Jb[6];
+           PP[qS[0]] = qS[1];
```

#### 512. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5177` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5295) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5177)

```diff
-             return xx[Jb[26]] = Jb[3], (xx[Jb[26]] = Px[(Jb[6], RP[Jb[7]])("V2ViU29ja2V0")]) === Jb[4] || xx[Jb[26]] === void Jb[6] ? void Jb[6] : xx[Jb[26]][Jb[111] + Jb[112]]
+             return PP[qS[23]] = qS[6], (PP[qS[23]] = fP[(0, Ps[qS[8]])("V2ViU29ja2V0")]) === qS[7] || void 0 === PP[qS[23]] ? void 0 : PP[qS[23]][qS[138] + qS[139]]
```

#### 513. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5179` → after: `L5297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5297) · [Before (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5179)

```diff
-             return Jb[3]
+             return qS[6]
```

#### 514. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5182-L5184` → after: `L5300-L5302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5300-L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5300-L5302) · [Before (L5182-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5182-L5184)

```diff
-         hp = ["send", "close", "addEventListener", "removeEventListener", Jb[121] + Jb[120] + Jb[7]],
-         np = ["onmessage", "onopen", "onclos" + Jb[29], "onerro" + Jb[117]];
-       let op = Jb[24];
+         DJ = ["send", "close", "addEventListener", "removeEventListener", qS[150] + qS[149] + qS[145]],
+         TJ = ["onmessage", "onopen", "onclos" + qS[55], "onerro" + qS[106]];
+       let hJ = qS[5];
```

#### 515. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5186` → after: `L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5304) · [Before (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5186)

```diff
-           xx[Jb[0]] = Jb[6];
+           PP[qS[0]] = qS[1];
```

#### 516. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5188-L5194` → after: `L5306-L5312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5306-L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5306-L5312) · [Before (L5188-L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5188-L5194)

```diff
-           gx === Jb[4] || op || (op = Yx((() => {
-             if (qp !== Jb[3] && (Jb[6], RP.N)(gx) !== qp) return Jb[12];
-             for (let xx = Jb[6]; xx < hp[Jb[0]]; xx++)
-               if ((Jb[6], RP[Jb[108]])(RP[Jb[109]], gx, [hp[xx]])) return Jb[12];
-             for (let xx = Jb[6]; xx < np[Jb[0]]; xx++)
-               if (gx[np[xx]] !== Jb[4] && gx[np[xx]] !== Jb[3]) return Jb[12];
-             return Jb[24]
+           RP === qS[7] || hJ || (hJ = ZP((() => {
+             if (nJ !== qS[6] && (0, Ps.P)(RP) !== nJ) return qS[16];
+             for (let PP = qS[1]; PP < DJ[qS[0]]; PP++)
+               if ((0, Ps[qS[106]])(Ps[qS[147]], RP, [DJ[PP]])) return qS[16];
+             for (let PP = qS[1]; PP < TJ[qS[0]]; PP++)
+               if (RP[TJ[PP]] !== qS[7] && RP[TJ[PP]] !== qS[6]) return qS[16];
+             return qS[5]
```

#### 517. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5197-L5201` → after: `L5315-L5319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5315-L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5315-L5319) · [Before (L5197-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5197-L5201)

```diff
-         Tp = (Jb[6], RP[Jb[7]])("RXZlbnQ=");
-       let Cp = tg[Jb[118]][Jb[139]],
-         Hp = Jb[6];
-       const Bp = () => Hp++ === Jb[52] ? (Hp = Jb[6], wx(Jb[24]) ? tg[Jb[39]].CheckFuncHit : Jb[6]) : Jb[6],
-         ep = (Jb[6], RP[Jb[59]])(Jb[4]),
+         YJ = (0, Ps[qS[8]])("RXZlbnQ=");
+       let iJ = kR[qS[148]][qS[163]],
+         WJ = qS[1];
+       const mJ = () => WJ++ === qS[24] ? (WJ = qS[1], vP(qS[5]) ? kR[qS[29]].CheckFuncHit : qS[1]) : qS[1],
+         OJ = (0, Ps[qS[91]])(qS[7]),
```

#### 518. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5203-L5205` → after: `L5321-L5323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5321-L5323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5321-L5323) · [Before (L5203-L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5203-L5205)

```diff
-       for (let fx = Jb[6]; fx < Xp; fx++) {
-         const xx = (Jb[6], RP[Jb[108]])(RP.ab, Zx, [fx]);
-         ep[fx] = xx >= Jb[64] && xx <= 122 ? xx : Jb[6]
+       for (let lP = qS[1]; lP < rJ; lP++) {
+         const PP = (0, Ps[qS[106]])(Ps.eb, AP, [lP]);
+         OJ[lP] = PP >= 99 && PP <= 122 ? PP : qS[1]
```

#### 519. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5207-L5208` → after: `L5325-L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5325-L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5325-L5326) · [Before (L5207-L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5207-L5208)

```diff
-       const yp = (xx, px) => {
-           return typeof xx === Jb[106] + Jb[107] && (Jb[6], RP[Jb[108]])(RP.V, px, [(gx = xx, (0, RP.n)(RP.A, gx, []))]) !== Jb[4];
+       const XJ = (...PP) => {
+           return PP[qS[0]] = qS[3], typeof PP[qS[1]] === qS[103] + qS[104] && (0, Ps[qS[106]])(Ps.X, PP[qS[4]], [(JP = PP[qS[1]], (0, Ps.r)(Ps.G, JP, []))]) !== qS[7];
```

#### 520. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5214-L5216` → after: `L5332-L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5332-L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5332-L5334) · [Before (L5214-L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5214-L5216)

```diff
-           [Xb["Dispat" + Jb[120] + Jb[7]], () => !yp(EventTarget[Jb[111] + Jb[112]][Jb[121] + Jb[120] + Jb[7]], Dp)],
-           [Xb.PerformanceNow, () => !yp(performance[Jb[122]], Jp)],
-           [Xb.DateNow, () => !yp(Date[Jb[122]], Jp)]
+           [cS["Dispat" + qS[149] + qS[145]], () => !XJ(EventTarget[qS[138] + qS[139]][qS[150] + qS[149] + qS[145]], oJ)],
+           [cS.PerformanceNow, () => !XJ(performance[qS[151]], NJ)],
+           [cS.DateNow, () => !XJ(Date[qS[151]], NJ)]
```

#### 521. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5218-L5219` → after: `L5336-L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5336-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5336-L5337) · [Before (L5218-L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5218-L5219)

```diff
-         Kp = (Jb[6], RP[Jb[59]])(Jb[4]);
-       let tp = Jb[6];
+         FJ = (0, Ps[qS[91]])(qS[7]);
+       let qJ = qS[1];
```

#### 522. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5221-L5224` → after: `L5339-L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5339-L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5339-L5342) · [Before (L5221-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5221-L5224)

```diff
-         stackCheck: (...xx) => {
-           Kb(xx[Jb[0]] = Jb[6], xx[Jb[110]] = Jb[4]);
-           const px = Tb((() => (xx[Jb[110]] = ax(Jb[12]), xx[Jb[110]] !== Jb[4])));
-           return xx[Jb[110]] !== Jb[4] && Nx === Jb[4] && (Nx = (Jb[6], ob[Jb[105]])(xx[Jb[110]][Jb[44]], xx[Jb[110]][Jb[45]])), px
+         stackCheck: () => {
+           let PP = qS[7];
+           const JP = OS((() => (PP = jP(qS[16]), PP !== qS[7])));
+           return PP !== qS[7] && yP === qS[7] && (yP = (0, WS[qS[91]])(PP[qS[19]], PP[qS[20]])), JP
```

#### 523. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5226-L5227` → after: `L5344-L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5344-L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5344-L5345) · [Before (L5226-L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5226-L5227)

```diff
-         [Jb[124] + Jb[125]]: (...xx) => {
-           xx[Jb[0]] = Jb[6];
+         [qS[153] + qS[154]]: (...PP) => {
+           PP[qS[0]] = qS[1];
```

#### 524. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5229-L5232` → after: `L5347-L5350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5347-L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5347-L5350) · [Before (L5229-L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5229-L5232)

```diff
-           if (px === Jb[2]) return Jb[2];
-           if (Tx[zp]) return Jb[5];
-           const gx = Hb((() => Px[kp] ? Jb[22] : Jb[6]));
-           return gx !== Jb[6] ? gx === Jb[22] ? Jb[22] : Jb[6] : px === Cb ? Jb[6] : px === Jb[54] ? Jb[54] : (hx(), Zx = Function[Jb[111] + Jb[112]], Ux = Jb[130], bx = (...xx) => (xx[Jb[0]] = Jb[1], xx[Jb[6]].writable !== Jb[12]), Tb((() => {
+           if (JP === qS[3]) return qS[3];
+           if (YP[wJ]) return qS[2];
+           const RP = XS((() => fP[IJ] ? qS[26] : qS[1]));
+           return RP !== qS[1] ? RP === qS[26] ? qS[26] : qS[1] : JP === rS ? qS[1] : JP === qS[46] ? qS[46] : (DP(), AP = Function[qS[138] + qS[139]], sP = qS[159], SP = (...PP) => (PP[qS[0]] = qS[4], PP[qS[1]].writable !== qS[16]), OS((() => {
```

#### 525. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5235` → after: `L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5353) · [Before (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5235)

```diff
-           })) ? Jb[55] : Jb[6]);
+           })) ? qS[25] : qS[1]);
```

#### 526. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5239-L5240` → after: `L5357-L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5357-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5357-L5358) · [Before (L5239-L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5239-L5240)

```diff
-         [Jb[126] + "tSubChanged"]: (...xx) => {
-           if (xx[Jb[0]] = Jb[6], rx === ux || Mx) return Jb[24];
+         [qS[155] + "tSubChanged"]: (...PP) => {
+           if (PP[qS[0]] = qS[1], UP === CP || KP) return qS[5];
```

#### 527. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5244-L5246` → after: `L5362-L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5362-L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5362-L5364) · [Before (L5244-L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5244-L5246)

```diff
-         vk: (...xx) => {
-           Kb(xx[Jb[0]] = Jb[6], xx[Jb[123]] = Xp);
-           for (let px = Jb[6]; px < Qp[Jb[0]] + tp; px++) {
+         held: (...PP) => {
+           dS(PP[qS[0]] = qS[1], PP[-qS[152]] = rJ);
+           for (let JP = qS[1]; JP < cJ[qS[0]] + qJ; JP++) {
```

#### 528. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5248` → after: `L5366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5366) · [Before (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5248)

```diff
-             gx[Jb[6]] < xx[Jb[123]] && Yx(gx[Jb[1]]) && (xx[Jb[123]] = gx[Jb[6]])
+             RP[qS[1]] < PP[-qS[152]] && ZP(RP[qS[4]]) && (PP[-qS[152]] = RP[qS[1]])
```

#### 529. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5250` → after: `L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5368) · [Before (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5250)

```diff
-           return xx[Jb[123]] < Xp ? ep[xx[Jb[123]]] : Jb[6]
+           return PP[-qS[152]] < rJ ? OJ[PP[-qS[152]]] : qS[1]
```

#### 530. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5252-L5256` → after: `L5370-L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5370-L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5370-L5374) · [Before (L5252-L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5252-L5256)

```diff
-         Hk: () => jx ? Zg[Jb[7]] : Jb[65],
-         [Jb[127] + Jb[128] + "Subs"]: (...xx) => {
-           xx[Jb[0]] = Jb[6];
-           const px = fx[Jb[135]].FY[Jb[127] + Jb[128]];
-           return typeof px === Jb[129] && px > Jb[6] ? px > Jb[84] ? Jb[84] : px : Jb[6]
+         eG: () => VP ? RR[qS[146]] : qS[65],
+         [qS[156] + qS[157] + "Subs"]: (...PP) => {
+           PP[qS[0]] = qS[1];
+           const JP = lP[qS[162]].lL[qS[156] + qS[157]];
+           return typeof JP === qS[158] && JP > qS[1] ? JP > qS[78] ? qS[78] : JP : qS[1]
```

#### 531. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5258-L5265` → after: `L5376-L5383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5376-L5383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5376-L5383) · [Before (L5258-L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5258-L5265)

```diff
-         ["getCom" + Jb[145]]: (...xx) => {
-           Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = Jb[3], xp = Jb[6]);
-           for (let gx = Jb[6]; gx < Xx; gx++) Fp(ex[gx], Jb[12]);
-           for (let gx = Jb[6]; gx < sp[Jb[0]]; gx++) Tx[sp[gx][Jb[6]]] && Fp(sp[gx][Jb[1]], Jb[12]);
-           const px = Hb((() => Lb(atob[Jb[130]](), kx) ? Jb[6] : Jb[1]));
-           px === Jb[1] && Fp(Jb[46], Jb[12]), hx();
-           const Zx = px === Cb ? Cb : Hb(((...xx) => {
-             xx[Jb[0]] = Jb[6];
+         ["getCom" + qS[171]]: (...PP) => {
+           dS(PP[qS[0]] = qS[1], PP[qS[21]] = qS[6], PJ = qS[1]);
+           for (let RP = qS[1]; RP < rP; RP++) GJ(OP[RP], qS[16]);
+           for (let RP = qS[1]; RP < gJ[qS[0]]; RP++) YP[gJ[RP][qS[1]]] && GJ(gJ[RP][qS[4]], qS[16]);
+           const JP = XS((() => mS(atob[qS[159]](), IP) ? qS[1] : qS[4]));
+           JP === qS[4] && GJ(qS[61], qS[16]), DP();
+           const AP = JP === rS ? rS : XS(((...PP) => {
+             PP[qS[0]] = qS[1];
```

#### 532. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5267` → after: `L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5385) · [Before (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5267)

```diff
-             return px === Jb[3] ? Cb : px[Jb[131]] !== Jb[3] ? Jb[1] : Jb[6]
+             return JP === qS[6] ? rS : JP[qS[160]] !== qS[6] ? qS[4] : qS[1]
```

#### 533. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5269` → after: `L5387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5387) · [Before (L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5269)

```diff
-           Zx === Jb[1] && Fp(Jb[37], Jb[12]);
+           AP === qS[4] && GJ(qS[72], qS[16]);
```

#### 534. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5271` → after: `L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5389) · [Before (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5271)

```diff
-           for (let gx = Jb[6]; gx < ap[Jb[0]] && !Px; gx++) Tx[ap[gx][Jb[6]]] && Fp(ap[gx][Jb[1]], Jb[12]);
+           for (let RP = qS[1]; RP < jJ[qS[0]] && !fP; RP++) YP[jJ[RP][qS[1]]] && GJ(jJ[RP][qS[4]], qS[16]);
```

#### 535. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5273-L5274` → after: `L5391-L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5391-L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5391-L5392) · [Before (L5273-L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5273-L5274)

```diff
-           xx[Jb[1]] = Jb[4], Xx === Jb[6] && (Dx > Jb[6] ? xx[Jb[1]] = yx[Jb[6]] : Kx ? xx[Jb[1]] = "fp" : Ux || (xx[Jb[1]] = Tx[wp] ? Jb[132] : Tx[Np] ? Jb[105] : Jb[4]));
-           for (let gx = Jb[6]; gx < Ip[Jb[0]] && !Px; gx++) Tx[Ip[gx][Jb[6]]] && Fp(Ip[gx][Jb[1]], Jb[12]);
+           PP[qS[23]] = qS[7], rP === qS[1] && (oP > qS[1] ? PP[qS[23]] = XP[qS[1]] : FP ? PP[qS[23]] = "fp" : sP || (PP[qS[23]] = YP[vJ] ? qS[8] : YP[yJ] ? qS[98] : qS[7]));
+           for (let RP = qS[1]; RP < pJ[qS[0]] && !fP; RP++) YP[pJ[RP][qS[1]]] && GJ(pJ[RP][qS[4]], qS[16]);
```

#### 536. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5276-L5281` → after: `L5394-L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5394-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5394-L5399) · [Before (L5276-L5281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5276-L5281)

```diff
-             Fx = (Jb[6], nb[Jb[29]])(),
-             fx = Fx !== Jb[4] && (Jb[6], Wp[Jb[133]])(Fx);
-           fx && !Px && Fp(Fx, Jb[24]), Sx && Fp("ix", Jb[24]), Bx && Fp("il", Jb[24]);
-           for (let gx = Jb[6]; gx < Dx; gx++) Fp(yx[gx], Jb[12]);
-           for (let gx = Jb[6]; gx < cp[Jb[0]]; gx++) Tx[cp[gx][Jb[6]]] && Fp(cp[gx][Jb[1]], Jb[12]);
-           Tx[vp] && Fp("mk:lk", Jb[12]);
+             GP = (0, iS[qS[23]])(),
+             lP = GP !== qS[7] && (0, kJ[qS[91]])(GP);
+           lP && !fP && GJ(GP, qS[5]), QP && GJ("ix", qS[5]), mP && GJ("il", qS[5]);
+           for (let RP = qS[1]; RP < oP; RP++) GJ(XP[RP], qS[16]);
+           for (let RP = qS[1]; RP < xJ[qS[0]]; RP++) YP[xJ[RP][qS[1]]] && GJ(xJ[RP][qS[4]], qS[16]);
+           YP[LJ] && GJ("mk:lk", qS[16]);
```

#### 537. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5283-L5286` → after: `L5401-L5404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5401-L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5401-L5404) · [Before (L5283-L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5283-L5286)

```diff
-             xx[Jb[0]] = Jb[1];
-             for (let px = Jb[6]; px < Yp[Jb[0]]; px++)
-               if (xx[Jb[6]] === Yp[px]) return Yp[px];
-             return Jb[4]
+             PP[qS[0]] = qS[4];
+             for (let JP = qS[1]; JP < ZJ[qS[0]]; JP++)
+               if (PP[qS[1]] === ZJ[JP]) return ZJ[JP];
+             return qS[7]
```

#### 538. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5288-L5290` → after: `L5406-L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5406-L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5406-L5408) · [Before (L5288-L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5288-L5290)

```diff
-           if (zx !== Jb[4] && Fp(zx, Jb[12]), gx !== Jb[4] && nx(gx.emitReplaced) === Jb[12] && Fp("mk:em", Jb[12]), op && Fp("3s", Jb[24]), RP[Jb[134]] && Fp("3b", Jb[24]), hx(), qx && Fp("3d", Jb[24]), Px && Fp("3g", Jb[24]), Fx === Jb[4] || fx || Fp(Fx, Jb[24]), Nx !== Jb[4] & … [truncated]
-             const xx = nx(gx[Jb[124] + "mMeshHitStack"]);
-             typeof xx === Jb[43] && (dx = (Jb[6], ob[Jb[37]])(xx, sx, sx[Jb[0]] - Jb[1]))
+           if (wP !== qS[7] && GJ(wP, qS[16]), RP !== qS[7] && TP(RP.emitReplaced) === qS[16] && GJ("mk:em", qS[16]), hJ && GJ("3s", qS[5]), Ps.$ && GJ("3b", qS[5]), DP(), nP && GJ("3d", qS[5]), fP && GJ("3g", qS[5]), GP === qS[7] || lP || GJ(GP, qS[5]), yP !== qS[7] && GJ(yP, qS[ … [truncated]
+             const PP = TP(RP[qS[153] + "mMeshHitStack"]);
+             typeof PP === qS[18] && (HP = (0, WS.j)(PP, gP, gP[qS[0]] - qS[4]))
```

#### 539. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5292-L5297` → after: `L5410-L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5410-L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5410-L5415) · [Before (L5292-L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5292-L5297)

```diff
-           dx !== Jb[4] && Fp(dx, Jb[24]), lx === Jb[4] && Zg[Jb[29]] !== Jb[4] && Kb(lx = (Jb[6], ob[Jb[26]])(Zg[Jb[29]]), Ix = (Jb[6], ob[Jb[21]])(Zg[Jb[29]], nx((() => Zg[Jb[26]] === Jb[4] ? Jb[4] : (Jb[6], RP[Jb[136]])(Zg[Jb[26]]))))), lx !== Jb[4] && Fp(lx, Jb[24]), Ix !== Jb … [truncated]
-           const ax = (Jb[6], ob[Jb[46]])(Zg[Jb[37]], Zg[Jb[49]]);
-           if (ax !== Jb[4] && Fp(ax, Jb[24]), xp === Jb[6]) return Jb[4];
-           if (xx[Jb[1]] === Jb[4] && Ax[Jb[6]] && !(Jb[6], vb[Jb[105]])(Rx[Jb[6]]))
-             for (let gx = Jb[1]; gx < bx; gx++)
-               if (Ax[gx] && (Jb[6], vb[Jb[105]])(Rx[gx])) {
+           HP !== qS[7] && GJ(HP, qS[5]), zP === qS[7] && RR[qS[72]] !== qS[7] && dS(zP = (0, WS[qS[55]])(RR[qS[72]]), pP = (0, WS[qS[17]])(RR[qS[72]], TP((() => RR[qS[23]] === qS[7] ? qS[7] : (0, Ps[qS[161]])(RR[qS[23]]))))), zP !== qS[7] && GJ(zP, qS[5]), pP !== qS[7] && GJ(pP,  … [truncated]
+           const jP = (0, WS[qS[162]])(RR[qS[17]], RR.l);
+           if (jP !== qS[7] && GJ(jP, qS[5]), PJ === qS[1]) return qS[7];
+           if (PP[qS[23]] === qS[7] && uP[qS[1]] && !(0, DS[qS[98]])(EP[qS[1]]))
+             for (let RP = qS[4]; RP < SP; RP++)
+               if (uP[RP] && (0, DS[qS[98]])(EP[RP])) {
```

#### 540. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5299-L5300` → after: `L5417-L5418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5417-L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5417-L5418) · [Before (L5299-L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5299-L5300)

```diff
-                 for (let px = gx; px > Jb[6]; px--) Kb(Rx[px] = Rx[px - Jb[1]], Ax[px] = Ax[px - Jb[1]]);
-                 Kb(Rx[Jb[6]] = xx, Ax[Jb[6]] = Jb[12]);
+                 for (let JP = RP; JP > qS[1]; JP--) dS(EP[JP] = EP[JP - qS[4]], uP[JP] = uP[JP - qS[4]]);
+                 dS(EP[qS[1]] = PP, uP[qS[1]] = qS[16]);
```

#### 541. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5302-L5304` → after: `L5420-L5422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5420-L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5420-L5422) · [Before (L5302-L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5302-L5304)

```diff
-               } if (Kb(xx[Jb[2]] = Jb[6], xx[Jb[39]] = xx[Jb[1]] === Jb[4] ? Jb[6] : bx), xx[Jb[39]] > Jb[6] && Fx !== Jb[4] && fx && !Px) {
-             for (let px = xx[Jb[39]]; px > Jb[6]; px--) Kb(Rx[px] = Rx[px - Jb[1]], Ax[px] = Ax[px - Jb[1]]);
-             Kb(Rx[Jb[6]] = Fx, Ax[Jb[6]] = Jb[24], xx[Jb[2]] = Jb[1], xx[Jb[39]]++)
+               } if (dS(PP[qS[29]] = qS[1], PP[qS[34]] = PP[qS[23]] === qS[7] ? qS[1] : SP), PP[qS[34]] > qS[1] && GP !== qS[7] && lP && !fP) {
+             for (let JP = PP[qS[34]]; JP > qS[1]; JP--) dS(EP[JP] = EP[JP - qS[4]], uP[JP] = uP[JP - qS[4]]);
+             dS(EP[qS[1]] = GP, uP[qS[1]] = qS[5], PP[qS[29]] = qS[4], PP[qS[34]]++)
```

#### 542. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5306-L5313` → after: `L5424-L5431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5424-L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5424-L5431) · [Before (L5306-L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5306-L5313)

```diff
-           if (xx[-Jb[51]] = Jb[6], pp++ % Jb[2] === Jb[1])
-             for (let gx = Jb[1]; gx < xp; gx++) fp(gx) < fp(xx[-Jb[51]]) && (xx[-Jb[51]] = gx);
-           const wx = Rx[xx[-Jb[51]]];
-           (Ax[xx[-Jb[51]]] ? Pp : Zp)[wx] = gp++;
-           const Yx = xx[-Jb[51]] >= xx[Jb[2]] && xx[-Jb[51]] < xx[Jb[39]];
-           if (!Ax[xx[-Jb[51]]] || wx === xx[Jb[1]] || xx[-Jb[51]] === Jb[6] && !Yx) return wx === Jb[7] ? (Jb[6], vb[Jb[137]])(Tx[lp], vb[Jb[39]]) : wx;
-           const ox = (xx[Jb[10]] = xx[Jb[1]]) !== Jb[4] && xx[Jb[10]] !== void Jb[6] ? xx[Jb[10]] : Rx[Jb[6]];
-           return ox !== Up && Kb(Up = ox, bp = (Jb[6], RP[Jb[59]])(Jb[4])), bp[wx] ??= (Jb[6], vb[Jb[138]])(wx, ox)
+           if (PP[qS[55]] = qS[1], JJ++ % qS[3] === qS[4])
+             for (let RP = qS[4]; RP < PJ; RP++) lJ(RP) < lJ(PP[qS[55]]) && (PP[qS[55]] = RP);
+           const vP = EP[PP[qS[55]]];
+           (uP[PP[qS[55]]] ? fJ : AJ)[vP] = RJ++;
+           const ZP = PP[qS[55]] >= PP[qS[29]] && PP[qS[55]] < PP[qS[34]];
+           if (!uP[PP[qS[55]]] || vP === PP[qS[23]] || PP[qS[55]] === qS[1] && !ZP) return vP === qS[145] ? (0, DS.F)(YP[zJ], DS[qS[23]]) : vP;
+           const hP = (PP[qS[21]] = PP[qS[23]]) !== qS[7] && void 0 !== PP[qS[21]] ? PP[qS[21]] : EP[qS[1]];
+           return hP !== sJ && dS(sJ = hP, SJ = (0, Ps[qS[91]])(qS[7])), SJ[vP] ??= (0, DS.D)(vP, hP)
```

#### 543. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5316-L5321` → after: `L5434-L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5434-L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5434-L5439) · [Before (L5316-L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5316-L5321)

```diff
-       let Vp = tg[Jb[118]][Jb[139]];
-       const Mp = () => Cp !== tg[Jb[118]][Jb[139]] ? Cp : Vp;
-       let Gp = Jb[6],
-         Sp = Jb[2],
-         ip = Jb[6],
-         rp = Jb[6];
+       let dJ = kR[qS[148]][qS[163]];
+       const KJ = () => iJ !== kR[qS[148]][qS[163]] ? iJ : dJ;
+       let BJ = qS[1],
+         QJ = qS[3],
+         CJ = qS[1],
+         MJ = qS[1];
```

#### 544. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5325` → after: `L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5443) · [Before (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5325)

```diff
-           xx[Jb[0]] = Jb[1];
+           PP[qS[0]] = qS[4];
```

#### 545. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5328-L5332` → after: `L5446-L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5446-L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5446-L5450) · [Before (L5328-L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5328-L5332)

```diff
-             if (typeof px === Jb[106] + Jb[107] && !(xx[Jb[6]] instanceof px) && !(Jb[6], RP.F)(xx[Jb[6]])) return Cp = tg[Jb[118]].NotEvent, Jb[6];
-             if (xx[Jb[6]].isTrusted === Jb[24]) return Jb[6];
-             let gx = Jb[6];
-             for (const Zx in xx[Jb[6]]) gx++;
-             return gx < Jb[63] ? (Cp = tg[Jb[118]]["FewPropertie" + Jb[119]], Jb[6]) : Bp()
+             if (typeof JP === qS[103] + qS[104] && !(PP[qS[1]] instanceof JP) && !(0, Ps.I)(PP[qS[1]])) return iJ = kR[qS[148]].NotEvent, qS[1];
+             if (PP[qS[1]].isTrusted === qS[5]) return qS[1];
+             let RP = qS[1];
+             for (const AP in PP[qS[1]]) RP++;
+             return RP < qS[43] ? (iJ = kR[qS[148]]["FewPropertie" + qS[91]], qS[1]) : mJ()
```

#### 546. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5334` → after: `L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5452) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5334)

```diff
-           return Jb[6]
+           return qS[1]
```

#### 547. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5340` → after: `L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5458) · [Before (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5340)

```diff
-             return Jb[6]
+             return qS[1]
```

#### 548. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5345` → after: `L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5463) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5345)

```diff
-           Kb(xx[Jb[0]] = Jb[2], xx[Jb[141]] = Jb[3]);
+           dS(PP[qS[0]] = qS[3], PP[qS[75]] = qS[6]);
```

#### 549. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5347` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5465) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5347)

```diff
-             xx[Jb[141]] = xx[Jb[1]]()
+             PP[qS[75]] = PP[qS[4]]()
```

#### 550. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5349` → after: `L5467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5467) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5349)

```diff
-           Kp[tp++] = [xx[Jb[6]], () => !px || xx[Jb[1]]() !== xx[Jb[141]]]
+           FJ[qJ++] = [PP[qS[1]], () => !JP || PP[qS[4]]() !== PP[qS[75]]]
```

#### 551. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5351-L5352` → after: `L5469-L5470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5469-L5470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5469-L5470) · [Before (L5351-L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5351-L5352)

```diff
-         Hs: (...xx) => {
-           xx[Jb[0]] = Jb[6];
+         cg: (...PP) => {
+           PP[qS[0]] = qS[1];
```

#### 552. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5355-L5360` → after: `L5473-L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5473-L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5473-L5478) · [Before (L5355-L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5355-L5360)

```diff
-             if (Kb(xx[Jb[0]] = Jb[1], xx[Jb[10]] = Jb[3], xx[Jb[2]] = Jb[3]), gx !== Jb[4]) {
-               const px = nx(gx.xk),
-                 Zx = "v3" === px ? Jb[5] : "v5" === px ? Jb[52] : "v6" === px ? Jb[54] : Jb[2];
-               Zx !== Jb[2] && (Sp = Zx);
-               const Px = nx(gx["inbuil" + Jb[143] + Jb[144]]);
-               typeof Px === Jb[129] && Px >= Jb[6] && Px <= Jb[61] && (Px | Jb[6]) === Px && (ip = Px), Kb(xx[Jb[10]] = nx(gx.reflectApplyHit), xx[Jb[2]] = nx(gx.definerHit))
+             if (dS(PP[qS[0]] = qS[4], PP[-qS[165]] = qS[6], PP[qS[166]] = qS[6]), RP !== qS[7]) {
+               const JP = TP(RP.rS),
+                 AP = "v3" === JP ? qS[2] : "v5" === JP ? qS[24] : "v6" === JP ? qS[46] : qS[3];
+               AP !== qS[3] && (QJ = AP);
+               const fP = TP(RP["inbuil" + qS[169] + qS[170]]);
+               typeof fP === qS[158] && fP >= qS[1] && fP <= qS[164] && (fP | qS[1]) === fP && (CJ = fP), dS(PP[-qS[165]] = TP(RP.reflectApplyHit), PP[qS[166]] = TP(RP.definerHit))
```

#### 553. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5362-L5365` → after: `L5480-L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5480-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5480-L5483) · [Before (L5362-L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5362-L5365)

```diff
-             const px = xx[Jb[6]] ? Jb[72] : "11" === xx[Jb[2]] ? Jb[61] : "13" === xx[Jb[2]] ? Jb[140] : xx[Jb[10]] !== Jb[3] && xx[Jb[10]] !== Jb[4] ? Jb[2] : "10" === xx[Jb[2]] ? Jb[63] : "12" === xx[Jb[2]] ? Jb[76] : Jb[6];
-             px !== Jb[6] && (rp = px)
-           })(px), Gp++ % 10 === Jb[6] && (Lp(), Tb((() => !Lb(Px[Ux][Jb[130]][Jb[130]](), kx))) && (Vp = Vp === tg[Jb[118]][Jb[142]] ? tg[Jb[118]][Jb[142]] : tg[Jb[118]].Fr), Tb((() => !Lb(Px[Ux][Jb[130]](), kx))) && (Vp = tg[Jb[118]][Jb[142]])), {
-             flags: px ? tg[Jb[39]].Butto : Jb[6],
+             const JP = PP[qS[1]] ? qS[60] : "11" === PP[qS[166]] ? qS[164] : "13" === PP[qS[166]] ? qS[167] : PP[-qS[165]] !== qS[6] && PP[-qS[165]] !== qS[7] ? qS[3] : "10" === PP[qS[166]] ? qS[43] : "12" === PP[qS[166]] ? qS[47] : qS[1];
+             JP !== qS[1] && (MJ = JP)
+           })(JP), BJ++ % 10 === qS[1] && (aJ(), OS((() => !mS(fP[sP][qS[159]][qS[159]](), IP))) && (dJ = dJ === kR[qS[148]][qS[168]] ? kR[qS[148]][qS[168]] : kR[qS[148]].Fr), OS((() => !mS(fP[sP][qS[159]](), IP))) && (dJ = kR[qS[148]][qS[168]])), {
+             flags: JP ? kR[qS[29]].Butto : qS[1],
```

#### 554. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5367-L5370` → after: `L5485-L5488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5485-L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5485-L5488) · [Before (L5367-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5367-L5370)

```diff
-               [tg[Jb[37]].PhysicsVersion, Sp],
-               [tg[Jb[37]]["Inbuil" + Jb[143] + Jb[144]], ip],
-               [tg[Jb[37]]["AltCom" + Jb[145]], rp],
-               [tg[Jb[37]]["ProbeUsedPro" + Jb[59]], Mp()]
+               [kR[qS[55]].PhysicsVersion, QJ],
+               [kR[qS[55]]["Inbuil" + qS[169] + qS[170]], CJ],
+               [kR[qS[55]]["AltCom" + qS[171]], MJ],
+               [kR[qS[55]]["ProbeUsedPro" + qS[172]], KJ()]
```

#### 555. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5377` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5495) · [Before (L5377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5377)

```diff
-     (0, Xg.n)(KU.D);
+     (0, OR.n)(ds.G);
```

#### 556. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5379` → after: `L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5497) · [Before (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5379)

```diff
-       Ob = xZ.b,
+       QS = uR.d,
```

#### 557. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5468` → after: `L5586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5586) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5468)

```diff
-         if (this.stopped) return yg.c;
+         if (this.stopped) return rR.d;
```

#### 558. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5498` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5616) · [Before (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5498)

```diff
-               Px = Dg(Zx > 0 ? px / Zx : px > 0 ? fx.volume : 0),
+               fP = XR(AP > 0 ? JP / AP : JP > 0 ? lP.volume : 0),
```

#### 559. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5529` → after: `L5647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5647) · [Before (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5529)

```diff
-     }((0, Pg.d)(), !0);
+     }((0, AR.b)(), !0);
```

#### 560. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5532` → after: `L5650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5650) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5532)

```diff
-         client: String(Bp.e)
+         client: String(mJ.c)
```

#### 561. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5578` → after: `L5696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5696) · [Before (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5578)

```diff
-           return 0 === Ux.size ? px : px.catch((() => bx(xx, "join")))
+           return 0 === sP.size ? JP : JP.catch((() => SP(PP, "join")))
```

#### 562. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5582` → after: `L5700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5700) · [Before (L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5582)

```diff
-       load: xx => (0, Sx.o)(IF, xx),
+       load: PP => (0, QP.m)(ZG, PP),
```

#### 563. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5618` → after: `L5736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5736) · [Before (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5618)

```diff
-           console.error(`${Wb} a startup listener threw`, px)
+           console.error(`${KS} a startup listener threw`, JP)
```

#### 564. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5653` → after: `L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5771) · [Before (L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5653)

```diff
-       of = null,
+       il = null,
```

#### 565. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5686` → after: `L5804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5804) · [Before (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5686)

```diff
-       pz = xx => (xx[0] !== Zb.d.Board && xx[0] !== Zb.d.Leaderboard || (xz = !0), [0, 0]),
+       Aw = PP => (PP[0] !== GS.e.Board && PP[0] !== GS.e.Leaderboard || (Rw = !0), [0, 0]),
```

#### 566. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5702` → after: `L5820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5820) · [Before (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5702)

```diff
-       console.warn(`${Wb} chunk cancels from the server this session: ${xx}`)
+       console.warn(`${KS} chunk cancels from the server this session: ${PP}`)
```

#### 567. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5726` → after: `L5844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5844) · [Before (L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5726)

```diff
-         if (null !== gx && gx !== this.join && (this.join = gx, this.marked = 0), null === this.join || (null === Zx ? !Px : Zx !== this.join)) return 0;
+         if (null !== RP && RP !== this.join && (this.join = RP, this.marked = 0), null === this.join || (null === AP ? !fP : AP !== this.join)) return 0;
```

#### 568. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5735` → after: `L5853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5853) · [Before (L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5735)

```diff
-     const oz = new WZ.d(new ZZ.b);
+     const Yw = new FA.e(new RA.c);
```

#### 569. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5751` → after: `L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5869) · [Before (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5751)

```diff
-           const px = Og.U.PlayerBound | Og.W.PlayerChunk;
+           const JP = qR.V.PlayerBound | qR.X.PlayerChunk;
```

#### 570. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5755` → after: `L5873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5873) · [Before (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5755)

```diff
-     }(OZ.j);
+     }(qA.i);
```

#### 571. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5760` → after: `L5878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5878) · [Before (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5760)

```diff
-         this.Ak = xx, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.vk = !1
+         this.lg = PP, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1
```

#### 572. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5769` → after: `L5887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5887) · [Before (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5769)

```diff
-         (0, sg.b)(xx) && (this.lossPending = !1);
+         (0, IR.c)(PP) && (this.lossPending = !1);
```

#### 573. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5771` → after: `L5889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5889) · [Before (L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5771)

```diff
-         this.lastFrameMs = gx, this.lossPending && px && (0, sg.g)(xx) ? (null === this.undrawnSinceMs || Zx > 1e3) && (this.undrawnSinceMs = gx) : this.undrawnSinceMs = null, this.show(this.vk || null !== this.undrawnSinceMs && gx - this.undrawnSinceMs >= 2e3)
+         this.lastFrameMs = RP, this.lossPending && JP && (0, IR.k)(PP) ? (null === this.undrawnSinceMs || AP > 1e3) && (this.undrawnSinceMs = RP) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && RP - this.undrawnSinceMs >= 2e3)
```

#### 574. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5774` → after: `L5892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5892) · [Before (L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5774)

```diff
-         this.vk = xx, this.show(xx || this.shown)
+         this.held = PP, this.show(PP || this.shown)
```

#### 575. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5777` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5895) · [Before (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5777)

```diff
-         this.vk = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
+         this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
```

#### 576. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5780` → after: `L5898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5898) · [Before (L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5780)

```diff
-         xx !== this.shown && (this.shown = xx, this.Ak(xx))
+         PP !== this.shown && (this.shown = PP, this.lg(PP))
```

#### 577. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5783` → after: `L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5901) · [Before (L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5783)

```diff
-       fx.m.Ak(Nx.k, xx)
+       lP.m.lg(yP.k, PP)
```

#### 578. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5788-L5789` → after: `L5906-L5907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5906-L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5906-L5907) · [Before (L5788-L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5788-L5789)

```diff
-           let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : og.g;
-           this.Ak = xx, this.hidden = px, this.countdown = null, this.stuckJoins = 0, this.stuck = null
+           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TR.i;
+           this.lg = PP, this.hidden = JP, this.countdown = null, this.stuckJoins = 0, this.stuck = null
```

#### 579. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5792` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5910) · [Before (L5792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5792)

```diff
-           this.end(), this.countdown = new og.b(15e3, (() => {
+           this.end(), this.countdown = new TR.d(15e3, (() => {
```

#### 580. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5804` → after: `L5922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5922) · [Before (L5804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5804)

```diff
-           xx !== this.stuck && (this.stuck = xx, this.Ak(xx))
+           PP !== this.stuck && (this.stuck = PP, this.lg(PP))
```

#### 581. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5807` → after: `L5925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5925) · [Before (L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5807)

```diff
-         fx.m.Ak(Nx.e, xx)
+         lP.m.lg(yP.f, PP)
```

#### 582. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5812` → after: `L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5930) · [Before (L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5812)

```diff
-           this.Fs = xx, this.now = px, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
+           this.xg = PP, this.now = JP, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
```

#### 583. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5822` → after: `L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5940) · [Before (L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5822)

```diff
-           (0, sg.g)(xx) && px && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, IR.k)(PP) && JP && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 584. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5829` → after: `L5947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5947) · [Before (L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5829)

```diff
-           return null !== px && xx - px.atMs < 3e4 ? px : null
+           return null !== JP && PP - JP.atMs < 3e4 ? JP : null
```

#### 585. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5839` → after: `L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5957) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5839)

```diff
-               firstLostAtMs: null !== (px = null === Zx || void 0 === Zx ? void 0 : Zx.firstLostAtMs) && void 0 !== px ? px : xx.lostAtMs,
+               firstLostAtMs: null !== (JP = null === AP || void 0 === AP ? void 0 : AP.firstLostAtMs) && void 0 !== JP ? JP : PP.lostAtMs,
```

#### 586. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5843` → after: `L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5961) · [Before (L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5843)

```diff
-             this.Fs(`webgl_restored_${Px}_${xx.delay}`, `WebGL2 context restored (${Px}, wasm)`)
+             this.xg(`webgl_restored_${fP}_${PP.delay}`, `WebGL2 context restored (${fP}, wasm)`)
```

#### 587. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5851` → after: `L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5969) · [Before (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5851)

```diff
-               Zx = null === gx ? xx.delay : (0, ag.n)(this.now() - gx.firstLostAtMs),
+               AP = null === RP ? PP.delay : (0, gR.h)(this.now() - RP.firstLostAtMs),
```

#### 588. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5853` → after: `L5971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5971) · [Before (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5853)

```diff
-             this.Fs(`webgl_rejoin_${Px}_${Zx}`, "WebGL2 context not restored: rejoining (wasm)")
+             this.xg(`webgl_rejoin_${fP}_${AP}`, "WebGL2 context not restored: rejoining (wasm)")
```

#### 589. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5861` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5979) · [Before (L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5861)

```diff
-             delay: (0, ag.n)(this.now() - xx),
+             delay: (0, gR.h)(this.now() - PP),
```

#### 590. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5869` → after: `L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L5987) · [Before (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5869)

```diff
-           this.deps = xx, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = PP, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 591. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5922` → after: `L6040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L6040) · [Before (L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5922)

```diff
-           const px = (0, wg.h)(this.storage);
+           const JP = (0, jR.e)(this.storage);
```

#### 592. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5940-L5941` → after: `L6058-L6059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6058-L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L6058-L6059) · [Before (L5940-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5940-L5941)

```diff
-             } = (0, wg.l)(xx, px - gx);
-             this.deps.Fs(Zx, Px)
+             } = (0, jR.i)(PP, JP - RP);
+             this.deps.xg(AP, fP)
```

#### 593. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5951-L5952` → after: `L6069-L6070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6069-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L6069-L6070) · [Before (L5951-L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5951-L5952)

```diff
-         Fs: qZ.reportRenderRecovery,
-         probe: () => lg("rust_webgl1" === (0, KU.D)()),
+         xg: ZA.reportRenderRecovery,
+         probe: () => yR("rust_webgl1" === (0, ds.G)()),
```

#### 594. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5971` → after: `L6089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L6089) · [Before (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5971)

```diff
-         renderer: eg.c[gx]
+         renderer: mR.d[RP]
```

#### 595. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5973` → after: `L6091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L6091) · [Before (L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5973)

```diff
-       return xx === px ? Zx : {
+       return PP === JP ? AP : {
```

#### 596. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5982` → after: `L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L6100) · [Before (L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5982)

```diff
-       return sF ??= Promise.all([gx.e(180), gx.e(100), gx.e(245), gx.e(273), gx.e(104), gx.e(269), gx.e(164), gx.e(103), gx.e(165), gx.e(244), gx.e(55), gx.e(307), gx.e(80)]).then((() => gx(56545))).then((xx => (kF = xx, Object.assign(globalThis, {
+       return zG ??= Promise.all([RP.e(181), RP.e(101), RP.e(246), RP.e(274), RP.e(105), RP.e(270), RP.e(165), RP.e(104), RP.e(166), RP.e(245), RP.e(55), RP.e(308), RP.e(81)]).then((() => RP(57179))).then((PP => (yG = PP, Object.assign(globalThis, {
```

#### 597. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5990-L5991` → after: `L6108-L6109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6108-L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L6108-L6109) · [Before (L5990-L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L5990-L5991)

```diff
-       return zF ??= gx.e(78).then((() => gx(57995))).catch((xx => {
-         throw zF = null, new Sx.c(xx)
+       return vG ??= RP.e(79).then((() => RP(58603))).catch((PP => {
+         throw vG = null, new QP.b(PP)
```

#### 598. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6016` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L6134) · [Before (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L6016)

```diff
-       fF || (fF = !0, eU.e.setHost(new Sz), (0, LZ.o)(), TU.h.setFollower(Ps), Object.assign(globalThis, {
+       jG || (jG = !0, Ns.e.setHost(new Uw), (0, hA.m)(), Os.d.setFollower(Sg), Object.assign(globalThis, {
```

#### 599. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6030` → after: `L6148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L6148) · [Before (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L6030)

```diff
-       FF = !0, Qz = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Kz = !Qz, console.info(`${Wb} starting`), bF || (bF = !0, (0, Nx.X)(new Cg(ck, Tk, Vz)), (0, ax.l)(new Hg), (0, Nx.T)(new Bg((() => performance.now() - pf))), (0, Nx.N)()),  … [truncated]
+       gG = !0, qw = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), ew = !qw, console.info(`${KS} starting`), IG || (IG = !0, (0, yP.ab)(new YR(ZI, WI, Qw)), (0, jP.o)(new iR), (0, yP._)(new WR((() => performance.now() - sl))), (0, yP.Q)()), … [truncated]
```

#### 600. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6033` → after: `L6151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/wasmPlay.js#L6151) · [Before (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/wasmPlay.js#L6033)

```diff
-         px = Db("bofegenu9xj", (() => {
+         JP = kS("bpck7n1kju7", (() => {
```
