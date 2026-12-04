# Changed — Bundle Modifications Report (Part 142 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `142 / 144` (**438** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 141](part-141.md) · [Part 143 →](part-143.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/main.js` (2117 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1210. `bundles/bloxd.io/main.js` (Changed code · before: `L22312-L22315` → after: `L22312-L22315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22312-L22315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22312-L22315) · [Before (L22312-L22315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22312-L22315)

```diff
-           var fs, Bs = xs(1058),
-             Gs = xs(1064),
-             Ys = xs(849),
-             Xs = xs(1045);
+           var KF, sF = IF(1072),
+             AF = IF(1084),
+             uF = IF(867),
+             iF = IF(1064);
```

#### 1211. `bundles/bloxd.io/main.js` (Changed code · before: `L22331-L22332` → after: `L22331-L22332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22331-L22332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22331-L22332) · [Before (L22331-L22332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22331-L22332)

```diff
-             } = xs, rs = (0, Bs.b)(fs);
-             return null === rs || ds >= rs.expMs || null !== Ys && "string" !== typeof Ys || null !== Xs && !Gs.b.includes(Xs) ? null : {
+             } = IF, bF = (0, sF.e)(KF);
+             return null === bF || cF >= bF.expMs || null !== uF && "string" !== typeof uF || null !== iF && !AF.d.includes(iF) ? null : {
```

#### 1212. `bundles/bloxd.io/main.js` (Changed code · before: `L22338-L22339` → after: `L22338-L22339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22338-L22339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22338-L22339) · [Before (L22338-L22339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22338-L22339)

```diff
-           const qs = Es((0, Xs.p)((0, Xs.j)(), rs), Date.now()),
-             Ns = null !== (fs = null === qs || void 0 === qs ? void 0 : qs.claim) && void 0 !== fs ? fs : null,
+           const rF = oF((0, iF.k)((0, iF.g)(), bF), Date.now()),
+             GF = null !== (KF = null === rF || void 0 === rF ? void 0 : rF.claim) && void 0 !== KF ? KF : null,
```

#### 1213. `bundles/bloxd.io/main.js` (Changed code · before: `L22343` → after: `L22343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22343) · [Before (L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22343)

```diff
-             const ds = (0, Xs.j)();
+             const cF = (0, iF.g)();
```

#### 1214. `bundles/bloxd.io/main.js` (Changed code · before: `L22352` → after: `L22352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22352) · [Before (L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22352)

```diff
-             return Es((0, Xs.p)((0, Xs.j)(), rs), Date.now())
+             return oF((0, iF.k)((0, iF.g)(), bF), Date.now())
```

#### 1215. `bundles/bloxd.io/main.js` (Changed code · before: `L22374` → after: `L22374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22374) · [Before (L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22374)

```diff
-             return null !== (ss = null === ds || void 0 === ds ? void 0 : ds.arm.renderer) && void 0 !== ss ? ss : null
+             return null !== (FF = null === cF || void 0 === cF ? void 0 : cF.arm.renderer) && void 0 !== FF ? FF : null
```

#### 1216. `bundles/bloxd.io/main.js` (Changed code · before: `L22380` → after: `L22380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22380) · [Before (L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22380)

```diff
-             return null !== (ds = null === xs || void 0 === xs ? void 0 : xs.arm.clientOptions[ss]) && void 0 !== ds ? ds : null
+             return null !== (cF = null === IF || void 0 === IF ? void 0 : IF.arm.clientOptions[FF]) && void 0 !== cF ? cF : null
```

#### 1217. `bundles/bloxd.io/main.js` (Changed code · before: `L22390` → after: `L22390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22390) · [Before (L22390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22390)

```diff
-               abTestName: Ys.Gb.diagRule,
+               abTestName: uF.Ib.diagRule,
```

#### 1218. `bundles/bloxd.io/main.js` (Changed code · before: `L22393` → after: `L22393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22393) · [Before (L22393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22393)

```diff
-               abTestName: Ys.Gb.diagArm,
+               abTestName: uF.Ib.diagArm,
```

#### 1219. `bundles/bloxd.io/main.js` (Changed code · before: `L22396` → after: `L22396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22396) · [Before (L22396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22396)

```diff
-               abTestName: Ys.Gb.diagClaim,
+               abTestName: uF.Ib.diagClaim,
```

#### 1220. `bundles/bloxd.io/main.js` (Changed code · before: `L22402` → after: `L22402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22402) · [Before (L22402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22402)

```diff
-             b: () => Vs
+             e: () => zF
```

#### 1221. `bundles/bloxd.io/main.js` (Changed code · before: `L22404-L22405` → after: `L22404-L22405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22404-L22405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22404-L22405) · [Before (L22404-L22405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22404-L22405)

```diff
-           var fs = xs(842),
-             Bs = xs(846);
+           var KF = IF(850),
+             sF = IF(859);
```

#### 1222. `bundles/bloxd.io/main.js` (Changed code · before: `L22419` → after: `L22419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22419) · [Before (L22419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22419)

```diff
-               this.errors.push(`${this.where}${ss}`)
+               this.errors.push(`${this.where}${FF}`)
```

#### 1223. `bundles/bloxd.io/main.js` (Changed code · before: `L22422` → after: `L22422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22422) · [Before (L22422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22422)

```diff
-               for (const ds of Object.keys(this.fields)) ss.includes(ds) || this.fail(`unknown field ${JSON.stringify(ds)}`)
+               for (const cF of Object.keys(this.fields)) FF.includes(cF) || this.fail(`unknown field ${JSON.stringify(cF)}`)
```

#### 1224. `bundles/bloxd.io/main.js` (Changed code · before: `L22429-L22430` → after: `L22429-L22430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22429-L22430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22429-L22430) · [Before (L22429-L22430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22429-L22430)

```diff
-               const Bs = null !== (fs = this.fields[ss]) && void 0 !== fs ? fs : xs;
-               return "string" === typeof Bs && ds.test(Bs) ? Bs : (this.fail(`${ss} must be a string matching ${String(ds)}`), "")
+               const sF = null !== (KF = this.fields[FF]) && void 0 !== KF ? KF : IF;
+               return "string" === typeof sF && cF.test(sF) ? sF : (this.fail(`${FF} must be a string matching ${String(cF)}`), "")
```

#### 1225. `bundles/bloxd.io/main.js` (Changed code · before: `L22434` → after: `L22434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22434) · [Before (L22434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22434)

```diff
-               const Gs = null !== (Bs = this.fields[ss]) && void 0 !== Bs ? Bs : fs;
+               const AF = null !== (sF = this.fields[FF]) && void 0 !== sF ? sF : KF;
```

#### 1226. `bundles/bloxd.io/main.js` (Changed code · before: `L22437` → after: `L22437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22437) · [Before (L22437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22437)

```diff
-               }(Gs, ds, xs) ? Gs : (this.fail(`${ss} must be a whole number from ${ds} to ${xs}`), ds)
+               }(AF, cF, IF) ? AF : (this.fail(`${FF} must be a whole number from ${cF} to ${IF}`), cF)
```

#### 1227. `bundles/bloxd.io/main.js` (Changed code · before: `L22441` → after: `L22441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22441) · [Before (L22441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22441)

```diff
-               return null === (null !== (fs = this.fields[ss]) && void 0 !== fs ? fs : null) ? null : this.whole(ss, ds, xs)
+               return null === (null !== (KF = this.fields[FF]) && void 0 !== KF ? KF : null) ? null : this.whole(FF, cF, IF)
```

#### 1228. `bundles/bloxd.io/main.js` (Changed code · before: `L22446` → after: `L22446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22446) · [Before (L22446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22446)

```diff
-               void 0 !== ds && this.fail(`${ss} must be true or false`)
+               void 0 !== cF && this.fail(`${FF} must be true or false`)
```

#### 1229. `bundles/bloxd.io/main.js` (Changed code · before: `L22451` → after: `L22451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22451) · [Before (L22451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22451)

```diff
-               return Ys(ds, fs) ? fs : ((xs || void 0 !== fs && null !== fs) && this.fail(`${ss} must be one of ${ds.join(", ")}`), null)
+               return uF(cF, KF) ? KF : ((IF || void 0 !== KF && null !== KF) && this.fail(`${FF} must be one of ${cF.join(", ")}`), null)
```

#### 1230. `bundles/bloxd.io/main.js` (Changed code · before: `L22460-L22461` → after: `L22460-L22461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22460-L22461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22460-L22461) · [Before (L22460-L22461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22460-L22461)

```diff
-                 const Bs = ds instanceof RegExp ? `strings matching ${String(ds)}` : `values from ${ds.join(", ")}`;
-                 this.fail(`${ss} must be a list of ${fs} to ${xs} distinct ${Bs}`)
+                 const sF = cF instanceof RegExp ? `strings matching ${String(cF)}` : `values from ${cF.join(", ")}`;
+                 this.fail(`${FF} must be a list of ${KF} to ${IF} distinct ${sF}`)
```

#### 1231. `bundles/bloxd.io/main.js` (Changed code · before: `L22477` → after: `L22477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22477) · [Before (L22477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22477)

```diff
-               this.fail(`${ss} must be {min?, max?}, numbers with min no more than max`)
+               this.fail(`${FF} must be {min?, max?}, numbers with min no more than max`)
```

#### 1232. `bundles/bloxd.io/main.js` (Changed code · before: `L22482-L22483` → after: `L22482-L22483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22482-L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22482-L22483) · [Before (L22482-L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22482-L22483)

```diff
-               const fs = null !== (ds = this.fields[ss]) && void 0 !== ds ? ds : xs ? null : {};
-               return Gs(fs) || this.fail(`${ss} must be an object`), new Xs(Gs(fs) ? fs : {}, `${this.where}${ss}.`, this.errors)
+               const KF = null !== (cF = this.fields[FF]) && void 0 !== cF ? cF : IF ? null : {};
+               return AF(KF) || this.fail(`${FF} must be an object`), new iF(AF(KF) ? KF : {}, `${this.where}${FF}.`, this.errors)
```

#### 1233. `bundles/bloxd.io/main.js` (Changed code · before: `L22487` → after: `L22487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22487) · [Before (L22487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22487)

```diff
-               return !Array.isArray(fs) || fs.length < ds || fs.length > xs || !fs.every(Gs) ? (this.fail(`${ss} must be a list of ${ds} to ${xs} objects`), []) : fs.map(((ds, xs) => new Xs(ds, `${this.where}${ss}[${xs}].`, this.errors)))
+               return !Array.isArray(KF) || KF.length < cF || KF.length > IF || !KF.every(AF) ? (this.fail(`${FF} must be a list of ${cF} to ${IF} objects`), []) : KF.map(((cF, IF) => new iF(cF, `${this.where}${FF}[${IF}].`, this.errors)))
```

#### 1234. `bundles/bloxd.io/main.js` (Changed code · before: `L22491` → after: `L22491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22491) · [Before (L22491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22491)

```diff
-           Es = fs.l, Es.filter((ss => ss !== Bs.e));
+           oF = KF.m, oF.filter((FF => FF !== sF.d));
```

#### 1235. `bundles/bloxd.io/main.js` (Changed code · before: `L22493` → after: `L22493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22493) · [Before (L22493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22493)

```diff
-           var qs = xs(1060);
+           var rF = IF(1075);
```

#### 1236. `bundles/bloxd.io/main.js` (Changed code · before: `L22511` → after: `L22511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22511) · [Before (L22511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22511)

```diff
-               armId: null !== ds && void 0 !== ds ? ds : ss.string("armId", Ks),
+               armId: null !== cF && void 0 !== cF ? cF : FF.string("armId", kF),
```

#### 1237. `bundles/bloxd.io/main.js` (Changed code · before: `L22513` → after: `L22513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22513) · [Before (L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22513)

```diff
-               topics: null !== (fs = ss.list("topics", qs.m, qs.m.length, 0)) && void 0 !== fs ? fs : [],
+               topics: null !== (KF = FF.list("topics", rF.h, rF.h.length, 0)) && void 0 !== KF ? KF : [],
```

#### 1238. `bundles/bloxd.io/main.js` (Changed code · before: `L22515` → after: `L22515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22515) · [Before (L22515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22515)

```diff
-               renderer: ss.oneOf("renderer", qs.p),
+               renderer: FF.oneOf("renderer", rF.l),
```

#### 1239. `bundles/bloxd.io/main.js` (Changed code · before: `L22527` → after: `L22527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22527) · [Before (L22527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22527)

```diff
-               claimId: fs.string("claimId", qs.d),
+               claimId: KF.string("claimId", rF.c),
```

#### 1240. `bundles/bloxd.io/main.js` (Changed code · before: `L22530` → after: `L22530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22530) · [Before (L22530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22530)

```diff
-               perClientLines: fs.whole("perClientLines", 1, qs.i),
+               perClientLines: KF.whole("perClientLines", 1, rF.g),
```

#### 1241. `bundles/bloxd.io/main.js` (Changed code · before: `L22536` → after: `L22536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22536) · [Before (L22536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22536)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 1242. `bundles/bloxd.io/main.js` (Changed code · before: `L22538` → after: `L22538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22538) · [Before (L22538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22538)

```diff
-             d: () => Xs,
+             c: () => iF,
```

#### 1243. `bundles/bloxd.io/main.js` (Changed code · before: `L22540-L22542` → after: `L22540-L22542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22540-L22542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22540-L22542) · [Before (L22540-L22542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22540-L22542)

```diff
-             i: () => Ys,
-             m: () => fs,
-             p: () => Bs
+             g: () => uF,
+             h: () => KF,
+             l: () => sF
```

#### 1244. `bundles/bloxd.io/main.js` (Changed code · before: `L22582` → after: `L22582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22582) · [Before (L22582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22582)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 1245. `bundles/bloxd.io/main.js` (Changed code · before: `L22584-L22585` → after: `L22584-L22585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22584-L22585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22584-L22585) · [Before (L22584-L22585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22584-L22585)

```diff
-             b: () => Bs,
-             c: () => fs
+             d: () => sF,
+             f: () => KF
```

#### 1246. `bundles/bloxd.io/main.js` (Changed code · before: `L22589` → after: `L22589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22589) · [Before (L22589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22589)

```diff
-         }, , , , , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 1247. `bundles/bloxd.io/main.js` (Changed code · before: `L22591` → after: `L22591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22591) · [Before (L22591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22591)

```diff
-             c: () => ws
+             e: () => QF
```

#### 1248. `bundles/bloxd.io/main.js` (Changed code · before: `L22593-L22594` → after: `L22593-L22594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22593-L22594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22593-L22594) · [Before (L22593-L22594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22593-L22594)

```diff
-           var fs = xs(1060),
-             Bs = xs(1052);
+           var KF = IF(1075),
+             sF = IF(1066);
```

#### 1249. `bundles/bloxd.io/main.js` (Changed code · before: `L22623` → after: `L22623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22623) · [Before (L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22623)

```diff
-             return "missing" in ss ? "no renderer runs" : `drew ${ss.backend}${rs.includes(ss.reason)?"":`: ${ss.reason}`}`
+             return "missing" in FF ? "no renderer runs" : `drew ${FF.backend}${bF.includes(FF.reason)?"":`: ${FF.reason}`}`
```

#### 1250. `bundles/bloxd.io/main.js` (Changed code · before: `L22632` → after: `L22632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22632) · [Before (L22632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22632)

```diff
-               return Gs = "client" === rs ? ds.client === qs ? null : `played ${ds.client}: ${ds.reason}` : "js" === ds.client ? "played js" : "renderer" === rs ? function(ss, ds) {
+               return AF = "client" === bF ? cF.client === rF ? null : `played ${cF.client}: ${cF.reason}` : "js" === cF.client ? "played js" : "renderer" === bF ? function(FF, cF) {
```

#### 1251. `bundles/bloxd.io/main.js` (Changed code · before: `L22636` → after: `L22636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22636) · [Before (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22636)

```diff
-                 return void 0 === xs ? Es(ds) : `${xs}, ${Es(ds)}`
+                 return void 0 === IF ? oF(cF) : `${IF}, ${oF(cF)}`
```

#### 1252. `bundles/bloxd.io/main.js` (Changed code · before: `L22641` → after: `L22641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22641) · [Before (L22641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22641)

```diff
-                 return null !== Gs && Gs !== ds ? `address ?${ss}=${Gs}` : "uploadCopies" === ss && "compatibility_mode" !== xs.reason ? "core WebGPU device, which never reads it" : null
+                 return null !== AF && AF !== cF ? `address ?${FF}=${AF}` : "uploadCopies" === FF && "compatibility_mode" !== IF.reason ? "core WebGPU device, which never reads it" : null
```

#### 1253. `bundles/bloxd.io/main.js` (Changed code · before: `L22659-L22660` → after: `L22659-L22660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22659-L22660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22659-L22660) · [Before (L22659-L22660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22659-L22660)

```diff
-               of ss) null === Gs ? ds.push(`${fs} ${Bs}`) : xs.push(`${fs} ${Bs} (${Gs})`);
-             return 0 === xs.length ? `diag arm applied: ${ds.join(", ")}` : `diag arm not applied: ${xs.join(", ")}${0===ds.length?"":`; applied: ${ds.join(", ")}`}`
+               of FF) null === AF ? cF.push(`${KF} ${sF}`) : IF.push(`${KF} ${sF} (${AF})`);
+             return 0 === IF.length ? `diag arm applied: ${cF.join(", ")}` : `diag arm not applied: ${IF.join(", ")}${0===cF.length?"":`; applied: ${cF.join(", ")}`}`
```

#### 1254. `bundles/bloxd.io/main.js` (Changed code · before: `L22668` → after: `L22668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22668) · [Before (L22668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22668)

```diff
-               this.er = ss, this.search = ds, this.chosen = null, this.RN = void 0, this.line = null, this.done = !1, this.send = null
+               this.nu = FF, this.search = cF, this.chosen = null, this.qQ = void 0, this.line = null, this.done = !1, this.send = null
```

#### 1255. `bundles/bloxd.io/main.js` (Changed code · before: `L22681` → after: `L22681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22681) · [Before (L22681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22681)

```diff
-                 const ss = `force ended: ${ds.badOutcome}`;
+                 const FF = `force ended: ${cF.badOutcome}`;
```

#### 1256. `bundles/bloxd.io/main.js` (Changed code · before: `L22691` → after: `L22691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22691) · [Before (L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22691)

```diff
-               this.RN = ss
+               this.qQ = FF
```

#### 1257. `bundles/bloxd.io/main.js` (Changed code · before: `L22695` → after: `L22695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22695) · [Before (L22695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22695)

```diff
-               null === ss || null === this.chosen || this.done || void 0 === this.RN || this.finish(Ks(ss.claim.arm, this.chosen, this.RN, this.search()))
+               null === FF || null === this.chosen || this.done || void 0 === this.qQ || this.finish(kF(FF.claim.arm, this.chosen, this.qQ, this.search()))
```

#### 1258. `bundles/bloxd.io/main.js` (Changed code · before: `L22698` → after: `L22698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22698) · [Before (L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22698)

```diff
-               return null !== this.er && Gs(this.er.claim.arm).length > 0 ? this.er : null
+               return null !== this.nu && AF(this.nu.claim.arm).length > 0 ? this.nu : null
```

#### 1259. `bundles/bloxd.io/main.js` (Changed code · before: `L22709-L22710` → after: `L22709-L22710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22709-L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22709-L22710) · [Before (L22709-L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22709-L22710)

```diff
-           }(Bs.v, (() => "undefined" === typeof window ? "" : window.location.search))
-         }, , , , , , , , (ss, ds, xs) => {
+           }(sF.t, (() => "undefined" === typeof window ? "" : window.location.search))
+         }, , , , , , (FF, cF, IF) => {
```

#### 1260. `bundles/bloxd.io/main.js` (Changed code · before: `L22719-L22720` → after: `L22719-L22720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22719-L22720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22719-L22720) · [Before (L22719-L22720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22719-L22720)

```diff
-             d: () => Bs,
-             f: () => fs
+             c: () => sF,
+             g: () => KF
```

#### 1261. `bundles/bloxd.io/main.js` (Changed code · before: `L22722` → after: `L22722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22722) · [Before (L22722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22722)

```diff
-         }, , , , , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 1262. `bundles/bloxd.io/main.js` (Changed code · before: `L22724` → after: `L22724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22724) · [Before (L22724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22724)

```diff
-             c: () => Gs,
+             d: () => AF,
```

#### 1263. `bundles/bloxd.io/main.js` (Changed code · before: `L22726-L22729` → after: `L22726-L22729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22726-L22729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22726-L22729) · [Before (L22726-L22729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22726-L22729)

```diff
-             i: () => Bs,
-             m: () => rs,
-             p: () => Ks,
-             q: () => Es
+             f: () => sF,
+             g: () => bF,
+             k: () => kF,
+             l: () => oF
```

#### 1264. `bundles/bloxd.io/main.js` (Changed code · before: `L22734` → after: `L22734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22734) · [Before (L22734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22734)

```diff
-             Ys = `bloxd-${Gs}`;
+             uF = `bloxd-${AF}`;
```

#### 1265. `bundles/bloxd.io/main.js` (Changed code · before: `L22764` → after: `L22764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22764) · [Before (L22764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22764)

```diff
-             return "string" === typeof ss && "" !== ss && "undefined" !== ss ? ss : null
+             return "string" === typeof FF && "" !== FF && "undefined" !== FF ? FF : null
```

#### 1266. `bundles/bloxd.io/main.js` (Changed code · before: `L22769` → after: `L22769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22769) · [Before (L22769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22769)

```diff
-             const xs = null !== (ds = Ns(qs(fs))) && void 0 !== ds ? ds : Ns(qs(Bs));
+             const IF = null !== (cF = GF(rF(KF))) && void 0 !== cF ? cF : GF(rF(sF));
```

#### 1267. `bundles/bloxd.io/main.js` (Changed code · before: `L22773` → after: `L22773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22773) · [Before (L22773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22773)

```diff
-               const ds = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.getItem(Ys)) && void 0 !== Gs ? Gs : null;
+               const cF = null !== (AF = null === FF || void 0 === FF ? void 0 : FF.getItem(uF)) && void 0 !== AF ? AF : null;
```

#### 1268. `bundles/bloxd.io/main.js` (Changed code · before: `L22784` → after: `L22784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22784) · [Before (L22784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22784)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 1269. `bundles/bloxd.io/main.js` (Changed code · before: `L22793` → after: `L22793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22793) · [Before (L22793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22793)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , (FF, cF, IF) => {
```

#### 1270. `bundles/bloxd.io/main.js` (Changed code · before: `L22795-L22797` → after: `L22795-L22797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22795-L22797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22795-L22797) · [Before (L22795-L22797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22795-L22797)

```diff
-             c: () => Xs,
-             e: () => Bs,
-             g: () => Ys
+             b: () => iF,
+             d: () => sF,
+             h: () => uF
```

#### 1271. `bundles/bloxd.io/main.js` (Changed code · before: `L22825` → after: `L22825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22825) · [Before (L22825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22825)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 1272. `bundles/bloxd.io/main.js` (Changed code · before: `L22832-L22833` → after: `L22833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22833) · [Before (L22832-L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22832-L22833)

```diff
-             h: () => fs,
-             j: () => Gs
+             f: () => AF
```

#### 1273. `bundles/bloxd.io/main.js` (Changed code · before: `L22839` → after: `L22839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22839) · [Before (L22839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22839)

```diff
-             const Ys = null !== (ds = null !== (xs = fs(ss)) && void 0 !== xs ? xs : null === (Gs = /\bVersion\/(\d+)/.exec(ss)) || void 0 === Gs ? void 0 : Gs[1]) && void 0 !== ds ? ds : null,
+             const uF = null !== (cF = null !== (IF = KF(FF)) && void 0 !== IF ? IF : null === (AF = /\bVersion\/(\d+)/.exec(FF)) || void 0 === AF ? void 0 : AF[1]) && void 0 !== cF ? cF : null,
```

#### 1274. `bundles/bloxd.io/main.js` (Changed code · before: `L22843` → after: `L22843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22843) · [Before (L22843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22843)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 1275. `bundles/bloxd.io/main.js` (Changed code · before: `L22846-L22848` → after: `L22846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22846) · [Before (L22846-L22848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22846-L22848)

```diff
-             f: () => Ls,
-             g: () => Fs,
-             k: () => Vs,
+             i: () => YF,
```

#### 1276. `bundles/bloxd.io/main.js` (Changed code · before: `L22850` → after: `L22848-L22850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22848-L22850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22848-L22850) · [Before (L22850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22850)

```diff
-             m: () => is
+             n: () => zF,
+             p: () => kF,
+             q: () => JF
```

#### 1277. `bundles/bloxd.io/main.js` (Changed code · before: `L22852-L22855` → after: `L22852-L22855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22852-L22855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22852-L22855) · [Before (L22852-L22855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22852-L22855)

```diff
-           var fs = xs(910),
-             Bs = xs(117),
-             Gs = xs(1103),
-             Ys = xs(1110);
+           var KF = IF(934),
+             sF = IF(120),
+             AF = IF(1116),
+             uF = IF(1131);
```

#### 1278. `bundles/bloxd.io/main.js` (Changed code · before: `L22870` → after: `L22870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22870) · [Before (L22870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22870)

```diff
-             const Bs = (0, Gs.j)(ds);
+             const sF = (0, AF.f)(cF);
```

#### 1279. `bundles/bloxd.io/main.js` (Changed code · before: `L22888` → after: `L22888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22888) · [Before (L22888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22888)

```diff
-               return ws() && (ss = (0, Bs.getOperatingSystem)(), ds = navigator.userAgent, xs = Ks(), Gs = Ys.c, Xs = fs.d.ios26_app_webgpu_hold_v1, qs(ss, ds, xs, Gs) || "webgl_hold" === Xs && Ns(ss, xs, Gs))
+               return QF() && (FF = (0, sF.getOperatingSystem)(), cF = navigator.userAgent, IF = kF(), AF = uF.f, iF = KF.b.ios26_app_webgpu_hold_v1, rF(FF, cF, IF, AF) || "webgl_hold" === iF && GF(FF, IF, AF))
```

#### 1280. `bundles/bloxd.io/main.js` (Changed code · before: `L22897` → after: `L22897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22897) · [Before (L22897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22897)

```diff
-               return ws() && Ns((0, Bs.getOperatingSystem)(), Ks(), Ys.c)
+               return QF() && GF((0, sF.getOperatingSystem)(), kF(), uF.f)
```

#### 1281. `bundles/bloxd.io/main.js` (Changed code · before: `L22904` → after: `L22904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22904) · [Before (L22904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22904)

```diff
-             return "webgpu_packs_paused" === fs.d.ios26_app_webgpu_hold_v1 && Vs()
+             return "webgpu_packs_paused" === KF.b.ios26_app_webgpu_hold_v1 && zF()
```

#### 1282. `bundles/bloxd.io/main.js` (Changed code · before: `L22910` → after: `L22910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22910) · [Before (L22910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22910)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 1283. `bundles/bloxd.io/main.js` (Changed code · before: `L22912-L22914` → after: `L22912-L22914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22912-L22914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22912-L22914) · [Before (L22912-L22914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22912-L22914)

```diff
-             b: () => Fs,
-             c: () => is,
-             f: () => us
+             d: () => BF,
+             f: () => JF,
+             h: () => tF
```

#### 1284. `bundles/bloxd.io/main.js` (Changed code · before: `L22916-L22920` → after: `L22916-L22920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22916-L22920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22916-L22920) · [Before (L22916-L22920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22916-L22920)

```diff
-           var fs = xs(849),
-             Bs = xs(117),
-             Gs = xs(803),
-             Ys = xs(131),
-             Xs = xs(31);
+           var KF = IF(867),
+             sF = IF(120),
+             AF = IF(810),
+             uF = IF(128),
+             iF = IF(49);
```

#### 1285. `bundles/bloxd.io/main.js` (Changed code · before: `L22932-L22933` → after: `L22932-L22933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22932-L22933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22932-L22933) · [Before (L22932-L22933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22932-L22933)

```diff
-             } = null !== ss && void 0 !== ss ? ss : {};
-             return "string" === typeof ds && fs.u.test(ds) && Number.isSafeInteger(xs) && xs > 0
+             } = null !== FF && void 0 !== FF ? FF : {};
+             return "string" === typeof cF && KF.n.test(cF) && Number.isSafeInteger(IF) && IF > 0
```

#### 1286. `bundles/bloxd.io/main.js` (Changed code · before: `L22942` → after: `L22942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22942) · [Before (L22942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22942)

```diff
-                 return Ys.currentUrl.removeSearchParam(rs), Ys.currentUrl.removeSearchParam(Es), (0, Bs.isMobileApp)() && Ls(ss) ? (Xs.m.setItem(Ns, ss), ss) : (console.warn("Ignoring a mobile app install the analytics server would reject, or passed outside the apps", ss), null)
+                 return uF.currentUrl.removeSearchParam(bF), uF.currentUrl.removeSearchParam(oF), (0, sF.isMobileApp)() && YF(FF) ? (iF.i.setItem(GF, FF), FF) : (console.warn("Ignoring a mobile app install the analytics server would reject, or passed outside the apps", FF), null)
```

#### 1287. `bundles/bloxd.io/main.js` (Changed code · before: `L22944-L22945` → after: `L22944-L22945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22944-L22945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22944-L22945) · [Before (L22944-L22945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22944-L22945)

```diff
-               const ss = Xs.m.getItem(Ns);
-               return (0, Bs.isMobileApp)() && Ls(ss) ? ss : null
+               const FF = iF.i.getItem(GF);
+               return (0, sF.isMobileApp)() && YF(FF) ? FF : null
```

#### 1288. `bundles/bloxd.io/main.js` (Changed code · before: `L22950` → after: `L22950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22950) · [Before (L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22950)

```diff
-                 return Ys.currentUrl.removeSearchParam(qs), "mobileIos" === Gs.siteUsed && ws.test(ss) ? (Xs.m.setItem(Ks, ss), ss) : (console.warn("Ignoring an iOS version that isn't one, or passed outside the iOS app", ss), null)
+                 return uF.currentUrl.removeSearchParam(rF), "mobileIos" === AF.siteUsed && QF.test(FF) ? (iF.i.setItem(kF, FF), FF) : (console.warn("Ignoring an iOS version that isn't one, or passed outside the iOS app", FF), null)
```

#### 1289. `bundles/bloxd.io/main.js` (Changed code · before: `L22952-L22953` → after: `L22952-L22953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22952-L22953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22952-L22953) · [Before (L22952-L22953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22952-L22953)

```diff
-               const ss = Xs.m.getItem(Ks);
-               return "mobileIos" === Gs.siteUsed && "string" === typeof ss && ws.test(ss) ? ss : null
+               const FF = iF.i.getItem(kF);
+               return "mobileIos" === AF.siteUsed && "string" === typeof FF && QF.test(FF) ? FF : null
```

#### 1290. `bundles/bloxd.io/main.js` (Changed code · before: `L22966` → after: `L22966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22966) · [Before (L22966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22966)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , (FF, cF, IF) => {
```

#### 1291. `bundles/bloxd.io/main.js` (Changed code · before: `L22968-L22971` → after: `L22968-L22971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22968-L22971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22968-L22971) · [Before (L22968-L22971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22968-L22971)

```diff
-             b: () => Fs,
-             d: () => is,
-             e: () => Os,
-             g: () => Vs
+             c: () => BF,
+             g: () => JF,
+             k: () => SF,
+             l: () => zF
```

#### 1292. `bundles/bloxd.io/main.js` (Changed code · before: `L22973-L22976` → after: `L22973-L22976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22973-L22976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22973-L22976) · [Before (L22973-L22976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22973-L22976)

```diff
-           var fs = xs(447),
-             Bs = xs(1124),
-             Gs = xs(31),
-             Ys = xs(1128);
+           var KF = IF(440),
+             sF = IF(1138),
+             AF = IF(49),
+             uF = IF(1140);
```

#### 1293. `bundles/bloxd.io/main.js` (Changed code · before: `L22983` → after: `L22983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22983) · [Before (L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22983)

```diff
-             return ss ? (Bs = ds, qs.includes(Bs) ? ds : xs ? fs ? "bothNoticeDue" : "packNoticeDue" : fs ? "webGpuNoticeDue" : null) : null;
+             return FF ? (sF = cF, rF.includes(sF) ? cF : IF ? KF ? "bothNoticeDue" : "packNoticeDue" : KF ? "webGpuNoticeDue" : null) : null;
```

#### 1294. `bundles/bloxd.io/main.js` (Changed code · before: `L22990` → after: `L22990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22990) · [Before (L22990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22990)

```diff
-             return "packsOnly" === ss ? rs : Xs
+             return "packsOnly" === FF ? bF : iF
```

#### 1295. `bundles/bloxd.io/main.js` (Changed code · before: `L22997-L23000` → after: `L22997-L23000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22997-L23000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L22997-L23000) · [Before (L22997-L23000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L22997-L23000)

```diff
-                 xs = Gs.i.getItem(ds),
-                 Xs = "guard" === ss && (!0 === Gs.i.getItem(fs.Kc) || !0 === Gs.i.getItem(Ys.b)),
-                 rs = !(!0 === Gs.i.getItem(Es)) && !0 === Gs.i.getItem(Bs.b);
-               Ks = Ns(null !== ss, xs, rs, Xs), null !== Ks && Ks !== xs && ("guard" === ss && (Gs.i.removeItem(fs.Kc), Gs.i.removeItem(Ys.b)), Gs.i.setItem(ds, Ks))
+                 IF = AF.g.getItem(cF),
+                 iF = "guard" === FF && (!0 === AF.g.getItem(KF.tc) || !0 === AF.g.getItem(uF.e)),
+                 bF = !(!0 === AF.g.getItem(oF)) && !0 === AF.g.getItem(sF.b);
+               kF = GF(null !== FF, IF, bF, iF), null !== kF && kF !== IF && ("guard" === FF && (AF.g.removeItem(KF.tc), AF.g.removeItem(uF.e)), AF.g.setItem(cF, kF))
```

#### 1296. `bundles/bloxd.io/main.js` (Changed code · before: `L23016` → after: `L23016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23016) · [Before (L23016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23016)

```diff
-             null !== ss && ("webGpu" !== ss && Gs.i.setItem(Es, !0), Ks = "paused", Gs.i.setItem(Ls(ws), Ks))
+             null !== FF && ("webGpu" !== FF && AF.g.setItem(oF, !0), kF = "paused", AF.g.setItem(YF(QF), kF))
```

#### 1297. `bundles/bloxd.io/main.js` (Changed code · before: `L23018` → after: `L23018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23018) · [Before (L23018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23018)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 1298. `bundles/bloxd.io/main.js` (Changed code · before: `L23023` → after: `L23023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23023) · [Before (L23023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23023)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , (FF, cF, IF) => {
```

#### 1299. `bundles/bloxd.io/main.js` (Changed code · before: `L23025` → after: `L23025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23025) · [Before (L23025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23025)

```diff
-             b: () => fs
+             e: () => KF
```

#### 1300. `bundles/bloxd.io/main.js` (Changed code · before: `L23028` → after: `L23028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23028) · [Before (L23028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23028)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 1301. `bundles/bloxd.io/main.js` (Changed code · before: `L23032-L23033` → after: `L23032-L23033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23032-L23033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23032-L23033) · [Before (L23032-L23033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23032-L23033)

```diff
-           var fs = xs(1143);
-           const Bs = "undefined" !== typeof navigator && (Gs = navigator.userAgent, (0, fs.c)(Gs));
+           var KF = IF(1148);
+           const sF = "undefined" !== typeof navigator && (AF = navigator.userAgent, (0, KF.e)(AF));
```

#### 1302. `bundles/bloxd.io/main.js` (Changed code · before: `L23035` → after: `L23035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23035) · [Before (L23035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23035)

```diff
-         }, , , , , , , (ss, ds, xs) => {
+         }, , (FF, cF, IF) => {
```

#### 1303. `bundles/bloxd.io/main.js` (Changed code · before: `L23040` → after: `L23040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23040) · [Before (L23040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23040)

```diff
-             c: () => fs
+             e: () => KF
```

#### 1304. `bundles/bloxd.io/main.js` (Changed code · before: `L23042` → after: `L23042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23042) · [Before (L23042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23042)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , (FF, cF, IF) => {
```

#### 1305. `bundles/bloxd.io/main.js` (Changed code · before: `L23044` → after: `L23044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23044) · [Before (L23044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23044)

```diff
-             b: () => fs
+             e: () => KF
```

#### 1306. `bundles/bloxd.io/main.js` (Changed code · before: `L23051` → after: `L23051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23051) · [Before (L23051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23051)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 1307. `bundles/bloxd.io/main.js` (Changed code · before: `L23055-L23056` → after: `L23054-L23056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23054-L23056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23054-L23056) · [Before (L23055-L23056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23055-L23056)

```diff
-             g: () => Gs,
-             i: () => Bs
+             h: () => KF,
+             l: () => AF,
+             p: () => sF
```

#### 1308. `bundles/bloxd.io/main.js` (Changed code · before: `L23062` → after: `L23062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23062) · [Before (L23062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23062)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 1309. `bundles/bloxd.io/main.js` (Changed code · before: `L23065-L23067` → after: `L23066-L23067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23066-L23067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23066-L23067) · [Before (L23065-L23067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23065-L23067)

```diff
-             i: () => Vs,
-             k: () => Fs,
-             l: () => Ls
+             g: () => BF,
+             j: () => YF
```

#### 1310. `bundles/bloxd.io/main.js` (Changed code · before: `L23069-L23074` → after: `L23069-L23074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23069-L23074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23069-L23074) · [Before (L23069-L23074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23069-L23074)

```diff
-           var fs = xs(447),
-             Bs = xs(1163),
-             Gs = xs(1183),
-             Ys = xs(910),
-             Xs = xs(31),
-             rs = xs(1205);
+           var KF = IF(440),
+             sF = IF(1169),
+             AF = IF(1186),
+             uF = IF(934),
+             iF = IF(49),
+             bF = IF(1203);
```

#### 1311. `bundles/bloxd.io/main.js` (Changed code · before: `L23078` → after: `L23078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23078) · [Before (L23078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23078)

```diff
-             return "new" === ss ? "on" === Ys.d.mobile_action_buttons_v2 : "kept_on" === ss
+             return "new" === FF ? "on" === uF.b.mobile_action_buttons_v2 : "kept_on" === FF
```

#### 1312. `bundles/bloxd.io/main.js` (Changed code · before: `L23083` → after: `L23083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23083) · [Before (L23083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23083)

```diff
-               cameraFOV: Gs.c,
+               cameraFOV: AF.b,
```

#### 1313. `bundles/bloxd.io/main.js` (Changed code · before: `L23090` → after: `L23090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23090) · [Before (L23090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23090)

```diff
-               touchEdgeGuard: "off" !== Ys.d.mobile_edge_guard_v1
+               touchEdgeGuard: "off" !== uF.b.mobile_edge_guard_v1
```

#### 1314. `bundles/bloxd.io/main.js` (Changed code · before: `L23095` → after: `L23095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23095) · [Before (L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23095)

```diff
-             return "long" === Ys.d.mobile_edge_guard_v1
+             return "long" === uF.b.mobile_edge_guard_v1
```

#### 1315. `bundles/bloxd.io/main.js` (Changed code · before: `L23101` → after: `L23101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23101) · [Before (L23101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23101)

```diff
-             return Ns() ? ws : Ks
+             return GF() ? QF : kF
```

#### 1316. `bundles/bloxd.io/main.js` (Changed code · before: `L23109` → after: `L23109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23109) · [Before (L23109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23109)

```diff
-                 return [xs, null !== (ds = Xs.i.getItem(xs)) && void 0 !== ds ? ds : fs]
+                 return [IF, null !== (cF = iF.g.getItem(IF)) && void 0 !== cF ? cF : KF]
```

#### 1317. `bundles/bloxd.io/main.js` (Changed code · before: `L23111` → after: `L23111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23111) · [Before (L23111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23111)

```diff
-             return ds.cameraFOVPortrait = (0, rs.m)(), fs.Ub.includes(ds.joystickMode) || (console.warn("Dropping stored joystick mode", ds.joystickMode), Xs.i.removeItem("joystickMode"), ds.joystickMode = ss.joystickMode), ds
+             return cF.cameraFOVPortrait = (0, bF.l)(), KF.Lb.includes(cF.joystickMode) || (console.warn("Dropping stored joystick mode", cF.joystickMode), iF.g.removeItem("joystickMode"), cF.joystickMode = FF.joystickMode), cF
```

#### 1318. `bundles/bloxd.io/main.js` (Changed code · before: `L23116-L23119` → after: `L23116-L23119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23116-L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23116-L23119) · [Before (L23116-L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23116-L23119)

```diff
-               fs = (0, rs.c)(),
-               Bs = (0, rs.q)();
-             for (const Gs of Object.keys(xs)) ss[Gs] !== ds[Gs] && "cameraFOVPortrait" !== Gs && (ss[Gs] === xs[Gs] ? Xs.i.removeItem(Gs) : Xs.i.setItem(Gs, ss[Gs]));
-             (0, rs.s)(ss, ds, fs, Bs)
+               KF = (0, bF.b)(),
+               sF = (0, bF.s)();
+             for (const AF of Object.keys(IF)) FF[AF] !== cF[AF] && "cameraFOVPortrait" !== AF && (FF[AF] === IF[AF] ? iF.g.removeItem(AF) : iF.g.setItem(AF, FF[AF]));
+             (0, bF.u)(FF, cF, KF, sF)
```

#### 1319. `bundles/bloxd.io/main.js` (Changed code · before: `L23125-L23128` → after: `L23125-L23128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23125-L23128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23125-L23128) · [Before (L23125-L23128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23125-L23128)

```diff
-           var fs = xs(912),
-             Bs = xs(117),
-             Gs = xs(31),
-             Ys = xs(1168);
+           var KF = IF(938),
+             sF = IF(120),
+             AF = IF(49),
+             uF = IF(1177);
```

#### 1320. `bundles/bloxd.io/main.js` (Changed code · before: `L23135` → after: `L23135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23135) · [Before (L23135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23135)

```diff
-               const ss = parseFloat(Gs.i.getItem(rs));
+               const FF = parseFloat(AF.g.getItem(bF));
```

#### 1321. `bundles/bloxd.io/main.js` (Changed code · before: `L23141` → after: `L23141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23141) · [Before (L23141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23141)

```diff
-             return null !== ds ? "on" === ds ? "kept_on" : "kept_off" : ss && null === Gs.i.getItem("touchActionButtons") ? Bs.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
+             return null !== cF ? "on" === cF ? "kept_on" : "kept_off" : FF && null === AF.g.getItem("touchActionButtons") ? sF.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
```

#### 1322. `bundles/bloxd.io/main.js` (Changed code · before: `L23146-L23150` → after: `L23146-L23150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23146-L23150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23146-L23150) · [Before (L23146-L23150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23146-L23150)

```diff
-               const ds = Gs.i.getItem(Xs);
-               "new" === (ss = ds) || "kept_on" === ss || "kept_off" === ss || "excluded" === ss ? Es = ds : (Es = qs(Ys.A), "new" !== Es || function() {
-                 const ss = Gs.i.setItem(Xs, "new");
-                 return Gs.i.removeItem(Xs), ss
-               }() || (Es = "excluded"), Ys.l.then(Ks))
+               const cF = AF.g.getItem(iF);
+               "new" === (FF = cF) || "kept_on" === FF || "kept_off" === FF || "excluded" === FF ? oF = cF : (oF = rF(uF.D), "new" !== oF || function() {
+                 const FF = AF.g.setItem(iF, "new");
+                 return AF.g.removeItem(iF), FF
+               }() || (oF = "excluded"), uF.p.then(kF))
```

#### 1323. `bundles/bloxd.io/main.js` (Changed code · before: `L23157` → after: `L23157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23157) · [Before (L23157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23157)

```diff
-             Es = qs(ss), Gs.i.setItem(Xs, Es) || "new" !== Es || (Es = "excluded")
+             oF = rF(FF), AF.g.setItem(iF, oF) || "new" !== oF || (oF = "excluded")
```

#### 1324. `bundles/bloxd.io/main.js` (Changed code · before: `L23159` → after: `L23159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23159) · [Before (L23159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23159)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , , , , , , , (FF, cF, IF) => {
```

#### 1325. `bundles/bloxd.io/main.js` (Changed code · before: `L23162-L23163` → after: `L23162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23162) · [Before (L23162-L23163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23162-L23163)

```diff
-             f: () => us,
-             i: () => es,
+             h: () => tF,
```

#### 1326. `bundles/bloxd.io/main.js` (Changed code · before: `L23165-L23166` → after: `L23164-L23165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23164-L23165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23164-L23165) · [Before (L23165-L23166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23165-L23166)

```diff
-             o: () => Rs,
-             q: () => vs,
+             p: () => yF,
+             s: () => fF,
```

#### 1327. `bundles/bloxd.io/main.js` (Changed code · before: `L23168-L23171` → after: `L23167-L23171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23167-L23171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23167-L23171) · [Before (L23168-L23171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23168-L23171)

```diff
-             w: () => ls,
-             A: () => Cs,
-             E: () => cs,
-             H: () => os
+             v: () => aF,
+             z: () => HF,
+             D: () => dF,
+             H: () => LF,
+             J: () => OF
```

#### 1328. `bundles/bloxd.io/main.js` (Changed code · before: `L23173-L23175` → after: `L23173-L23175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23173-L23175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23173-L23175) · [Before (L23173-L23175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23173-L23175)

```diff
-           var fs = xs(1094),
-             Bs = xs(1026),
-             Gs = xs(809),
+           var KF = IF(1110),
+             sF = IF(1046),
+             AF = IF(812),
```

#### 1329. `bundles/bloxd.io/main.js` (Changed code · before: `L23177-L23178` → after: `L23177-L23178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23177-L23178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23177-L23178) · [Before (L23177-L23178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23177-L23178)

```diff
-             Xs = xs(31),
-             rs = xs(1176);
+             iF = IF(49),
+             bF = IF(1180);
```

#### 1330. `bundles/bloxd.io/main.js` (Changed code · before: `L23180-L23182` → after: `L23180-L23182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23180-L23182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23180-L23182) · [Before (L23180-L23182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23180-L23182)

```diff
-           var qs = xs(117),
-             Ns = xs(935),
-             Ks = xs(1086);
+           var rF = IF(120),
+             GF = IF(958),
+             kF = IF(1101);
```

#### 1331. `bundles/bloxd.io/main.js` (Changed code · before: `L23190-L23191` → after: `L23190-L23191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23190-L23191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23190-L23191) · [Before (L23190-L23191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23190-L23191)

```diff
-             const ds = Xs.c.getItem(ss);
-             return (0, Xs.r)(ds) ? ds : null
+             const cF = iF.d.getItem(FF);
+             return (0, iF.n)(cF) ? cF : null
```

#### 1332. `bundles/bloxd.io/main.js` (Changed code · before: `L23195-L23196` → after: `L23195-L23196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23195-L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23195-L23196) · [Before (L23195-L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23195-L23196)

```diff
-             const ss = Xs.i.getItem(Ks.c);
-             return "string" === typeof ss ? ss : null
+             const FF = iF.g.getItem(kF.d);
+             return "string" === typeof FF ? FF : null
```

#### 1333. `bundles/bloxd.io/main.js` (Changed code · before: `L23209` → after: `L23209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23209) · [Before (L23209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23209)

```diff
-             return null !== (ss = null !== (ds = Os(Ks.e, ws)) && void 0 !== ds ? ds : Os(Ks.i, Ls)) && void 0 !== ss ? ss : function() {
+             return null !== (FF = null !== (cF = SF(kF.e, QF)) && void 0 !== cF ? cF : SF(kF.f, YF)) && void 0 !== FF ? FF : function() {
```

#### 1334. `bundles/bloxd.io/main.js` (Changed code · before: `L23211` → after: `L23211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23211) · [Before (L23211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23211)

```diff
-                 ds = Xs.i.getItem(ws);
+                 cF = iF.g.getItem(QF);
```

#### 1335. `bundles/bloxd.io/main.js` (Changed code · before: `L23214` → after: `L23214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23214) · [Before (L23214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23214)

```diff
-                 recoveredGuestId: "string" === typeof ds ? ds : null
+                 recoveredGuestId: "string" === typeof cF ? cF : null
```

#### 1336. `bundles/bloxd.io/main.js` (Changed code · before: `L23221` → after: `L23221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23221) · [Before (L23221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23221)

```diff
-             return null !== (ss = null === (ds = ps()) || void 0 === ds ? void 0 : ds.token) && void 0 !== ss ? ss : null
+             return null !== (FF = null === (cF = VF()) || void 0 === cF ? void 0 : cF.token) && void 0 !== FF ? FF : null
```

#### 1337. `bundles/bloxd.io/main.js` (Changed code · before: `L23225` → after: `L23225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23225) · [Before (L23225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23225)

```diff
-             return (0, fs.g)((0, Bs.f)(), (0, Bs.f)(), (0, Bs.f)())
+             return (0, KF.h)((0, sF.e)(), (0, sF.e)(), (0, sF.e)())
```

#### 1338. `bundles/bloxd.io/main.js` (Changed code · before: `L23230` → after: `L23230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23230) · [Before (L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23230)

```diff
-             return null !== (ds = null === (xs = (0, fs.c)(ss)) || void 0 === xs ? void 0 : xs.x) && void 0 !== ds ? ds : null
+             return null !== (cF = null === (IF = (0, KF.b)(FF)) || void 0 === IF ? void 0 : IF.x) && void 0 !== cF ? cF : null
```

#### 1339. `bundles/bloxd.io/main.js` (Changed code · before: `L23237-L23238` → after: `L23237-L23238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23237-L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23237-L23238) · [Before (L23237-L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23237-L23238)

```diff
-             const xs = null !== (ss = (0, Ks.m)()) && void 0 !== ss ? ss : gs();
-             return (0, Ks.q)(xs), xs
+             const IF = null !== (FF = (0, kF.g)()) && void 0 !== FF ? FF : RF();
+             return (0, kF.l)(IF), IF
```

#### 1340. `bundles/bloxd.io/main.js` (Changed code · before: `L23243` → after: `L23243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23243) · [Before (L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23243)

```diff
-             Xs.c.setItem(ss, xs.token, fs), null !== xs.recoveredGuestId ? Xs.c.setItem(ds, xs.recoveredGuestId, fs) : null !== Fs(ds) && Xs.c.removeItem(ds, fs)
+             iF.d.setItem(FF, IF.token, KF), null !== IF.recoveredGuestId ? iF.d.setItem(cF, IF.recoveredGuestId, KF) : null !== BF(cF) && iF.d.removeItem(cF, KF)
```

#### 1341. `bundles/bloxd.io/main.js` (Changed code · before: `L23247` → after: `L23247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23247) · [Before (L23247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23247)

```diff
-             Xs.i.setItem(Ks.c, ss.token), null !== ss.recoveredGuestId ? Xs.i.setItem(ws, ss.recoveredGuestId) : Xs.i.removeItem(ws)
+             iF.g.setItem(kF.d, FF.token), null !== FF.recoveredGuestId ? iF.g.setItem(QF, FF.recoveredGuestId) : iF.g.removeItem(QF)
```

#### 1342. `bundles/bloxd.io/main.js` (Changed code · before: `L23257-L23260` → after: `L23257-L23260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23257-L23260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23257-L23260) · [Before (L23257-L23260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23257-L23260)

```diff
-               null !== Fs(Ks.i) && Xs.c.removeItem(Ks.i, Vs);
-               null !== Fs(Ls) && Xs.c.removeItem(Ls, Vs);
-               null !== is() && (Xs.i.removeItem(Ks.c), Xs.i.removeItem(ws))
-             }() : (Ss(Ks.i, Ls, fs, Vs), bs(fs)) : (0, qs.isMobileApp)() && bs(fs)
+               null !== BF(kF.f) && iF.d.removeItem(kF.f, zF);
+               null !== BF(YF) && iF.d.removeItem(YF, zF);
+               null !== JF() && (iF.g.removeItem(kF.d), iF.g.removeItem(QF))
+             }() : (MF(kF.f, YF, KF, zF), eF(KF)) : (0, rF.isMobileApp)() && eF(KF)
```

#### 1343. `bundles/bloxd.io/main.js` (Changed code · before: `L23264` → after: `L23264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23264) · [Before (L23264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23264)

```diff
-             (0, Ks.q)(null), Ws(ss, ds.fromRecovery), Zs.keep(Hs(ss))
+             (0, kF.l)(null), DF(FF, cF.fromRecovery), TF.keep(CF(FF))
```

#### 1344. `bundles/bloxd.io/main.js` (Changed code · before: `L23272` → after: `L23272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23272) · [Before (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23272)

```diff
-               accountId: null !== (ds = es(ss)) && void 0 !== ds ? ds : void 0
+               accountId: null !== (cF = pF(FF)) && void 0 !== cF ? cF : void 0
```

#### 1345. `bundles/bloxd.io/main.js` (Changed code · before: `L23278-L23279` → after: `L23278-L23279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23278-L23279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23278-L23279) · [Before (L23278-L23279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23278-L23279)

```diff
-             const fs = null !== (ds = null === (xs = ps()) || void 0 === xs ? void 0 : xs.recoveredGuestId) && void 0 !== ds ? ds : null;
-             return null !== fs && es(ss) === fs ? fs : null
+             const KF = null !== (cF = null === (IF = VF()) || void 0 === IF ? void 0 : IF.recoveredGuestId) && void 0 !== cF ? cF : null;
+             return null !== KF && pF(FF) === KF ? KF : null
```

#### 1346. `bundles/bloxd.io/main.js` (Changed code · before: `L23283` → after: `L23283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23283) · [Before (L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23283)

```diff
-             return (0, Ks.q)(null), Xs.c.removeItem(Ks.e), Xs.c.removeItem(ws), Xs.c.removeItem(Ks.i, Vs), Xs.c.removeItem(Ls, Vs), Xs.i.removeItem(Ks.c), Xs.i.removeItem(ws), Zs.keep(null)
+             return (0, kF.l)(null), iF.d.removeItem(kF.e), iF.d.removeItem(QF), iF.d.removeItem(kF.f, zF), iF.d.removeItem(YF, zF), iF.g.removeItem(kF.d), iF.g.removeItem(QF), TF.keep(null)
```

#### 1347. `bundles/bloxd.io/main.js` (Changed code · before: `L23289` → after: `L23289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23289) · [Before (L23289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23289)

```diff
-                 this.loadBridge = ss, this.page = ds, this.appHello = xs, this.repliesWithHello = fs, this.read = !1, this.conflicting = null, this.er = void 0, this.wanted = void 0, this.lastStore = Promise.resolve(), this.listeners = new Set, this.markReplied = () => {}, this.r … [truncated]
+                 this.loadBridge = FF, this.page = cF, this.appHello = IF, this.repliesWithHello = KF, this.read = !1, this.conflicting = null, this.nu = void 0, this.wanted = void 0, this.lastStore = Promise.resolve(), this.listeners = new Set, this.markReplied = () => {}, this.r … [truncated]
```

#### 1348. `bundles/bloxd.io/main.js` (Changed code · before: `L23307` → after: `L23307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23307) · [Before (L23307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23307)

```diff
-                   xs = this.er;
+                   IF = this.nu;
```

#### 1349. `bundles/bloxd.io/main.js` (Changed code · before: `L23342` → after: `L23342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23342) · [Before (L23342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23342)

```diff
-                 await this.waitForReply(), void 0 === this.er && this.sync(), await this.lastStore
+                 await this.waitForReply(), void 0 === this.nu && this.sync(), await this.lastStore
```

#### 1350. `bundles/bloxd.io/main.js` (Changed code · before: `L23345` → after: `L23345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23345) · [Before (L23345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23345)

```diff
-                 this.read || Xs.i.setItem(Es, ss)
+                 this.read || iF.g.setItem(oF, FF)
```

#### 1351. `bundles/bloxd.io/main.js` (Changed code · before: `L23354` → after: `L23354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23354) · [Before (L23354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23354)

```diff
-                   unread: Xs.i.getItem(Es) === ds
+                   unread: iF.g.getItem(oF) === cF
```

#### 1352. `bundles/bloxd.io/main.js` (Changed code · before: `L23375` → after: `L23375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23375) · [Before (L23375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23375)

```diff
-                     await ds.request("guestBackup.store", null !== ss && void 0 !== ss ? ss : {
+                     await cF.request("guestBackup.store", null !== FF && void 0 !== FF ? FF : {
```

#### 1353. `bundles/bloxd.io/main.js` (Changed code · before: `L23378` → after: `L23378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23378) · [Before (L23378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23378)

```diff
-                     }), this.er = ss, null !== ss && ss.accountId === Xs.i.getItem(Es) && Xs.i.removeItem(Es)
+                     }), this.nu = FF, null !== FF && FF.accountId === iF.g.getItem(oF) && iF.g.removeItem(oF)
```

#### 1354. `bundles/bloxd.io/main.js` (Changed code · before: `L23380` → after: `L23380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23380) · [Before (L23380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23380)

```diff
-                     this.er = void 0, console.error("The app's guest token backup may keep an outdated token, as storing the current one failed:", ds)
+                     this.nu = void 0, console.error("The app's guest token backup may keep an outdated token, as storing the current one failed:", cF)
```

#### 1355. `bundles/bloxd.io/main.js` (Changed code · before: `L23386-L23387` → after: `L23386-L23387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23386-L23387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23386-L23387) · [Before (L23386-L23387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23386-L23387)

```diff
-                 const ds = this.er;
-                 return void 0 === ds || null === ss || null === ds ? ds === ss : ds.token === ss.token && ds.fromRecovery === ss.fromRecovery && ds.accountId === ss.accountId
+                 const cF = this.nu;
+                 return void 0 === cF || null === FF || null === cF ? cF === FF : cF.token === FF.token && cF.fromRecovery === FF.fromRecovery && cF.accountId === FF.accountId
```

#### 1356. `bundles/bloxd.io/main.js` (Changed code · before: `L23390` → after: `L23390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23390) · [Before (L23390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23390)

```diff
-                 this.read = !0, this.er = ss;
+                 this.read = !0, this.nu = FF;
```

#### 1357. `bundles/bloxd.io/main.js` (Changed code · before: `L23398` → after: `L23398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23398) · [Before (L23398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23398)

```diff
-                 return null !== xs && (null !== fs && fs.accountId !== xs.accountId ? (this.conflicting = xs, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (Xs.i.removeItem(Es), null === fs && (this.page.re … [truncated]
+                 return null !== IF && (null !== KF && KF.accountId !== IF.accountId ? (this.conflicting = IF, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (iF.g.removeItem(oF), null === KF && (this.page.re … [truncated]
```

#### 1358. `bundles/bloxd.io/main.js` (Changed code · before: `L23402` → after: `L23402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23402) · [Before (L23402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23402)

```diff
-                 return this.repliesWithHello || this.listsGuestBackup() || null !== ss && (0, Ys.m)(ss, "storeAccount")
+                 return this.repliesWithHello || this.listsGuestBackup() || null !== FF && (0, uF.p)(FF, "storeAccount")
```

#### 1359. `bundles/bloxd.io/main.js` (Changed code · before: `L23405` → after: `L23405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23405) · [Before (L23405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23405)

```diff
-                 return null !== this.appHello && (0, Ys.m)(this.appHello, "guestBackup")
+                 return null !== this.appHello && (0, uF.p)(this.appHello, "guestBackup")
```

#### 1360. `bundles/bloxd.io/main.js` (Changed code · before: `L23410` → after: `L23410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23410) · [Before (L23410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23410)

```diff
-             }((async () => (await Promise.resolve().then((() => xs(2037)))).appBridge), {
+             }((async () => (await Promise.resolve().then((() => IF(1967)))).appBridge), {
```

#### 1361. `bundles/bloxd.io/main.js` (Changed code · before: `L23423` → after: `L23423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23423) · [Before (L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23423)

```diff
-             }, ys, Ts && null === ys && (0, Gs.f)(), Ts ? (0, Gs.i)() : void 0),
+             }, PF, qF && null === PF && (0, AF.e)(), qF ? (0, AF.i)() : void 0),
```

#### 1362. `bundles/bloxd.io/main.js` (Changed code · before: `L23428` → after: `L23428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23428) · [Before (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23428)

```diff
-           function as(ss) {
+           function lF(FF) {
```

#### 1363. `bundles/bloxd.io/main.js` (Changed code · before: `L23433` → after: `L23433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23433) · [Before (L23433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23433)

```diff
-             return await As, null !== (ss = us()) && void 0 !== ss ? ss : as(Rs())
+             return await XF, null !== (FF = tF()) && void 0 !== FF ? FF : lF(fF())
```

#### 1364. `bundles/bloxd.io/main.js` (Changed code · before: `L23437` → after: `L23437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23437) · [Before (L23437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23437)

```diff
-             const ss = as(gs());
+             const FF = lF(RF());
```

#### 1365. `bundles/bloxd.io/main.js` (Changed code · before: `L23442-L23443` → after: `L23442-L23443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23442-L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23442-L23443) · [Before (L23442-L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23442-L23443)

```diff
-           Cs || null !== Fs(Ks.e) || console.warn(null === Fs(Ks.i) ? "Using the guest account's local storage backup, as its cookie was lost" : "Using the guest account's partitioned cookie, as its cookie was lost")
-         }, , , , , , , , (ss, ds, xs) => {
+           dF || null !== BF(kF.e) || console.warn(null === BF(kF.f) ? "Using the guest account's local storage backup, as its cookie was lost" : "Using the guest account's partitioned cookie, as its cookie was lost")
+         }, , , (FF, cF, IF) => {
```

#### 1366. `bundles/bloxd.io/main.js` (Changed code · before: `L23447-L23448` → after: `L23447-L23448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23447-L23448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23447-L23448) · [Before (L23447-L23448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23447-L23448)

```diff
-             h: () => fs,
-             j: () => Ys
+             g: () => KF,
+             i: () => uF
```

#### 1367. `bundles/bloxd.io/main.js` (Changed code · before: `L23462` → after: `L23462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23462) · [Before (L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23462)

```diff
-                 this.zE()
+                 this.mG()
```

#### 1368. `bundles/bloxd.io/main.js` (Changed code · before: `L23494` → after: `L23494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23494) · [Before (L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23494)

```diff
-         }, , , , , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 1369. `bundles/bloxd.io/main.js` (Changed code · before: `L23496-L23502` → after: `L23496-L23501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23496-L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23496-L23501) · [Before (L23496-L23502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23496-L23502)

```diff
-             C: () => Hs,
-             G: () => Ts,
-             H: () => ys,
-             K: () => Rs,
-             c: () => Ys,
-             g: () => rs,
-             h: () => Xs,
+             A: () => qF,
+             B: () => PF,
+             D: () => fF,
+             b: () => uF,
+             e: () => bF,
+             f: () => iF,
```

#### 1370. `bundles/bloxd.io/main.js` (Changed code · before: `L23506` → after: `L23505-L23506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23505-L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23505-L23506) · [Before (L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23506)

```diff
-             s: () => Us,
+             q: () => aF,
+             t: () => xF,
```

#### 1371. `bundles/bloxd.io/main.js` (Changed code · before: `L23508-L23509` → after: `L23508-L23509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23508-L23509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23508-L23509) · [Before (L23508-L23509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23508-L23509)

```diff
-             x: () => Ns,
-             y: () => gs
+             v: () => RF,
+             x: () => CF
```

#### 1372. `bundles/bloxd.io/main.js` (Changed code · before: `L23511` → after: `L23511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23511) · [Before (L23511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23511)

```diff
-           var fs = xs(1192);
+           var KF = IF(1191);
```

#### 1373. `bundles/bloxd.io/main.js` (Changed code · before: `L23528` → after: `L23528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23528) · [Before (L23528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23528)

```diff
-             return qs() && (0, fs.e)(Ns)
+             return rF() && (0, KF.i)(GF)
```

#### 1374. `bundles/bloxd.io/main.js` (Changed code · before: `L23562` → after: `L23562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23562) · [Before (L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23562)

```diff
-               Fs = document.documentElement.clientWidth, Es = Ks(), (0, fs.q)(ps), window.addEventListener("focusout", us)
+               BF = document.documentElement.clientWidth, oF = kF(), (0, KF.t)(VF), window.addEventListener("focusout", tF)
```

#### 1375. `bundles/bloxd.io/main.js` (Changed code · before: `L23569` → after: `L23569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23569) · [Before (L23569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23569)

```diff
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gs()) && null !== (ds = ss.cameraFOVPortrait) && void 0 !== ds ? ds : ss.cameraFOV
+             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RF()) && null !== (cF = FF.cameraFOVPortrait) && void 0 !== cF ? cF : FF.cameraFOV
```

#### 1376. `bundles/bloxd.io/main.js` (Changed code · before: `L23611` → after: `L23611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23611) · [Before (L23611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23611)

```diff
-             return ds > 0 && xs > 0 ? ds / xs : 1
+             return cF > 0 && IF > 0 ? cF / IF : 1
```

#### 1377. `bundles/bloxd.io/main.js` (Changed code · before: `L23622` → after: `L23622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23622) · [Before (L23622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23622)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 1378. `bundles/bloxd.io/main.js` (Changed code · before: `L23626-L23627` → after: `L23625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23625) · [Before (L23626-L23627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23626-L23627)

```diff
-             h: () => Ls,
-             j: () => Vs,
+             i: () => VF,
```

#### 1379. `bundles/bloxd.io/main.js` (Changed code · before: `L23629` → after: `L23627-L23629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23627-L23629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23627-L23629) · [Before (L23629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23629)

```diff
-             q: () => us
+             p: () => zF,
+             s: () => RF,
+             t: () => tF
```

#### 1380. `bundles/bloxd.io/main.js` (Changed code · before: `L23631-L23633` → after: `L23631-L23633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23631-L23633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23631-L23633) · [Before (L23631-L23633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23631-L23633)

```diff
-           var fs = xs(66),
-             Bs = xs(88),
-             Gs = xs(1201);
+           var KF = IF(83),
+             sF = IF(103),
+             AF = IF(1196);
```

#### 1381. `bundles/bloxd.io/main.js` (Changed code · before: `L23673` → after: `L23673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23673) · [Before (L23673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23673)

```diff
-             const ds = "function" === typeof window.matchMedia ? (0, Gs.h)("(orientation: portrait)", ss) : null;
+             const cF = "function" === typeof window.matchMedia ? (0, AF.l)("(orientation: portrait)", FF) : null;
```

#### 1382. `bundles/bloxd.io/main.js` (Changed code · before: `L23694` → after: `L23694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23694) · [Before (L23694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23694)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 1383. `bundles/bloxd.io/main.js` (Changed code · before: `L23697-L23698` → after: `L23697-L23698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23697-L23698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23697-L23698) · [Before (L23697-L23698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23697-L23698)

```diff
-             g: () => Ys,
-             h: () => Gs
+             i: () => uF,
+             l: () => AF
```

#### 1384. `bundles/bloxd.io/main.js` (Changed code · before: `L23700` → after: `L23700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23700) · [Before (L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23700)

```diff
-           var fs = xs(66);
+           var KF = IF(83);
```

#### 1385. `bundles/bloxd.io/main.js` (Changed code · before: `L23720` → after: `L23720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23720) · [Before (L23720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23720)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 1386. `bundles/bloxd.io/main.js` (Changed code · before: `L23722-L23725` → after: `L23722-L23725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23722-L23725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23722-L23725) · [Before (L23722-L23725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23722-L23725)

```diff
-             c: () => qs,
-             f: () => Ns,
-             j: () => Ls,
-             m: () => Vs,
+             b: () => rF,
+             e: () => GF,
+             h: () => YF,
+             l: () => zF,
```

#### 1387. `bundles/bloxd.io/main.js` (Changed code · before: `L23727-L23728` → after: `L23727-L23728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23727-L23728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23727-L23728) · [Before (L23727-L23728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23727-L23728)

```diff
-             q: () => ws,
-             s: () => Fs
+             s: () => QF,
+             u: () => BF
```

#### 1388. `bundles/bloxd.io/main.js` (Changed code · before: `L23730-L23732` → after: `L23730-L23732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23730-L23732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23730-L23732) · [Before (L23730-L23732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23730-L23732)

```diff
-           var fs = xs(1183),
-             Bs = xs(910),
-             Gs = xs(31);
+           var KF = IF(1186),
+             sF = IF(934),
+             AF = IF(49);
```

#### 1389. `bundles/bloxd.io/main.js` (Changed code · before: `L23738` → after: `L23738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23738) · [Before (L23738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23738)

```diff
-             return "wide" === Bs.d.portrait_fov_v1 ? Ys : fs.c
+             return "wide" === sF.b.portrait_fov_v1 ? uF : KF.b
```

#### 1390. `bundles/bloxd.io/main.js` (Changed code · before: `L23742` → after: `L23742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23742) · [Before (L23742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23742)

```diff
-             return null !== Gs.i.getItem("cameraFOV")
+             return null !== AF.g.getItem("cameraFOV")
```

#### 1391. `bundles/bloxd.io/main.js` (Changed code · before: `L23746` → after: `L23746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23746) · [Before (L23746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23746)

```diff
-             return null !== Gs.i.getItem("cameraFOVPortrait")
+             return null !== AF.g.getItem("cameraFOVPortrait")
```

#### 1392. `bundles/bloxd.io/main.js` (Changed code · before: `L23750-L23751` → after: `L23750-L23751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23750-L23751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23750-L23751) · [Before (L23750-L23751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23750-L23751)

```diff
-             const ss = Gs.i.getItem("cameraFOV");
-             return null !== ss && !0 !== Gs.i.getItem(Xs) ? ss : Es()
+             const FF = AF.g.getItem("cameraFOV");
+             return null !== FF && !0 !== AF.g.getItem(iF) ? FF : oF()
```

#### 1393. `bundles/bloxd.io/main.js` (Changed code · before: `L23755-L23756` → after: `L23755-L23756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23755-L23756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23755-L23756) · [Before (L23755-L23756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23755-L23756)

```diff
-             const ss = Gs.i.getItem(rs);
-             return "eligible" === ss || "saved" === ss ? ss : qs() || Ns() ? "saved" : "eligible"
+             const FF = AF.g.getItem(bF);
+             return "eligible" === FF || "saved" === FF ? FF : rF() || GF() ? "saved" : "eligible"
```

#### 1394. `bundles/bloxd.io/main.js` (Changed code · before: `L23765` → after: `L23765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23765) · [Before (L23765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23765)

```diff
-             return null !== (ss = Gs.i.getItem("cameraFOVPortrait")) && void 0 !== ss ? ss : Ks()
+             return null !== (FF = AF.g.getItem("cameraFOVPortrait")) && void 0 !== FF ? FF : kF()
```

#### 1395. `bundles/bloxd.io/main.js` (Changed code · before: `L23770` → after: `L23770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23770) · [Before (L23770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23770)

```diff
-             (Bs || ss.cameraFOVPortrait !== ds.cameraFOVPortrait) && Gs.i.setItem(rs, fs);
+             (sF || FF.cameraFOVPortrait !== cF.cameraFOVPortrait) && AF.g.setItem(bF, KF);
```

#### 1396. `bundles/bloxd.io/main.js` (Changed code · before: `L23772` → after: `L23772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23772) · [Before (L23772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23772)

```diff
-             Ys && !xs && Gs.i.setItem(Xs, !0), (ss.cameraFOVPortrait !== ds.cameraFOVPortrait || Ys) && (ss.cameraFOVPortrait === Ks() ? Gs.i.removeItem("cameraFOVPortrait") : Gs.i.setItem("cameraFOVPortrait", ss.cameraFOVPortrait))
+             uF && !IF && AF.g.setItem(iF, !0), (FF.cameraFOVPortrait !== cF.cameraFOVPortrait || uF) && (FF.cameraFOVPortrait === kF() ? AF.g.removeItem("cameraFOVPortrait") : AF.g.setItem("cameraFOVPortrait", FF.cameraFOVPortrait))
```

#### 1397. `bundles/bloxd.io/main.js` (Changed code · before: `L23774` → after: `L23774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23774) · [Before (L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23774)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 1398. `bundles/bloxd.io/main.js` (Changed code · before: `L23777` → after: `L23777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23777) · [Before (L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23777)

```diff
-             g: () => Ys
+             h: () => uF
```

#### 1399. `bundles/bloxd.io/main.js` (Changed code · before: `L23779` → after: `L23779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23779) · [Before (L23779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23779)

```diff
-           var fs = xs(31);
+           var KF = IF(49);
```

#### 1400. `bundles/bloxd.io/main.js` (Changed code · before: `L23783` → after: `L23783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23783) · [Before (L23783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23783)

```diff
-             return fs.i.getItem(Bs)
+             return KF.g.getItem(sF)
```

#### 1401. `bundles/bloxd.io/main.js` (Changed code · before: `L23787` → after: `L23787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23787) · [Before (L23787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23787)

```diff
-             null === ss ? fs.i.removeItem(Bs) : fs.i.setItem(Bs, ss)
+             null === FF ? KF.g.removeItem(sF) : KF.g.setItem(sF, FF)
```

#### 1402. `bundles/bloxd.io/main.js` (Changed code · before: `L23789` → after: `L23789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23789) · [Before (L23789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23789)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 1403. `bundles/bloxd.io/main.js` (Changed code · before: `L23796` → after: `L23796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23796) · [Before (L23796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23796)

```diff
-             Ys = `${fs}, ${Bs}`,
+             uF = `${KF}, ${sF}`,
```

#### 1404. `bundles/bloxd.io/main.js` (Changed code · before: `L23836` → after: `L23836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23836) · [Before (L23836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23836)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 1405. `bundles/bloxd.io/main.js` (Changed code · before: `L23839-L23841` → after: `L23839-L23841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23839-L23841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23839-L23841) · [Before (L23839-L23841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23839-L23841)

```diff
-             f: () => As,
-             j: () => as,
-             l: () => zs,
+             g: () => XF,
+             h: () => lF,
+             k: () => yF,
```

#### 1406. `bundles/bloxd.io/main.js` (Changed code · before: `L23843-L23844` → after: `L23843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23843) · [Before (L23843-L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23843-L23844)

```diff
-             r: () => Us,
-             s: () => Ts,
+             q: () => aF,
```

#### 1407. `bundles/bloxd.io/main.js` (Changed code · before: `L23846` → after: `L23845-L23846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23845-L23846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23845-L23846) · [Before (L23846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23846)

```diff
-             u: () => ls
+             w: () => PF,
+             x: () => HF
```

#### 1408. `bundles/bloxd.io/main.js` (Changed code · before: `L23848-L23849` → after: `L23848-L23852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23848-L23852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23848-L23852) · [Before (L23848-L23849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23848-L23849)

```diff
-           var fs = xs(1304),
-             Bs = xs(136),
+           var KF = IF(1292),
+             sF = IF(144),
+             AF = IF(1253),
+             uF = IF(1260),
+             iF = IF(1263),
```

#### 1409. `bundles/bloxd.io/main.js` (Changed code · before: `L23851-L23863` → after: `L23854-L23863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23854-L23863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23854-L23863) · [Before (L23851-L23863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23851-L23863)

```diff
-             Ys = xs(1271),
-             Xs = xs(1273),
-             rs = xs(1277),
-             Es = xs(1285),
-             qs = xs(1290),
-             Ns = xs(1299),
-             Ks = xs(803),
-             ws = xs(427),
-             Ls = xs(744),
-             Vs = xs(447),
-             Fs = xs(755),
-             is = xs(1224),
-             Os = xs(1249);
+             oF = IF(1272),
+             rF = IF(1274),
+             GF = IF(1288),
+             kF = IF(810),
+             QF = IF(401),
+             YF = IF(741),
+             zF = IF(440),
+             BF = IF(759),
+             JF = IF(1227),
+             SF = IF(1237);
```

#### 1410. `bundles/bloxd.io/main.js` (Changed code · before: `L23888` → after: `L23888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23888) · [Before (L23888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23888)

```diff
-             (0, ws.l)() || (0, Ks.isDiscordClient)() && ((0, ws.e)() ? (console.log("Discord: in discord preprod, loading preprod"), ss = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), ss = "bloxd.io"));
+             (0, QF.j)() || (0, kF.isDiscordClient)() && ((0, QF.e)() ? (console.log("Discord: in discord preprod, loading preprod"), FF = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), FF = "bloxd.io"));
```

#### 1411. `bundles/bloxd.io/main.js` (Changed code · before: `L23890-L23894` → after: `L23890-L23894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23890-L23894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23890-L23894) · [Before (L23890-L23894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23890-L23894)

```diff
-               crazyGamesNinetyNineNightsBundle: Gs.b,
-               coolmathgames: Ys.d,
-               preprod: Xs.b,
-               staging: rs.b,
-               "bloxd.io": Es.b
+               crazyGamesNinetyNineNightsBundle: AF.e,
+               coolmathgames: uF.c,
+               preprod: iF.e,
+               staging: bF.c,
+               "bloxd.io": oF.c
```

#### 1412. `bundles/bloxd.io/main.js` (Changed code · before: `L23900` → after: `L23900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23900) · [Before (L23900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23900)

```diff
-               } if (console.log(`Aggregator is ${ss}`), "bloxd.io" === ss && Os.f) return Hs = !0,
+               } if (console.log(`Aggregator is ${FF}`), "bloxd.io" === FF && SF.i) return CF = !0,
```

#### 1413. `bundles/bloxd.io/main.js` (Changed code · before: `L23907` → after: `L23907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23907) · [Before (L23907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23907)

```diff
-                   Gs = ss => !fs.has(ss) && !(0, Ls.P)(Bs.d[ss]) && (fs.add(ss), !0),
+                   AF = FF => !KF.has(FF) && !(0, YF.y)(sF.d[FF]) && (KF.add(FF), !0),
```

#### 1414. `bundles/bloxd.io/main.js` (Changed code · before: `L23925` → after: `L23925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23925) · [Before (L23925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23925)

```diff
-               }(Es.b);
+               }(oF.c);
```

#### 1415. `bundles/bloxd.io/main.js` (Changed code · before: `L23935` → after: `L23935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23935) · [Before (L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23935)

```diff
-                   return 0 !== ds ? Bs : 0 === xs ? [...Bs, us] : [...Bs, ...null !== (fs = gs[xs]) && void 0 !== fs ? fs : []]
+                   return 0 !== cF ? sF : 0 === IF ? [...sF, tF] : [...sF, ...null !== (KF = RF[IF]) && void 0 !== KF ? KF : []]
```

#### 1416. `bundles/bloxd.io/main.js` (Changed code · before: `L23944-L23945` → after: `L23944-L23945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23944-L23945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23944-L23945) · [Before (L23944-L23945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23944-L23945)

```diff
-               }(Es.b);
-               return xs = Es.b, cs = xs.homeRowSize + ps, ss
+               }(oF.c);
+               return IF = oF.c, LF = IF.homeRowSize + VF, FF
```

#### 1417. `bundles/bloxd.io/main.js` (Changed code · before: `L23952` → after: `L23952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23952) · [Before (L23952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23952)

```diff
-             return Hs ? Ss : Vs.mc
+             return CF ? MF : zF._b
```

#### 1418. `bundles/bloxd.io/main.js` (Changed code · before: `L23975-L23976` → after: `L23975-L23976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23975-L23976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23975-L23976) · [Before (L23975-L23976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23975-L23976)

```diff
-             const ds = null !== (ss = Cs().availableGameNamesWithVariation.categoryGroup) && void 0 !== ss ? ss : [];
-             return (0, qs.f)(ds)
+             const cF = null !== (FF = dF().availableGameNamesWithVariation.categoryGroup) && void 0 !== FF ? FF : [];
+             return (0, rF.l)(cF)
```

#### 1419. `bundles/bloxd.io/main.js` (Changed code · before: `L23986-L23988` → after: `L23986-L23988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23986-L23988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23986-L23988) · [Before (L23986-L23988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23986-L23988)

```diff
-           function as() {
-             const ss = (0, Ns.e)(Cs());
-             return fs.h.filter((ds => ss.includes(ds)))
+           function lF() {
+             const FF = (0, GF.d)(dF());
+             return KF.e.filter((cF => FF.includes(cF)))
```

#### 1420. `bundles/bloxd.io/main.js` (Changed code · before: `L23994-L23995` → after: `L23994-L23995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23994-L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23994-L23995) · [Before (L23994-L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23994-L23995)

```diff
-             const fs = new Set((0, Vs.Ac)(xs));
-             return [...new Set((0, Ns.e)(Cs()))].filter((ss => {
+             const KF = new Set((0, zF.lc)(IF));
+             return [...new Set((0, GF.d)(dF()))].filter((FF => {
```

#### 1421. `bundles/bloxd.io/main.js` (Changed code · before: `L23998` → after: `L23998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L23998) · [Before (L23998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L23998)

```diff
-               return !(0, Ls.P)(Gs) && (ds(Gs.title).toLowerCase().includes(xs) || ds(Gs.description).toLowerCase().includes(xs) || fs.has(Gs.type))
+               return !(0, YF.y)(AF) && (cF(AF.title).toLowerCase().includes(IF) || cF(AF.description).toLowerCase().includes(IF) || KF.has(AF.type))
```

#### 1422. `bundles/bloxd.io/main.js` (Changed code · before: `L24001` → after: `L24001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24001) · [Before (L24001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24001)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 1423. `bundles/bloxd.io/main.js` (Changed code · before: `L24004` → after: `L24004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24004) · [Before (L24004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24004)

```diff
-             c: () => is,
+             f: () => JF,
```

#### 1424. `bundles/bloxd.io/main.js` (Changed code · before: `L24006` → after: `L24006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24006) · [Before (L24006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24006)

```diff
-             i: () => Fs
+             j: () => BF
```

#### 1425. `bundles/bloxd.io/main.js` (Changed code · before: `L24008-L24011` → after: `L24008-L24011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24008-L24011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24008-L24011) · [Before (L24008-L24011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24008-L24011)

```diff
-           var fs = xs(1231),
-             Bs = xs(910),
-             Gs = xs(803),
-             Ys = xs(31);
+           var KF = IF(1229),
+             sF = IF(934),
+             AF = IF(810),
+             uF = IF(49);
```

#### 1426. `bundles/bloxd.io/main.js` (Changed code · before: `L24024` → after: `L24024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24024) · [Before (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24024)

```diff
-             qs = (0, fs.d)("cg_first_screen_v1", (() => (0, fs.h)("cg_first_screen_v1"))),
+             rF = (0, KF.b)("cg_first_screen_v1", (() => (0, KF.d)("cg_first_screen_v1"))),
```

#### 1427. `bundles/bloxd.io/main.js` (Changed code · before: `L24026` → after: `L24026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24026) · [Before (L24026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24026)

```diff
-             Ks = qs.inCohort ? Bs.d.cg_first_screen_v1 : null,
+             kF = rF.inCohort ? sF.b.cg_first_screen_v1 : null,
```

#### 1428. `bundles/bloxd.io/main.js` (Changed code · before: `L24030` → after: `L24030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24030) · [Before (L24030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24030)

```diff
-             return null !== Ks && Ks in rs ? Ks : null
+             return null !== kF && kF in bF ? kF : null
```

#### 1429. `bundles/bloxd.io/main.js` (Changed code · before: `L24034-L24035` → after: `L24034-L24035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24034-L24035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24034-L24035) · [Before (L24034-L24035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24034-L24035)

```diff
-             const ss = Ys.i.getItem(Xs);
-             return "number" === typeof ss && Number.isFinite(ss) ? ss : 0
+             const FF = uF.g.getItem(iF);
+             return "number" === typeof FF && Number.isFinite(FF) ? FF : 0
```

#### 1430. `bundles/bloxd.io/main.js` (Changed code · before: `L24039` → after: `L24039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24039) · [Before (L24039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24039)

```diff
-             null !== Ls() && Ys.i.setItem(Xs, Vs() + 1)
+             null !== YF() && uF.g.setItem(iF, zF() + 1)
```

#### 1431. `bundles/bloxd.io/main.js` (Changed code · before: `L24046` → after: `L24046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24046) · [Before (L24046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24046)

```diff
-         }, , , , , , , (ss, ds, xs) => {
+         }, , (FF, cF, IF) => {
```

#### 1432. `bundles/bloxd.io/main.js` (Changed code · before: `L24048-L24049` → after: `L24048-L24049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24048-L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24048-L24049) · [Before (L24048-L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24048-L24049)

```diff
-             d: () => Ks,
-             h: () => ws
+             b: () => kF,
+             d: () => QF
```

#### 1433. `bundles/bloxd.io/main.js` (Changed code · before: `L24051-L24056` → after: `L24051-L24056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24051-L24056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24051-L24056) · [Before (L24051-L24056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24051-L24056)

```diff
-           var fs = xs(1236),
-             Bs = xs(910),
-             Gs = xs(803),
-             Ys = xs(131),
-             Xs = xs(1240),
-             rs = xs(31);
+           var KF = IF(1231),
+             sF = IF(934),
+             AF = IF(810),
+             uF = IF(128),
+             iF = IF(1234),
+             bF = IF(49);
```

#### 1434. `bundles/bloxd.io/main.js` (Changed code · before: `L24065` → after: `L24065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24065) · [Before (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24065)

```diff
-             if ("undefined" === typeof window || !(0, Bs.i)(ss)) return {
+             if ("undefined" === typeof window || !(0, sF.g)(FF)) return {
```

#### 1435. `bundles/bloxd.io/main.js` (Changed code · before: `L24069` → after: `L24069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24069) · [Before (L24069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24069)

```diff
-             const xs = rs.i.getItem(Es[ss]);
+             const IF = bF.g.getItem(oF[FF]);
```

#### 1436. `bundles/bloxd.io/main.js` (Changed code · before: `L24075` → after: `L24075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24075) · [Before (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24075)

```diff
-               Gs = rs.i.setItem(Es[ss], fs ? "in" : "out"),
+               AF = bF.g.setItem(oF[FF], KF ? "in" : "out"),
```

#### 1437. `bundles/bloxd.io/main.js` (Changed code · before: `L24085-L24087` → after: `L24085-L24087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24085-L24087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24085-L24087) · [Before (L24085-L24087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24085-L24087)

```diff
-             if ("crazygames" !== Gs.siteUsed || "true" !== Ys.currentUrl.getSearchParam("isFirstSession") || !Xs.m || (0, fs.j)()) return !1;
-             if ((0, Gs.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === ss && "in" !== rs.i.getItem(Es.classic_home_v1);
-             const xs = null !== (ds = Ns) && void 0 !== ds ? ds : rs.i.getItem(qs);
+             if ("crazygames" !== AF.siteUsed || "true" !== uF.currentUrl.getSearchParam("isFirstSession") || !iF.i || (0, KF.f)()) return !1;
+             if ((0, AF.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === FF && "in" !== bF.g.getItem(oF.classic_home_v1);
+             const IF = null !== (cF = GF) && void 0 !== cF ? cF : bF.g.getItem(rF);
```

#### 1438. `bundles/bloxd.io/main.js` (Changed code · before: `L24092` → after: `L24092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24092) · [Before (L24092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24092)

```diff
-               const ds = rs.i.getItem(Es[ss]);
+               const cF = bF.g.getItem(oF[FF]);
```

#### 1439. `bundles/bloxd.io/main.js` (Changed code · before: `L24094` → after: `L24094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24094) · [Before (L24094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24094)

```diff
-             }(ws) && (!(0, Bs.i)(ws) || (Ns = Math.random() < .5 ? ss : ws, rs.i.setItem(qs, Ns), Ns === ss))
+             }(QF) && (!(0, sF.g)(QF) || (GF = Math.random() < .5 ? FF : QF, bF.g.setItem(rF, GF), GF === FF))
```

#### 1440. `bundles/bloxd.io/main.js` (Changed code · before: `L24096` → after: `L24096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24096) · [Before (L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24096)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , (FF, cF, IF) => {
```

#### 1441. `bundles/bloxd.io/main.js` (Changed code · before: `L24100-L24101` → after: `L24101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24101) · [Before (L24100-L24101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24100-L24101)

```diff
-             j: () => Xs,
-             n: () => qs
+             i: () => rF
```

#### 1442. `bundles/bloxd.io/main.js` (Changed code · before: `L24103-L24106` → after: `L24103-L24106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24103-L24106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24103-L24106) · [Before (L24103-L24106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24103-L24106)

```diff
-           var fs = xs(19),
-             Bs = xs(803),
-             Gs = xs(131),
-             Ys = xs(1240);
+           var KF = IF(34),
+             sF = IF(810),
+             AF = IF(128),
+             uF = IF(1234);
```

#### 1443. `bundles/bloxd.io/main.js` (Changed code · before: `L24109` → after: `L24109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24109) · [Before (L24109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24109)

```diff
-             return (0, Ys.s)() || Gs.currentUrl.hasSearchParam("g") || (0, Bs.is99NightsCrazyGamesBundle)()
+             return (0, uF.m)() || AF.currentUrl.hasSearchParam("g") || (0, sF.is99NightsCrazyGamesBundle)()
```

#### 1444. `bundles/bloxd.io/main.js` (Changed code · before: `L24119` → after: `L24119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24119) · [Before (L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24119)

```diff
-             let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys.s;
+             let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF.m;
```

#### 1445. `bundles/bloxd.io/main.js` (Changed code · before: `L24124` → after: `L24124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24124) · [Before (L24124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24124)

```diff
-             let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ys.s;
+             let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uF.m;
```

#### 1446. `bundles/bloxd.io/main.js` (Changed code · before: `L24138` → after: `L24138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24138) · [Before (L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24138)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 1447. `bundles/bloxd.io/main.js` (Changed code · before: `L24148-L24150` → after: `L24150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24150) · [Before (L24148-L24150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24148-L24150)

```diff
-             q: () => rs,
-             s: () => Xs,
-             u: () => Ys
+             n: () => uF
```

#### 1448. `bundles/bloxd.io/main.js` (Changed code · before: `L24167` → after: `L24167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24167) · [Before (L24167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24167)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 1449. `bundles/bloxd.io/main.js` (Changed code · before: `L24172` → after: `L24170-L24172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24170-L24172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24170-L24172) · [Before (L24172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24172)

```diff
-             f: () => Ks
+             g: () => bF,
+             h: () => rF,
+             i: () => kF
```

#### 1450. `bundles/bloxd.io/main.js` (Changed code · before: `L24174-L24178` → after: `L24174-L24178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24174-L24178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24174-L24178) · [Before (L24174-L24178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24174-L24178)

```diff
-           var fs = xs(910),
-             Bs = xs(1231),
-             Gs = xs(803),
-             Ys = xs(1252),
-             Xs = xs(31);
+           var KF = IF(934),
+             sF = IF(1229),
+             AF = IF(810),
+             uF = IF(1243),
+             iF = IF(49);
```

#### 1451. `bundles/bloxd.io/main.js` (Changed code · before: `L24180-L24181` → after: `L24180-L24181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24180-L24181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24180-L24181) · [Before (L24180-L24181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24180-L24181)

```diff
-           const Es = (0, Bs.d)("classic_home_v1", (function() {
-               return "crazygames" === Gs.siteUsed ? (0, Bs.h)("classic_home_v1") : Ys.g
+           const oF = (0, sF.b)("classic_home_v1", (function() {
+               return "crazygames" === AF.siteUsed ? (0, sF.d)("classic_home_v1") : uF.g
```

#### 1452. `bundles/bloxd.io/main.js` (Changed code · before: `L24184-L24186` → after: `L24184-L24186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24184-L24186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24184-L24186) · [Before (L24184-L24186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24184-L24186)

```diff
-             Ns = Es.inCohort ? fs.d.classic_home_v1 : null,
-             Ks = "classic" === Ns && !0 !== Xs.i.getItem(rs) && !(0, Gs.is99NightsCrazyGamesBundle)()
-         }, , , (ss, ds, xs) => {
+             GF = oF.inCohort ? KF.b.classic_home_v1 : null,
+             kF = "classic" === GF && !0 !== iF.g.getItem(bF) && !(0, AF.is99NightsCrazyGamesBundle)()
+         }, , , , , , (FF, cF, IF) => {
```

#### 1453. `bundles/bloxd.io/main.js` (Changed code · before: `L24191-L24196` → after: `L24191-L24196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24191-L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24191-L24196) · [Before (L24191-L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24191-L24196)

```diff
-           var fs = xs(1260),
-             Bs = xs(1236),
-             Gs = xs(117),
-             Ys = xs(1240),
-             Xs = xs(31),
-             rs = xs(1168);
+           var KF = IF(1249),
+             sF = IF(1231),
+             AF = IF(120),
+             uF = IF(1234),
+             iF = IF(49),
+             bF = IF(1177);
```

#### 1454. `bundles/bloxd.io/main.js` (Changed code · before: `L24200` → after: `L24200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24200) · [Before (L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24200)

```diff
-             return Gs.featureFlags.tellsNewPlayers && Ys.m && !(0, Bs.j)() && !fs.e
+             return AF.featureFlags.tellsNewPlayers && uF.i && !(0, sF.f)() && !KF.c
```

#### 1455. `bundles/bloxd.io/main.js` (Changed code · before: `L24204` → after: `L24204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24204) · [Before (L24204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24204)

```diff
-             const ss = Xs.i.getItem(Es);
+             const FF = iF.g.getItem(oF);
```

#### 1456. `bundles/bloxd.io/main.js` (Changed code · before: `L24207` → after: `L24207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24207) · [Before (L24207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24207)

```diff
-           const Ks = "undefined" !== typeof window && rs.A && qs() && !Ns(),
+           const kF = "undefined" !== typeof window && bF.D && rF() && !GF(),
```

#### 1457. `bundles/bloxd.io/main.js` (Changed code · before: `L24210-L24211` → after: `L24210-L24211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24210-L24211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24210-L24211) · [Before (L24210-L24211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24210-L24211)

```diff
-               const ss = qs() && await rs.l;
-               return Xs.i.setItem(Es, ss ? "in" : "out"), ss
+               const FF = rF() && await bF.p;
+               return iF.g.setItem(oF, FF ? "in" : "out"), FF
```

#### 1458. `bundles/bloxd.io/main.js` (Changed code · before: `L24213` → after: `L24213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24213) · [Before (L24213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24213)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 1459. `bundles/bloxd.io/main.js` (Changed code · before: `L24215-L24216` → after: `L24215-L24216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24215-L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24215-L24216) · [Before (L24215-L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24215-L24216)

```diff
-             e: () => fs,
-             h: () => Bs
+             c: () => KF,
+             d: () => sF
```

#### 1460. `bundles/bloxd.io/main.js` (Changed code · before: `L24222` → after: `L24222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24222) · [Before (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24222)

```diff
-             const ds = null !== (ss = window.bloxdRecoveryLink) && void 0 !== ss ? ss : null;
+             const cF = null !== (FF = window.bloxdRecoveryLink) && void 0 !== FF ? FF : null;
```

#### 1461. `bundles/bloxd.io/main.js` (Changed code · before: `L24225` → after: `L24225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24225) · [Before (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24225)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 1462. `bundles/bloxd.io/main.js` (Changed code · before: `L24227` → after: `L24227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24227) · [Before (L24227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24227)

```diff
-             b: () => fs
+             e: () => KF
```

#### 1463. `bundles/bloxd.io/main.js` (Changed code · before: `L24246` → after: `L24246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24246) · [Before (L24246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24246)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 1464. `bundles/bloxd.io/main.js` (Changed code · before: `L24248` → after: `L24248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24248) · [Before (L24248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24248)

```diff
-             d: () => fs
+             c: () => KF
```

#### 1465. `bundles/bloxd.io/main.js` (Changed code · before: `L24279` → after: `L24279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24279) · [Before (L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24279)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 1466. `bundles/bloxd.io/main.js` (Changed code · before: `L24281` → after: `L24281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24281) · [Before (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24281)

```diff
-             b: () => Bs
+             e: () => sF
```

#### 1467. `bundles/bloxd.io/main.js` (Changed code · before: `L24295` → after: `L24295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24295) · [Before (L24295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24295)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 1468. `bundles/bloxd.io/main.js` (Changed code · before: `L24297` → after: `L24297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24297) · [Before (L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24297)

```diff
-             b: () => fs
+             c: () => KF
```

#### 1469. `bundles/bloxd.io/main.js` (Changed code · before: `L24313` → after: `L24313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24313) · [Before (L24313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24313)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 1470. `bundles/bloxd.io/main.js` (Changed code · before: `L24315` → after: `L24315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24315) · [Before (L24315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24315)

```diff
-             b: () => fs
+             c: () => KF
```

#### 1471. `bundles/bloxd.io/main.js` (Changed code · before: `L24332` → after: `L24332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24332) · [Before (L24332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24332)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , (FF, cF, IF) => {
```

#### 1472. `bundles/bloxd.io/main.js` (Changed code · before: `L24334-L24336` → after: `L24334-L24336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24334-L24336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24334-L24336) · [Before (L24334-L24336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24334-L24336)

```diff
-             c: () => Es,
-             d: () => qs,
-             f: () => Ns
+             e: () => oF,
+             i: () => rF,
+             l: () => GF
```

#### 1473. `bundles/bloxd.io/main.js` (Changed code · before: `L24338-L24343` → after: `L24338-L24343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24338-L24343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24338-L24343) · [Before (L24338-L24343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24338-L24343)

```diff
-           var fs = xs(755),
-             Bs = xs(1294),
-             Gs = xs(1296),
-             Ys = xs(763),
-             Xs = xs(136);
-           const rs = new Set([...Gs.d, Ys.k]);
+           var KF = IF(759),
+             sF = IF(1277),
+             AF = IF(1283),
+             uF = IF(766),
+             iF = IF(144);
+           const bF = new Set([...AF.f, uF.h]);
```

#### 1474. `bundles/bloxd.io/main.js` (Changed code · before: `L24350` → after: `L24350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24350) · [Before (L24350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24350)

```diff
-               const Ys = (0, Bs.g)(Gs, !0);
+               const uF = (0, sF.i)(AF, !0);
```

#### 1475. `bundles/bloxd.io/main.js` (Changed code · before: `L24363` → after: `L24363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24363) · [Before (L24363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24363)

```diff
-             return null !== (ds = Es.find((ds => ds === ss))) && void 0 !== ds ? ds : null
+             return null !== (cF = oF.find((cF => cF === FF))) && void 0 !== cF ? cF : null
```

#### 1476. `bundles/bloxd.io/main.js` (Changed code · before: `L24374` → after: `L24374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24374) · [Before (L24374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24374)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 1477. `bundles/bloxd.io/main.js` (Changed code · before: `L24376-L24378` → after: `L24376-L24378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24376-L24378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24376-L24378) · [Before (L24376-L24378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24376-L24378)

```diff
-             d: () => rs,
-             g: () => Xs,
-             h: () => Es
+             e: () => bF,
+             i: () => iF,
+             j: () => oF
```

#### 1478. `bundles/bloxd.io/main.js` (Changed code · before: `L24380-L24382` → after: `L24380-L24382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24380-L24382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24380-L24382) · [Before (L24380-L24382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24380-L24382)

```diff
-           var fs = xs(755),
-             Bs = xs(456),
-             Gs = xs(763);
+           var KF = IF(759),
+             sF = IF(450),
+             AF = IF(766);
```

#### 1479. `bundles/bloxd.io/main.js` (Changed code · before: `L24386` → after: `L24386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24386) · [Before (L24386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24386)

```diff
-             return (0, fs.l)(ss) ? rs((0, fs.n)(ss)) : ss !== Gs.g || ds ? Ys.includes(ss) ? "classic_survivalFactory" : "classic" === (0, Bs.rc)(ss) ? ss : (0, Bs.rc)(ss) : "classic_worlds"
+             return (0, KF.l)(FF) ? bF((0, KF.q)(FF)) : FF !== AF.e || cF ? uF.includes(FF) ? "classic_survivalFactory" : "classic" === (0, sF.hc)(FF) ? FF : (0, sF.hc)(FF) : "classic_worlds"
```

#### 1480. `bundles/bloxd.io/main.js` (Changed code · before: `L24390` → after: `L24390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24390) · [Before (L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24390)

```diff
-             return (0, fs.r)(ss)
+             return (0, KF.x)(FF)
```

#### 1481. `bundles/bloxd.io/main.js` (Changed code · before: `L24394-L24395` → after: `L24394-L24395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24394-L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24394-L24395) · [Before (L24394-L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24394-L24395)

```diff
-             const ds = (0, fs.n)(ss);
-             return ds && (0, Bs.kd)(ds) ? ds : null
+             const cF = (0, KF.q)(FF);
+             return cF && (0, sF.Yc)(cF) ? cF : null
```

#### 1482. `bundles/bloxd.io/main.js` (Changed code · before: `L24397` → after: `L24397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24397) · [Before (L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24397)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 1483. `bundles/bloxd.io/main.js` (Changed code · before: `L24400` → after: `L24400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24400) · [Before (L24400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24400)

```diff
-             d: () => fs
+             f: () => KF
```

#### 1484. `bundles/bloxd.io/main.js` (Changed code · before: `L24404` → after: `L24404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24404) · [Before (L24404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24404)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 1485. `bundles/bloxd.io/main.js` (Changed code · before: `L24416` → after: `L24416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24416) · [Before (L24416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24416)

```diff
-             e: () => fs
+             d: () => KF
```

#### 1486. `bundles/bloxd.io/main.js` (Changed code · before: `L24418` → after: `L24418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24418) · [Before (L24418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24418)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 1487. `bundles/bloxd.io/main.js` (Changed code · before: `L24421-L24424` → after: `L24422-L24424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24422-L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24422-L24424) · [Before (L24421-L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24421-L24424)

```diff
-             h: () => fs,
-             j: () => rs,
-             m: () => Es,
-             q: () => Bs
+             f: () => bF,
+             i: () => oF,
+             l: () => sF
```

#### 1488. `bundles/bloxd.io/main.js` (Changed code · before: `L24504` → after: `L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24504) · [Before (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24504)

```diff
-         }, , , , , , , (ss, ds) => {
+         }, , (FF, cF) => {
```

#### 1489. `bundles/bloxd.io/main.js` (Changed code · before: `L24532` → after: `L24532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24532) · [Before (L24532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24532)

```diff
-         }, , , , , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 1490. `bundles/bloxd.io/main.js` (Changed code · before: `L24534` → after: `L24534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24534) · [Before (L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24534)

```diff
-             d: () => Ms
+             c: () => NF
```

#### 1491. `bundles/bloxd.io/main.js` (Changed code · before: `L24536-L24542` → after: `L24536-L24542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24536-L24542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24536-L24542) · [Before (L24536-L24542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24536-L24542)

```diff
-           var fs = xs(66),
-             Bs = xs(1325),
-             Gs = xs(1331),
-             Ys = xs(2307),
-             Xs = xs(1418),
-             rs = xs(117),
-             Es = xs(1311),
+           var KF = IF(83),
+             sF = IF(1307),
+             AF = IF(1316),
+             uF = IF(2249),
+             iF = IF(1393),
+             bF = IF(120),
+             oF = IF(1294),
```

#### 1492. `bundles/bloxd.io/main.js` (Changed code · before: `L24544-L24578` → after: `L24544-L24578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24544-L24578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24544-L24578) · [Before (L24544-L24578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24544-L24578)

```diff
-             Ns = xs(2527),
-             Ks = xs(1787),
-             ws = xs(1676),
-             Ls = xs(803),
-             Vs = xs(2554),
-             Fs = xs(16),
-             is = xs(447),
-             Os = xs(3958),
-             ps = xs(3978),
-             us = xs(1963),
-             gs = xs(1646),
-             es = xs(1636),
-             Rs = xs(3689),
-             Ss = xs(3989),
-             bs = xs(3991),
-             Ws = xs(1956),
- ... (19 more removed lines; see GitHub link above)
+             GF = IF(2470),
+             kF = IF(1722),
+             QF = IF(1625),
+             YF = IF(810),
+             zF = IF(2495),
+             BF = IF(26),
+             JF = IF(440),
+             SF = IF(3876),
+             VF = IF(3904),
+             tF = IF(1910),
+             RF = IF(1600),
+             pF = IF(1590),
+             fF = IF(3623),
+             MF = IF(3917),
+             eF = IF(3925),
+             DF = IF(1905),
+ ... (19 more added lines; see GitHub link above)
```

#### 1493. `bundles/bloxd.io/main.js` (Changed code · before: `L24589` → after: `L24589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24589) · [Before (L24589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24589)

```diff
-             } = (0, Xs.I)(), {
+             } = (0, iF.F)(), {
```

#### 1494. `bundles/bloxd.io/main.js` (Changed code · before: `L24592-L24594` → after: `L24592-L24594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24592-L24594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24592-L24594) · [Before (L24592-L24594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24592-L24594)

```diff
-             } = (0, Gs.d)();
-             (0, Fs.o)(["openEverythingMenuName", "initSdkSelectorFinished", "appBilling"]);
-             const dj = (0, Bs.i)(),
+             } = (0, AF.e)();
+             (0, BF.n)(["openEverythingMenuName", "initSdkSelectorFinished", "appBilling"]);
+             const Fc = (0, sF.k)(),
```

#### 1495. `bundles/bloxd.io/main.js` (Changed code · before: `L24598-L24601` → after: `L24598-L24601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24598-L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24598-L24601) · [Before (L24598-L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24598-L24601)

```diff
-               } = (0, us.l)(),
-               Jj = (0, us.f)(xj).length,
-               Bj = `${Ds("socialBar:onlineFriendCount",{count:Jj})}. ${Ds("socialBar:friendRequestCount",{count:fj.length})}`,
-               Gj = (0, Cs.J)(),
+               } = (0, tF.o)(),
+               Kc = (0, tF.i)(cc).length,
+               sc = `${gF("socialBar:onlineFriendCount",{count:Kc})}. ${gF("socialBar:friendRequestCount",{count:Ic.length})}`,
+               Ac = (0, dF.L)(),
```

#### 1496. `bundles/bloxd.io/main.js` (Changed code · before: `L24606` → after: `L24606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24606) · [Before (L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24606)

```diff
-               rj = (0, ls.M)(),
+               bc = (0, HF.E)(),
```

#### 1497. `bundles/bloxd.io/main.js` (Changed code · before: `L24609-L24611` → after: `L24609-L24611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24609-L24611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24609-L24611) · [Before (L24609-L24611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24609-L24611)

```diff
-               Kj = null !== (ds = null === qj || void 0 === qj ? void 0 : qj.querySelector(".TitleContainer")) && void 0 !== ds ? ds : null,
-               wj = null !== (xs = null === qj || void 0 === qj ? void 0 : qj.querySelector(".HomeHeaderRightContainer")) && void 0 !== xs ? xs : null,
-               Lj = (0, Ns.f)({
+               kc = null !== (cF = null === rc || void 0 === rc ? void 0 : rc.querySelector(".TitleContainer")) && void 0 !== cF ? cF : null,
+               Qc = null !== (IF = null === rc || void 0 === rc ? void 0 : rc.querySelector(".HomeHeaderRightContainer")) && void 0 !== IF ? IF : null,
+               Yc = (0, GF.c)({
```

#### 1498. `bundles/bloxd.io/main.js` (Changed code · before: `L24617` → after: `L24617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24617) · [Before (L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24617)

```diff
-               ij = (0, Ps.h)(),
+               Jc = (0, ZF.l)(),
```

#### 1499. `bundles/bloxd.io/main.js` (Changed code · before: `L24620` → after: `L24620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24620) · [Before (L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24620)

```diff
-               } = (0, Is.h)(),
+               } = (0, hF.g)(),
```

#### 1500. `bundles/bloxd.io/main.js` (Changed code · before: `L24628-L24629` → after: `L24628-L24629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24628-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24628-L24629) · [Before (L24628-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24628-L24629)

```diff
-                   return ds && ((0, cs.db)(), (0, Rs.g)().then((ss => {
-                     Bs || 0 === ss.length || "popup" === (0, Ss.b)((0, bs.g)(ss[0]), {
+                   return cF && ((0, LF.S)(), (0, fF.i)().then((FF => {
+                     sF || 0 === FF.length || "popup" === (0, MF.b)((0, eF.c)(FF[0]), {
```

#### 1501. `bundles/bloxd.io/main.js` (Changed code · before: `L24631` → after: `L24631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24631) · [Before (L24631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24631)

```diff
-                       isMenuOpen: (0, Ws.s)()
+                       isMenuOpen: (0, DF.n)()
```

#### 1502. `bundles/bloxd.io/main.js` (Changed code · before: `L24634` → after: `L24634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24634) · [Before (L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24634)

```diff
-                         body: ss => (0, vs.jsx)(Hs.f, {
+                         body: FF => (0, xF.jsx)(CF.e, {
```

#### 1503. `bundles/bloxd.io/main.js` (Changed code · before: `L24644` → after: `L24644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24644) · [Before (L24644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24644)

```diff
-                     Bs = !0, clearTimeout(fs), xs && xs.tearDownNotification(), ds && (0, cs.fb)()
+                     sF = !0, clearTimeout(KF), IF && IF.tearDownNotification(), cF && (0, LF.W)()
```

#### 1504. `bundles/bloxd.io/main.js` (Changed code · before: `L24648` → after: `L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24648) · [Before (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24648)

```diff
-             const uj = Ds((0, as.o)("store:title")),
+             const tc = gF((0, lF.n)("store:title")),
```

#### 1505. `bundles/bloxd.io/main.js` (Changed code · before: `L24650` → after: `L24650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24650) · [Before (L24650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24650)

```diff
-               ej = gj && (0, vs.jsx)(gs.e, {
+               pc = Rc && (0, xF.jsx)(RF.h, {
```

#### 1506. `bundles/bloxd.io/main.js` (Changed code · before: `L24661-L24663` → after: `L24661-L24663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24661-L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24661-L24663) · [Before (L24661-L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24661-L24663)

```diff
-                   ...Zs.d,
-                   onPointerEnter: Cs.u,
-                   onPointerDown: Cs.u,
+                   ...TF.e,
+                   onPointerEnter: dF.p,
+                   onPointerDown: dF.p,
```

#### 1507. `bundles/bloxd.io/main.js` (Changed code · before: `L24665` → after: `L24665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24665) · [Before (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24665)

```diff
-                     Xj && (0, zs.f)("homeHeader", ss.target), (0, Cs.q)({
+                     ic && (0, yF.f)("homeHeader", FF.target), (0, dF.o)({
```

#### 1508. `bundles/bloxd.io/main.js` (Changed code · before: `L24667` → after: `L24667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24667) · [Before (L24667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24667)

```diff
-                       source: (0, ls.m)(Xj, Ej, "homeHeader")
+                       source: (0, HF.h)(ic, oc, "homeHeader")
```

#### 1509. `bundles/bloxd.io/main.js` (Changed code · before: `L24670` → after: `L24670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24670) · [Before (L24670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24670)

```diff
-                   children: [(0, vs.jsx)(As.L, {}), (0, vs.jsx)(ws.e, {
+                   children: [(0, xF.jsx)(XF.H, {}), (0, xF.jsx)(QF.b, {
```

#### 1510. `bundles/bloxd.io/main.js` (Changed code · before: `L24680` → after: `L24680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24680) · [Before (L24680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24680)

```diff
-                   }), Xj && (0, vs.jsx)(zs.b, {
+                   }), ic && (0, xF.jsx)(yF.d, {
```

#### 1511. `bundles/bloxd.io/main.js` (Changed code · before: `L24691` → after: `L24691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24691) · [Before (L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24691)

```diff
-                   openEverythingMenuName: is.u.SETTINGS
+                   openEverythingMenuName: JF.q.SETTINGS
```

#### 1512. `bundles/bloxd.io/main.js` (Changed code · before: `L24718` → after: `L24718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24718) · [Before (L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24718)

```diff
-                       ...Zs.d,
+                       ...TF.e,
```

#### 1513. `bundles/bloxd.io/main.js` (Changed code · before: `L24721` → after: `L24721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24721) · [Before (L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24721)

```diff
-                           openEverythingMenuName: is.u.SETTINGS,
+                           openEverythingMenuName: JF.q.SETTINGS,
```

#### 1514. `bundles/bloxd.io/main.js` (Changed code · before: `L24725` → after: `L24725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24725) · [Before (L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24725)

```diff
-                       children: [ts ? (0, vs.jsx)(ws.e, {
+                       children: [wF ? (0, xF.jsx)(QF.b, {
```

#### 1515. `bundles/bloxd.io/main.js` (Changed code · before: `L24727` → after: `L24727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24727) · [Before (L24727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24727)

```diff
-                       }) : jj ? (0, vs.jsx)(Ks.d, {
+                       }) : vF ? (0, xF.jsx)(kF.b, {
```

#### 1516. `bundles/bloxd.io/main.js` (Changed code · before: `L24729` → after: `L24729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24729) · [Before (L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24729)

```diff
-                       }) : (0, vs.jsx)(Us.e, {
+                       }) : (0, xF.jsx)(aF.b, {
```

#### 1517. `bundles/bloxd.io/main.js` (Changed code · before: `L24735` → after: `L24735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24735) · [Before (L24735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24735)

```diff
-                         children: (0, vs.jsx)(ws.e, {
+                         children: (0, xF.jsx)(QF.b, {
```

#### 1518. `bundles/bloxd.io/main.js` (Changed code · before: `L24743` → after: `L24743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24743) · [Before (L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24743)

```diff
-                       children: [(0, vs.jsx)(Ns.e, {}), ts && !jj && !sj.isLoggedIn() && (0, vs.jsxs)("div", {
+                       children: [(0, xF.jsx)(GF.b, {}), wF && !vF && !WF.isLoggedIn() && (0, xF.jsxs)("div", {
```

#### 1519. `bundles/bloxd.io/main.js` (Changed code · before: `L24745` → after: `L24745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24745) · [Before (L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24745)

```diff
-                         children: [(0, vs.jsx)(ws.e, {
+                         children: [(0, xF.jsx)(QF.b, {
```

#### 1520. `bundles/bloxd.io/main.js` (Changed code · before: `L24752` → after: `L24752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24752) · [Before (L24752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24752)

```diff
-                         ...Zs.d,
+                         ...TF.e,
```

#### 1521. `bundles/bloxd.io/main.js` (Changed code · before: `L24754` → after: `L24754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24754) · [Before (L24754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24754)

```diff
-                         children: (0, vs.jsx)(Ks.d, {
+                         children: (0, xF.jsx)(kF.b, {
```

#### 1522. `bundles/bloxd.io/main.js` (Changed code · before: `L24766` → after: `L24766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24766) · [Before (L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24766)

```diff
-                         ...Zs.d,
+                         ...TF.e,
```

#### 1523. `bundles/bloxd.io/main.js` (Changed code · before: `L24768` → after: `L24768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24768) · [Before (L24768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24768)

```diff
-                         children: !jj && (0, vs.jsx)(Ys.e, {
+                         children: !vF && (0, xF.jsx)(uF.d, {
```

#### 1524. `bundles/bloxd.io/main.js` (Changed code · before: `L24774-L24776` → after: `L24774-L24776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24774-L24776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24774-L24776) · [Before (L24774-L24776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24774-L24776)

```diff
-                       onPointerEnter: Cs.u,
-                       onPointerDown: Cs.u,
-                       children: [(0, vs.jsx)(Qs.b, {
+                       onPointerEnter: dF.p,
+                       onPointerDown: dF.p,
+                       children: [(0, xF.jsx)(mF.e, {
```

#### 1525. `bundles/bloxd.io/main.js` (Changed code · before: `L24778` → after: `L24778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24778) · [Before (L24778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24778)

```diff
-                       }), null !== ij && (0, vs.jsx)(ns.e, {
+                       }), null !== Jc && (0, xF.jsx)(jF.c, {
```

#### 1526. `bundles/bloxd.io/main.js` (Changed code · before: `L24780` → after: `L24780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24780) · [Before (L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24780)

```diff
-                         labelKeys: (0, ks.p)(Date.now()).socialBarKeys,
+                         labelKeys: (0, nF.x)(Date.now()).socialBarKeys,
```

#### 1527. `bundles/bloxd.io/main.js` (Changed code · before: `L24786` → after: `L24786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24786) · [Before (L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24786)

```diff
-                     }), rs.featureFlags.useSocialFeatures && !ts && (0, vs.jsx)(gs.e, {
+                     }), bF.featureFlags.useSocialFeatures && !wF && (0, xF.jsx)(RF.h, {
```

#### 1528. `bundles/bloxd.io/main.js` (Changed code · before: `L24808` → after: `L24808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24808) · [Before (L24808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24808)

```diff
-                         ...Zs.d,
+                         ...TF.e,
```

#### 1529. `bundles/bloxd.io/main.js` (Changed code · before: `L24811` → after: `L24811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24811) · [Before (L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24811)

```diff
-                             openEverythingMenuName: is.u.SOCIAL
+                             openEverythingMenuName: JF.q.SOCIAL
```

#### 1530. `bundles/bloxd.io/main.js` (Changed code · before: `L24814` → after: `L24814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24814) · [Before (L24814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24814)

```diff
-                         children: [(0, vs.jsx)(ws.e, {
+                         children: [(0, xF.jsx)(QF.b, {
```

#### 1531. `bundles/bloxd.io/main.js` (Changed code · before: `L24816` → after: `L24816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24816) · [Before (L24816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24816)

```diff
-                         }), (0, vs.jsx)(Ts.e, {})]
+                         }), (0, xF.jsx)(qF.c, {})]
```

#### 1532. `bundles/bloxd.io/main.js` (Changed code · before: `L24825` → after: `L24825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24825) · [Before (L24825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24825)

```diff
-                     children: [!dj && (0, vs.jsx)(Os.e, {
+                     children: [!Fc && (0, xF.jsx)(SF.d, {
```

#### 1533. `bundles/bloxd.io/main.js` (Changed code · before: `L24842-L24843` → after: `L24842-L24843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24842-L24843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24842-L24843) · [Before (L24842-L24843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24842-L24843)

```diff
-             d: () => Ys,
-             e: () => Bs,
+             c: () => uF,
+             f: () => sF,
```

#### 1534. `bundles/bloxd.io/main.js` (Changed code · before: `L24845` → after: `L24845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24845) · [Before (L24845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24845)

```diff
-             i: () => Xs
+             k: () => iF
```

#### 1535. `bundles/bloxd.io/main.js` (Changed code · before: `L24847` → after: `L24847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24847) · [Before (L24847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24847)

```diff
-           var fs = xs(1192);
+           var KF = IF(1191);
```

#### 1536. `bundles/bloxd.io/main.js` (Changed code · before: `L24859` → after: `L24859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24859) · [Before (L24859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24859)

```diff
-             return (0, fs.m)(fs.h)
+             return (0, KF.s)(KF.m)
```

#### 1537. `bundles/bloxd.io/main.js` (Changed code · before: `L24861` → after: `L24861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24861) · [Before (L24861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24861)

```diff
-         }, , , , , , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 1538. `bundles/bloxd.io/main.js` (Changed code · before: `L24863` → after: `L24863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24863) · [Before (L24863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24863)

```diff
-             d: () => ws
+             e: () => QF
```

#### 1539. `bundles/bloxd.io/main.js` (Changed code · before: `L24865-L24868` → after: `L24865-L24868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24865-L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24865-L24868) · [Before (L24865-L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24865-L24868)

```diff
-           var fs = xs(66),
-             Bs = xs(88),
-             Gs = xs(19),
-             Ys = xs(1339);
+           var KF = IF(83),
+             sF = IF(103),
+             AF = IF(34),
+             uF = IF(1322);
```

#### 1540. `bundles/bloxd.io/main.js` (Changed code · before: `L24912` → after: `L24912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24912) · [Before (L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24912)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 1541. `bundles/bloxd.io/main.js` (Changed code · before: `L24935-L24936` → after: `L24935-L24936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24935-L24936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24935-L24936) · [Before (L24935-L24936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24935-L24936)

```diff
-           var fs = xs(1094),
-             Bs = xs(1346),
+           var KF = IF(1110),
+             sF = IF(1326),
```

#### 1542. `bundles/bloxd.io/main.js` (Changed code · before: `L24938` → after: `L24938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24938) · [Before (L24938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24938)

```diff
-             Ys = xs(724),
+             uF = IF(727),
```

#### 1543. `bundles/bloxd.io/main.js` (Changed code · before: `L24940-L24944` → after: `L24940-L24944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24940-L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24940-L24944) · [Before (L24940-L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24940-L24944)

```diff
-             rs = xs(1412),
-             Es = xs(2284),
-             qs = xs(721),
-             Ns = xs(431),
-             Ks = xs(763);
+             bF = IF(1384),
+             oF = IF(2213),
+             rF = IF(718),
+             GF = IF(415),
+             kF = IF(766);
```

#### 1544. `bundles/bloxd.io/main.js` (Changed code · before: `L24949-L24951` → after: `L24949-L24951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24949-L24951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24949-L24951) · [Before (L24949-L24951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24949-L24951)

```diff
-           var Ls = xs(136),
-             Vs = xs(755),
-             Fs = xs(439);
+           var YF = IF(144),
+             zF = IF(759),
+             BF = IF(432);
```

#### 1545. `bundles/bloxd.io/main.js` (Changed code · before: `L24960` → after: `L24960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24960) · [Before (L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24960)

```diff
-               schematicId: (0, Vs.n)(ds),
+               schematicId: (0, zF.q)(cF),
```

#### 1546. `bundles/bloxd.io/main.js` (Changed code · before: `L24962` → after: `L24962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24962) · [Before (L24962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24962)

```diff
-             } : "classic" === ds && xs && !(0, Fs.G)(xs) ? {
+             } : "classic" === cF && IF && !(0, BF.J)(IF) ? {
```

#### 1547. `bundles/bloxd.io/main.js` (Changed code · before: `L24968` → after: `L24968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24968) · [Before (L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24968)

```diff
-               gameNameWithVariation: null !== Bs && void 0 !== Bs ? Bs : ds,
+               gameNameWithVariation: null !== sF && void 0 !== sF ? sF : cF,
```

#### 1548. `bundles/bloxd.io/main.js` (Changed code · before: `L24994` → after: `L24994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24994) · [Before (L24994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24994)

```diff
-             }(ss, Gs, !!xs && (0, Fs.q)(xs) === Ks.b.STANDARD && !Bs ? xs : void 0)
+             }(FF, AF, !!IF && (0, BF.v)(IF) === kF.b.STANDARD && !sF ? IF : void 0)
```

#### 1549. `bundles/bloxd.io/main.js` (Changed code · before: `L24996-L24997` → after: `L24996-L24997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24996-L24997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L24996-L24997) · [Before (L24996-L24997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L24996-L24997)

```diff
-           var Os = xs(19),
-             ps = xs(1350);
+           var SF = IF(34),
+             VF = IF(1335);
```

#### 1550. `bundles/bloxd.io/main.js` (Changed code · before: `L25011` → after: `L25011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25011) · [Before (L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25011)

```diff
-               return ds instanceof Error ? ds : es(ds)
+               return cF instanceof Error ? cF : pF(cF)
```

#### 1551. `bundles/bloxd.io/main.js` (Changed code · before: `L25072-L25073` → after: `L25072-L25073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25072-L25073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25072-L25073) · [Before (L25072-L25073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25072-L25073)

```diff
-                 }).intervalCap && ss.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${ss.intervalCap?.toString()??""}\` (${typeof ss.intervalCap})`);
-               if (void 0 === ss.interval || !(Number.isFinite(ss.interval) && ss.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${ss.interval?.toString()??""}\` (${typeof ss.interval})`);
+                 }).intervalCap && FF.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${FF.intervalCap?.toString()??""}\` (${typeof FF.intervalCap})`);
+               if (void 0 === FF.interval || !(Number.isFinite(FF.interval) && FF.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${FF.interval?.toString()??""}\` (${typeof FF.interval})`);
```

#### 1552. `bundles/bloxd.io/main.js` (Changed code · before: `L25095` → after: `L25095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25095) · [Before (L25095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25095)

```diff
-                 this.#fs = this.#ds ? this.#qs : 0
+                 this.#KF = this.#cF ? this.#rF : 0
```

#### 1553. `bundles/bloxd.io/main.js` (Changed code · before: `L25116` → after: `L25116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25116) · [Before (L25116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25116)

```diff
-               0 === this.#fs && 0 === this.#qs && this.#Xs && (clearInterval(this.#Xs), this.#Xs = void 0), this.#fs = this.#ds ? this.#qs : 0, this.#es()
+               0 === this.#KF && 0 === this.#rF && this.#iF && (clearInterval(this.#iF), this.#iF = void 0), this.#KF = this.#cF ? this.#rF : 0, this.#pF()
```

#### 1554. `bundles/bloxd.io/main.js` (Changed code · before: `L25125` → after: `L25125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25125) · [Before (L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25125)

```diff
-               if (!("number" === typeof ss && ss >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${ss}\` (${typeof ss})`);
+               if (!("number" === typeof FF && FF >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${FF}\` (${typeof FF})`);
```

#### 1555. `bundles/bloxd.io/main.js` (Changed code · before: `L25163` → after: `L25163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25163) · [Before (L25163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25163)

```diff
-                         if ("number" !== typeof xs || 1 !== Math.sign(xs)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${xs}\``);
+                         if ("number" !== typeof IF || 1 !== Math.sign(IF)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${IF}\``);
```

#### 1556. `bundles/bloxd.io/main.js` (Changed code · before: `L25179` → after: `L25179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25179) · [Before (L25179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25179)

```diff
-                           } else "function" === typeof ss.cancel && ss.cancel(), !1 === Bs ? Xs() : Bs instanceof Error ? rs(Bs) : (Es.message = Bs ?? `Promise timed out after ${xs} milliseconds`, rs(Es))
+                           } else "function" === typeof FF.cancel && FF.cancel(), !1 === sF ? iF() : sF instanceof Error ? bF(sF) : (oF.message = sF ?? `Promise timed out after ${IF} milliseconds`, bF(oF))
```

#### 1557. `bundles/bloxd.io/main.js` (Changed code · before: `L25249` → after: `L25249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25249) · [Before (L25249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25249)

```diff
-           var Ws = xs(1357),
+           var DF = IF(1339),
```

#### 1558. `bundles/bloxd.io/main.js` (Changed code · before: `L25251-L25268` → after: `L25251-L25268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25251-L25268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25251-L25268) · [Before (L25251-L25268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25251-L25268)

```diff
-             Hs = xs(31),
-             vs = (xs(1389), xs(1395)),
-             Us = xs(1410),
-             Ts = xs(1414),
-             ys = xs(1587),
-             Zs = xs(1607);
-           var Cs = xs(2304),
-             As = xs(1636),
-             zs = xs(1429),
-             as = xs(744),
-             ls = xs(1477),
-             os = xs(2095),
-             ms = xs(1418),
-             Is = xs(803),
-             Qs = xs(2129),
-             ks = xs(117),
- ... (2 more removed lines; see GitHub link above)
+             CF = IF(49),
+             xF = (IF(1359), IF(1368)),
+             aF = IF(1377),
+             qF = IF(1390),
+             PF = IF(1550),
+             TF = IF(1576);
+           var dF = IF(2240),
+             XF = IF(1590),
+             yF = IF(1400),
+             lF = IF(741),
+             HF = IF(1442),
+             OF = IF(2025),
+             UF = IF(1393),
+             hF = IF(810),
+             mF = IF(2051),
+             nF = IF(120),
+ ... (2 more added lines; see GitHub link above)
```

#### 1559. `bundles/bloxd.io/main.js` (Changed code · before: `L25283` → after: `L25283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25283) · [Before (L25283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25283)

```diff
-               return fs = !0 === xs.deleted ? this.deletedReplacement(ss) : null, null === fs ? xs : await ds(fs, (() => {}))
+               return KF = !0 === IF.deleted ? this.deletedReplacement(FF) : null, null === KF ? IF : await cF(KF, (() => {}))
```

#### 1560. `bundles/bloxd.io/main.js` (Changed code · before: `L25286-L25287` → after: `L25286-L25287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25286-L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25286-L25287) · [Before (L25286-L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25286-L25287)

```diff
-               if (!(ss instanceof Ys.e && 401 === ss.httpCode)) return null;
-               const xs = (0, Ps.f)();
+               if (!(FF instanceof uF.d && 401 === FF.httpCode)) return null;
+               const IF = (0, ZF.h)();
```

#### 1561. `bundles/bloxd.io/main.js` (Changed code · before: `L25289` → after: `L25289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25289) · [Before (L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25289)

```diff
-               const fs = (0, Ps.q)(ds),
+               const KF = (0, ZF.u)(cF),
```

#### 1562. `bundles/bloxd.io/main.js` (Changed code · before: `L25291` → after: `L25291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25291) · [Before (L25291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25291)

```diff
-               return null !== Bs && (console.error(`guest_token_fallback: the index refused recovered guest ${fs}'s token, so the page plays as a fresh guest`), (0, ns.h)((0, Ps.i)(Bs))), Bs
+               return null !== sF && (console.error(`guest_token_fallback: the index refused recovered guest ${KF}'s token, so the page plays as a fresh guest`), (0, jF.g)((0, ZF.l)(sF))), sF
```

#### 1563. `bundles/bloxd.io/main.js` (Changed code · before: `L25294` → after: `L25294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25294) · [Before (L25294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25294)

```diff
-               const ds = (0, Ps.f)();
+               const cF = (0, ZF.h)();
```

#### 1564. `bundles/bloxd.io/main.js` (Changed code · before: `L25297` → after: `L25297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25297) · [Before (L25297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25297)

```diff
-               return null !== xs && console.warn(`guest_token_fallback: the page's guest ${(0,Ps.i)(ss)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), xs
+               return null !== IF && console.warn(`guest_token_fallback: the page's guest ${(0,ZF.l)(FF)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), IF
```

#### 1565. `bundles/bloxd.io/main.js` (Changed code · before: `L25300` → after: `L25300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25300) · [Before (L25300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25300)

```diff
-               return this.fellBack.has(ss) ? null : (this.fellBack.add(ss), (0, Ps.H)())
+               return this.fellBack.has(FF) ? null : (this.fellBack.add(FF), (0, ZF.J)())
```

#### 1566. `bundles/bloxd.io/main.js` (Changed code · before: `L25303-L25304` → after: `L25303-L25304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25303-L25304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25303-L25304) · [Before (L25303-L25304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25303-L25304)

```diff
-           var ts = xs(2142),
-             hs = xs(1556);
+           var wF = IF(2061),
+             EF = IF(1536);
```

#### 1567. `bundles/bloxd.io/main.js` (Changed code · before: `L25306-L25309` → after: `L25306-L25309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25306-L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25306-L25309) · [Before (L25306-L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25306-L25309)

```diff
-           var sj = xs(1495),
-             jj = xs(2003),
-             dj = xs(2150),
-             xj = xs(1989);
+           var WF = IF(1467),
+             vF = IF(1934),
+             Fc = IF(2063),
+             cc = IF(1925);
```

#### 1568. `bundles/bloxd.io/main.js` (Changed code · before: `L25313` → after: `L25313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25313) · [Before (L25313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25313)

```diff
-             return ss instanceof Ys.e && 435 === ss.httpCode ? ss.responseBody : null
+             return FF instanceof uF.d && 435 === FF.httpCode ? FF.responseBody : null
```

#### 1569. `bundles/bloxd.io/main.js` (Changed code · before: `L25344` → after: `L25344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25344) · [Before (L25344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25344)

```diff
-             const ds = (0, sj.c)(ss.name, !ks.featureFlags.canSeeRealPlayerNames),
+             const cF = (0, WF.d)(FF.name, !nF.featureFlags.canSeeRealPlayerNames),
```

#### 1570. `bundles/bloxd.io/main.js` (Changed code · before: `L25378` → after: `L25378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25378) · [Before (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25378)

```diff
-                   typedConfirm: (0, ms.B)(ls.h.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
+                   typedConfirm: (0, UF.x)(HF.h.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
```

#### 1571. `bundles/bloxd.io/main.js` (Changed code · before: `L25390` → after: `L25390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25390) · [Before (L25390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25390)

```diff
-                 const xs = await (0, jj.f)(`${zs.clientSideServerUrls.indexUrl}${ss}`, {
+                 const IF = await (0, vF.f)(`${yF.clientSideServerUrls.indexUrl}${FF}`, {
```

#### 1572. `bundles/bloxd.io/main.js` (Changed code · before: `L25393` → after: `L25393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25393) · [Before (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25393)

```diff
-                 if (xs.status >= 500) throw new Ys.e(xs.status, `${xs.status} ${ss}`, null, null, null, (0, xj.i)(xs));
+                 if (IF.status >= 500) throw new uF.d(IF.status, `${IF.status} ${FF}`, null, null, null, (0, cc.g)(IF));
```

#### 1573. `bundles/bloxd.io/main.js` (Changed code · before: `L25399` → after: `L25399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25399) · [Before (L25399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25399)

```diff
-               console.error(`Failed to post ${ss}:`, fs), xs = "accountDeletion:failed"
+               console.error(`Failed to post ${FF}:`, KF), IF = "accountDeletion:failed"
```

#### 1574. `bundles/bloxd.io/main.js` (Changed code · before: `L25406-L25415` → after: `L25406-L25415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25406-L25415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25406-L25415) · [Before (L25406-L25415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25406-L25415)

```diff
-           var rj = xs(2037),
-             Ej = xs(16),
-             qj = xs(836),
-             Nj = xs(2053),
-             Kj = xs(2076),
-             wj = xs(2156),
-             Lj = xs(2180),
-             Vj = xs(2195),
-             Fj = xs(1015);
-           const ij = Nj.e.requests["appCheck.getToken"].timeoutMs;
+           var bc = IF(1967),
+             oc = IF(26),
+             rc = IF(841),
+             Gc = IF(1981),
+             kc = IF(2004),
+             Qc = IF(2065),
+             Yc = IF(2096),
+             zc = IF(2119),
+             Bc = IF(1032);
+           const Jc = Gc.d.requests["appCheck.getToken"].timeoutMs;
```

#### 1575. `bundles/bloxd.io/main.js` (Changed code · before: `L25420-L25421` → after: `L25420-L25421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25420-L25421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25420-L25421) · [Before (L25420-L25421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25420-L25421)

```diff
-               if (ss instanceof Ys.e) return String(ss.httpCode);
-               if (ss instanceof Kj.b && "timeout" === ss.code) return;
+               if (FF instanceof uF.d) return String(FF.httpCode);
+               if (FF instanceof kc.d && "timeout" === FF.code) return;
```

#### 1576. `bundles/bloxd.io/main.js` (Changed code · before: `L25424` → after: `L25424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25424) · [Before (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25424)

```diff
-             (0, wj.reportClientError)("app_check", ds, void 0 === xs ? ss : `${ss}_${xs}`)
+             (0, Qc.reportClientError)("app_check", cF, void 0 === IF ? FF : `${FF}_${IF}`)
```

#### 1577. `bundles/bloxd.io/main.js` (Changed code · before: `L25430` → after: `L25430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25430) · [Before (L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25430)

```diff
-               } = await (0, Vj.b)(ij);
+               } = await (0, zc.e)(Jc);
```

#### 1578. `bundles/bloxd.io/main.js` (Changed code · before: `L25437` → after: `L25437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25437) · [Before (L25437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25437)

```diff
-                 return ss instanceof Kj.b && "failed" === ss.code ? "failed" : ss instanceof Kj.b && "timeout" === ss.code ? "timeout" : "error"
+                 return FF instanceof kc.d && "failed" === FF.code ? "failed" : FF instanceof kc.d && "timeout" === FF.code ? "timeout" : "error"
```

#### 1579. `bundles/bloxd.io/main.js` (Changed code · before: `L25444` → after: `L25444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25444) · [Before (L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25444)

```diff
-             const xs = () => (null === ds && ((0, hs.i)("appCheck_b"), ds = async function() {
+             const IF = () => (null === cF && ((0, EF.j)("appCheck_b"), cF = async function() {
```

#### 1580. `bundles/bloxd.io/main.js` (Changed code · before: `L25448` → after: `L25448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25448) · [Before (L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25448)

```diff
-                     token: await vs.b.getRecaptchaToken()
+                     token: await xF.d.getRecaptchaToken()
```

#### 1581. `bundles/bloxd.io/main.js` (Changed code · before: `L25458` → after: `L25458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25458) · [Before (L25458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25458)

```diff
-               Gs = await Promise.race([Bs, (0, as.Z)(2500).then((() => "tooSlow"))]),
+               AF = await Promise.race([sF, (0, lF.G)(2500).then((() => "tooSlow"))]),
```

#### 1582. `bundles/bloxd.io/main.js` (Changed code · before: `L25473` → after: `L25473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25473) · [Before (L25473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25473)

```diff
-                   } = await xx(`${zs.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
+                   } = await FK(`${yF.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
```

#### 1583. `bundles/bloxd.io/main.js` (Changed code · before: `L25486` → after: `L25486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25486) · [Before (L25486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25486)

```diff
-             const qs = "b" === (null === Ys || void 0 === Ys ? void 0 : Ys.method) ? Ys : await xs();
+             const rF = "b" === (null === uF || void 0 === uF ? void 0 : uF.method) ? uF : await IF();
```

#### 1584. `bundles/bloxd.io/main.js` (Changed code · before: `L25491` → after: `L25491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25491) · [Before (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25491)

```diff
-             return (0, Lj.p)(`appCheck_b_${Es?"refused":null!==rs&&void 0!==rs?rs:"late"}`), Ns
+             return (0, Yc.p)(`appCheck_b_${oF?"refused":null!==bF&&void 0!==bF?bF:"late"}`), GF
```

#### 1585. `bundles/bloxd.io/main.js` (Changed code · before: `L25496` → after: `L25496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25496) · [Before (L25496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25496)

```diff
-             } = await xx(`${zs.clientSideServerUrls.indexUrl}/index/traffic-code`, {
+             } = await FK(`${yF.clientSideServerUrls.indexUrl}/index/traffic-code`, {
```

#### 1586. `bundles/bloxd.io/main.js` (Changed code · before: `L25501` → after: `L25501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25501) · [Before (L25501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25501)

```diff
-               [Ys.U]: Fj.r.client
+               [uF.V]: Bc.t.client
```

#### 1587. `bundles/bloxd.io/main.js` (Changed code · before: `L25505-L25513` → after: `L25505-L25513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25505-L25513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25505-L25513) · [Before (L25505-L25513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25505-L25513)

```diff
-           var ej = xs(2203),
-             Rj = xs(456),
-             Sj = xs(2209),
-             bj = xs(1538),
-             Wj = xs(849),
-             cj = xs(1816),
-             Hj = xs(1826),
-             vj = xs(1820),
-             Uj = xs(1600);
+           var pc = IF(2123),
+             fc = IF(450),
+             Mc = IF(2126),
+             ec = IF(1516),
+             Dc = IF(867),
+             Lc = IF(1747),
+             Cc = IF(1752),
+             xc = IF(1749),
+             ac = IF(1562);
```

#### 1588. `bundles/bloxd.io/main.js` (Changed code · before: `L25515` → after: `L25515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25515) · [Before (L25515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25515)

```diff
-             yj = Uj.d;
+             Pc = ac.e;
```

#### 1589. `bundles/bloxd.io/main.js` (Changed code · before: `L25521` → after: `L25521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25521) · [Before (L25521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25521)

```diff
-               durationMs: (0, vj.b)(ds, Wj._),
+               durationMs: (0, xc.b)(cF, Dc.T),
```

#### 1590. `bundles/bloxd.io/main.js` (Changed code · before: `L25523` → after: `L25523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25523) · [Before (L25523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25523)

```diff
-               ...(0, cj.c)()
+               ...(0, Lc.b)()
```

#### 1591. `bundles/bloxd.io/main.js` (Changed code · before: `L25525` → after: `L25525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25525) · [Before (L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25525)

```diff
-           }(0, hs.A)((ss => {
+           }(0, EF.F)((FF => {
```

#### 1592. `bundles/bloxd.io/main.js` (Changed code · before: `L25533` → after: `L25533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25533) · [Before (L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25533)

```diff
-             if (!Uj.d || Tj >= 3) return;
+             if (!ac.e || qc >= 3) return;
```

#### 1593. `bundles/bloxd.io/main.js` (Changed code · before: `L25536` → after: `L25536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25536) · [Before (L25536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25536)

```diff
-             Zj(`${Wj.Db}:${ds}:${xs}:${Ys}`, Bs), null !== Gs && (Zj(`widget_blocked:${Ys}`, Gs.blockedMs), Zj(`widget_longest:${Ys}`, Gs.longestMs), null !== Gs.crossOriginTaskMs && Zj(`widget_xorigin:${Ys}`, Gs.crossOriginTaskMs))
+             Tc(`${Dc.Bb}:${cF}:${IF}:${uF}`, sF), null !== AF && (Tc(`widget_blocked:${uF}`, AF.blockedMs), Tc(`widget_longest:${uF}`, AF.longestMs), null !== AF.crossOriginTaskMs && Tc(`widget_xorigin:${uF}`, AF.crossOriginTaskMs))
```

#### 1594. `bundles/bloxd.io/main.js` (Changed code · before: `L25538-L25543` → after: `L25538-L25543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25538-L25543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25538-L25543) · [Before (L25538-L25543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25538-L25543)

```diff
-           var Cj = xs(2218),
-             Aj = xs(2227),
-             zj = xs(2234),
-             aj = xs(2238),
-             lj = xs(1437),
-             oj = xs(2240);
+           var dc = IF(2132),
+             Xc = IF(2148),
+             yc = IF(2156),
+             lc = IF(2164),
+             Hc = IF(1407),
+             Oc = IF(2166);
```

#### 1595. `bundles/bloxd.io/main.js` (Changed code · before: `L25550` → after: `L25550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25550) · [Before (L25550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25550)

```diff
-               durationMs: (0, vj.b)(ds, Wj._),
+               durationMs: (0, xc.b)(cF, Dc.T),
```

#### 1596. `bundles/bloxd.io/main.js` (Changed code · before: `L25552` → after: `L25552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25552) · [Before (L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25552)

```diff
-               ...(0, cj.c)()
+               ...(0, Lc.b)()
```

#### 1597. `bundles/bloxd.io/main.js` (Changed code · before: `L25561` → after: `L25561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25561) · [Before (L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25561)

```diff
-                 switch ((0, oj.u)(ss)) {
+                 switch ((0, Oc.z)(FF)) {
```

#### 1598. `bundles/bloxd.io/main.js` (Changed code · before: `L25573` → after: `L25573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25573) · [Before (L25573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25573)

```diff
-             const xs = await Zs.l.discordActivity(),
+             const IF = await TF.j.discordActivity(),
```

#### 1599. `bundles/bloxd.io/main.js` (Changed code · before: `L25588` → after: `L25588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25588) · [Before (L25588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25588)

```diff
-                     Ij("discord_authorise", ss instanceof aj.d && null !== (ds = ss.code) && void 0 !== ds ? ds : 0, (0, aj.e)(ss) ? "authorise_cancelled" : "authorise_error"), (0, wj.reportClientError)("login_failed", ss, "discord_authorise")
+                     hc("discord_authorise", FF instanceof lc.d && null !== (cF = FF.code) && void 0 !== cF ? cF : 0, (0, lc.e)(FF) ? "authorise_cancelled" : "authorise_error"), (0, Qc.reportClientError)("login_failed", FF, "discord_authorise")
```

#### 1600. `bundles/bloxd.io/main.js` (Changed code · before: `L25591` → after: `L25591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25591) · [Before (L25591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25591)

```diff
-                   throw new(cs().AbortError)(new ld(rs.c.DISCORD, ss instanceof Error ? ss.message : String(ss), {
+                   throw new(LF().AbortError)(new lI(bF.d.DISCORD, FF instanceof Error ? FF.message : String(FF), {
```

#### 1601. `bundles/bloxd.io/main.js` (Changed code · before: `L25600` → after: `L25600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25600) · [Before (L25600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25600)

```diff
-               return await xx(`${zs.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+               return await FK(`${yF.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 1602. `bundles/bloxd.io/main.js` (Changed code · before: `L25602` → after: `L25602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25602) · [Before (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25602)

```diff
-                 bloxdClientEnvironment: lj.b.clientEnvironment,
+                 bloxdClientEnvironment: Hc.c.clientEnvironment,
```

#### 1603. `bundles/bloxd.io/main.js` (Changed code · before: `L25611` → after: `L25611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25611) · [Before (L25611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25611)

```diff
-               throw new ld(rs.c.DISCORD, (0, zj.c)(ss) ? rs.g : ss.message, {
+               throw new lI(bF.d.DISCORD, (0, yc.b)(FF) ? bF.f : FF.message, {
```

#### 1604. `bundles/bloxd.io/main.js` (Changed code · before: `L25620` → after: `L25620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25620) · [Before (L25620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25620)

```diff
-                 confirmText: (0, sj.r)(Gs),
+                 confirmText: (0, WF.p)(AF),
```

#### 1605. `bundles/bloxd.io/main.js` (Changed code · before: `L25632-L25637` → after: `L25632-L25637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25632-L25637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25632-L25637) · [Before (L25632-L25637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25632-L25637)

```diff
-           var Pj = xs(2243),
-             nj = xs(2249),
-             Mj = xs(2259),
-             tj = xs(2291),
-             hj = xs(2300),
-             Dj = xs(2294);
+           var Zc = IF(2172),
+             jc = IF(2178),
+             Nc = IF(2189),
+             wc = IF(2217),
+             Ec = IF(2228),
+             gc = IF(2222);
```

#### 1606. `bundles/bloxd.io/main.js` (Changed code · before: `L25640-L25641` → after: `L25640-L25641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25640-L25641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25640-L25641) · [Before (L25640-L25641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25640-L25641)

```diff
-               this.bridge = ss, this.appVersionPolicySettled = ds, this.logInLate = xs, this.er = null, ss.on("gameCenter.signedIn", (ds => {
-                 (0, Dj.e)("gameCenter", ds), this.logInOnHomepage(new nj.e(ss, ds))
+               this.bridge = FF, this.appVersionPolicySettled = cF, this.logInLate = IF, this.nu = null, FF.on("gameCenter.signedIn", (cF => {
+                 (0, gc.j)("gameCenter", cF), this.logInOnHomepage(new jc.c(FF, cF))
```

#### 1607. `bundles/bloxd.io/main.js` (Changed code · before: `L25645-L25646` → after: `L25645-L25646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25645-L25646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25645-L25646) · [Before (L25645-L25646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25645-L25646)

```diff
-               if (await this.appVersionPolicySettled, (0, Mj.c)()) return void await this.logIn(ss);
-               if (console.log("Holding a late Game Center sign-in until the homepage"), null !== this.er) return void(this.er.latest = ss);
+               if (await this.appVersionPolicySettled, (0, Nc.g)()) return void await this.logIn(FF);
+               if (console.log("Holding a late Game Center sign-in until the homepage"), null !== this.nu) return void(this.nu.latest = FF);
```

#### 1608. `bundles/bloxd.io/main.js` (Changed code · before: `L25650-L25651` → after: `L25650-L25651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25650-L25651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25650-L25651) · [Before (L25650-L25651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25650-L25651)

```diff
-               this.er = ds, (0, Mj.d)((() => {
-                 this.er = null, this.logIn(ds.latest)
+               this.nu = cF, (0, Nc.j)((() => {
+                 this.nu = null, this.logIn(cF.latest)
```

#### 1609. `bundles/bloxd.io/main.js` (Changed code · before: `L25663` → after: `L25663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25663) · [Before (L25663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25663)

```diff
-               } else console.log(`Dropping a late Game Center sign-in: ${ds}`)
+               } else console.log(`Dropping a late Game Center sign-in: ${cF}`)
```

#### 1610. `bundles/bloxd.io/main.js` (Changed code · before: `L25666` → after: `L25666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25666) · [Before (L25666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25666)

```diff
-               return (0, Pj.m)(this.bridge, rs.c.GAME_CENTER) ? null !== Ej.c.get("appUpdateStoreUrl") ? "the app must update first" : (0, hj.h)(ss) ? "the player kept playing as a guest" : null !== Ej.c.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
+               return (0, Zc.x)(this.bridge, bF.d.GAME_CENTER) ? null !== oc.c.get("appUpdateStoreUrl") ? "the app must update first" : (0, Ec.h)(FF) ? "the player kept playing as a guest" : null !== oc.c.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
```

#### 1611. `bundles/bloxd.io/main.js` (Changed code · before: `L25675` → after: `L25675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25675) · [Before (L25675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25675)

```diff
-             return ss.currentType() === rs.c.ANONYMOUS && (0, Mj.c)()
+             return FF.currentType() === bF.d.ANONYMOUS && (0, Nc.g)()
```

#### 1612. `bundles/bloxd.io/main.js` (Changed code · before: `L25679` → after: `L25679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25679) · [Before (L25679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25679)

```diff
-               this.runLoginJob = ss, this.bridge = ds, this.appVersionPolicySettled = xs, this.refresh = void 0, this.silentLink = void 0, this.refresh = new Mj.b(ds, {
+               this.runLoginJob = FF, this.bridge = cF, this.appVersionPolicySettled = IF, this.refresh = void 0, this.silentLink = void 0, this.refresh = new Nc.d(cF, {
```

#### 1613. `bundles/bloxd.io/main.js` (Changed code · before: `L25691` → after: `L25691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25691) · [Before (L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25691)

```diff
-               }), this.silentLink = new tj.d(ds, {
+               }), this.silentLink = new wc.b(cF, {
```

#### 1614. `bundles/bloxd.io/main.js` (Changed code · before: `L25694` → after: `L25694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25694) · [Before (L25694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25694)

```diff
-               }), new sd(ds, xs, (ss => this.logInLate(rs.c.GAME_CENTER, ss)))
+               }), new Wc(cF, IF, (FF => this.logInLate(bF.d.GAME_CENTER, FF)))
```

#### 1615. `bundles/bloxd.io/main.js` (Changed code · before: `L25700-L25701` → after: `L25700-L25701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25700-L25701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25700-L25701) · [Before (L25700-L25701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25700-L25701)

```diff
-                 const xs = (0, Pj.f)(this.bridge);
-                 if (null === xs || (0, Pj.j)()) return !1;
+                 const IF = (0, Zc.k)(this.bridge);
+                 if (null === IF || (0, Zc.s)()) return !1;
```

#### 1616. `bundles/bloxd.io/main.js` (Changed code · before: `L25705` → after: `L25705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25705) · [Before (L25705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25705)

```diff
-                 const fs = this.signInSilently(xs, (() => !ds || (0, Mj.c)())).then((ss => {
+                 const KF = this.signInSilently(IF, (() => !cF || (0, Nc.g)())).then((FF => {
```

#### 1617. `bundles/bloxd.io/main.js` (Changed code · before: `L25709` → after: `L25709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25709) · [Before (L25709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25709)

```diff
-                     return null !== ds && (0, hj.h)(ds.accountId) ? (console.log(`Not logging in with ${xs}: the player kept playing as a guest`), null) : ds
+                     return null !== cF && (0, Ec.h)(cF.accountId) ? (console.log(`Not logging in with ${IF}: the player kept playing as a guest`), null) : cF
```

#### 1618. `bundles/bloxd.io/main.js` (Changed code · before: `L25716` → after: `L25716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25716) · [Before (L25716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25716)

```diff
-                 return "timedOut" === Bs ? (console.warn(`No ${xs} sign-in within 6000ms, so starting as a guest`), fs.then((ss => null !== ss && this.logInLate(xs, ss))), !1) : null !== Bs && await this.logInSilently(xs, Bs, {
+                 return "timedOut" === sF ? (console.warn(`No ${IF} sign-in within 6000ms, so starting as a guest`), KF.then((FF => null !== FF && this.logInLate(IF, FF))), !1) : null !== sF && await this.logInSilently(IF, sF, {
```

#### 1619. `bundles/bloxd.io/main.js` (Changed code · before: `L25726-L25727` → after: `L25726-L25727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25726-L25727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25726-L25727) · [Before (L25726-L25727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25726-L25727)

```diff
-               const xs = Pj.e[ss];
-               if (await this.appVersionPolicySettled, !(0, Pj.m)(this.bridge, ss)) throw new Aj.l("unavailable");
+               const IF = Zc.i[FF];
+               if (await this.appVersionPolicySettled, !(0, Zc.x)(this.bridge, FF)) throw new Xc.i("unavailable");
```

#### 1620. `bundles/bloxd.io/main.js` (Changed code · before: `L25729-L25731` → after: `L25729-L25731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25729-L25731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25729-L25731) · [Before (L25729-L25731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25729-L25731)

```diff
-                 const Bs = await this.bridge.request(`${xs}.signIn`, {});
-                 if ((0, Dj.e)(xs, Bs), "reason" in Bs) throw new Aj.l(Bs.reason);
-                 const Gs = (0, nj.i)(this.bridge, Bs);
+                 const sF = await this.bridge.request(`${IF}.signIn`, {});
+                 if ((0, gc.j)(IF, sF), "reason" in sF) throw new Xc.i(sF.reason);
+                 const AF = (0, jc.g)(this.bridge, sF);
```

#### 1621. `bundles/bloxd.io/main.js` (Changed code · before: `L25735` → after: `L25735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25735) · [Before (L25735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25735)

```diff
-                   throw "linkedElsewhere" === (0, oj.u)(Xs) && (0, hj.l)(Gs.accountId, !1), Xs
+                   throw "linkedElsewhere" === (0, Oc.z)(iF) && (0, Ec.j)(AF.accountId, !1), iF
```

#### 1622. `bundles/bloxd.io/main.js` (Changed code · before: `L25740` → after: `L25740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25740) · [Before (L25740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25740)

```diff
-                 return (0, hj.l)(Gs.accountId, !0), Ys
+                 return (0, Ec.j)(AF.accountId, !0), uF
```

#### 1623. `bundles/bloxd.io/main.js` (Changed code · before: `L25746-L25747` → after: `L25746-L25747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25746-L25747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25746-L25747) · [Before (L25746-L25747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25746-L25747)

```diff
-               (0, Pj.f)(this.bridge) === ss && ((0, Pj.k)(), this.bridge.request(`${Pj.e[ss]}.signOut`, {}).catch((ds => {
-                 console.warn(`Failed to sign the app's ${ss} sign-in out:`, ds)
+               (0, Zc.k)(this.bridge) === FF && ((0, Zc.t)(), this.bridge.request(`${Zc.i[FF]}.signOut`, {}).catch((cF => {
+                 console.warn(`Failed to sign the app's ${FF} sign-in out:`, cF)
```

#### 1624. `bundles/bloxd.io/main.js` (Changed code · before: `L25751` → after: `L25751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25751) · [Before (L25751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25751)

```diff
-               const xs = Pj.e[ss];
+               const IF = Zc.i[FF];
```

#### 1625. `bundles/bloxd.io/main.js` (Changed code · before: `L25753-L25757` → after: `L25753-L25757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25753-L25757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25753-L25757) · [Before (L25753-L25757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25753-L25757)

```diff
-                 if (await this.appVersionPolicySettled, !(0, Pj.m)(this.bridge, ss)) return console.log(`Not signing in with ${ss}: the app version policy switches ${xs} off`), jd;
-                 if (null !== Ej.c.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${ss}: the app must update first`), jd;
-                 if (!ds()) return console.log(`Not signing in with ${ss}: the player left the homepage or signed out while the app version policy loaded`), jd;
-                 const fs = await this.bridge.request(`${xs}.signInSilently`, {});
-                 return (0, Dj.e)(xs, fs), "reason" in fs ? (console.log(`No silent ${ss} sign-in: ${fs.reason}`), "dismissed" === fs.reason && (0, Pj.k)(), {
+                 if (await this.appVersionPolicySettled, !(0, Zc.x)(this.bridge, FF)) return console.log(`Not signing in with ${FF}: the app version policy switches ${IF} off`), vc;
+                 if (null !== oc.c.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${FF}: the app must update first`), vc;
+                 if (!cF()) return console.log(`Not signing in with ${FF}: the player left the homepage or signed out while the app version policy loaded`), vc;
+                 const KF = await this.bridge.request(`${IF}.signInSilently`, {});
+                 return (0, gc.j)(IF, KF), "reason" in KF ? (console.log(`No silent ${FF} sign-in: ${KF.reason}`), "dismissed" === KF.reason && (0, Zc.t)(), {
```

#### 1626. `bundles/bloxd.io/main.js` (Changed code · before: `L25759` → after: `L25759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25759) · [Before (L25759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25759)

```diff
-                   asked: (0, Dj.d)(fs)
+                   asked: (0, gc.i)(KF)
```

#### 1627. `bundles/bloxd.io/main.js` (Changed code · before: `L25761` → after: `L25761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25761) · [Before (L25761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25761)

```diff
-                   credential: (0, nj.i)(this.bridge, fs),
+                   credential: (0, jc.g)(this.bridge, KF),
```

#### 1628. `bundles/bloxd.io/main.js` (Changed code · before: `L25765` → after: `L25765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25765) · [Before (L25765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25765)

```diff
-                 return console.warn(`The app's silent ${ss} sign-in failed:`, fs), jd
+                 return console.warn(`The app's silent ${FF} sign-in failed:`, KF), vc
```

#### 1629. `bundles/bloxd.io/main.js` (Changed code · before: `L25789` → after: `L25789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25789) · [Before (L25789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25789)

```diff
-                 if (void 0 !== Bs && rs.whamm !== Bs) throw new Aj.e(`The ${rs.type} login now goes to another account`);
+                 if (void 0 !== sF && bF.whamm !== sF) throw new Xc.b(`The ${bF.type} login now goes to another account`);
```

#### 1630. `bundles/bloxd.io/main.js` (Changed code · before: `L25795` → after: `L25795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25795) · [Before (L25795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25795)

```diff
-                 return (0, hj.e)(ss.accountId) ? {
+                 return (0, Ec.f)(FF.accountId) ? {
```

#### 1631. `bundles/bloxd.io/main.js` (Changed code · before: `L25803` → after: `L25803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25803) · [Before (L25803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25803)

```diff
-                 return "switchNeedsConfirm" === (null === xs || void 0 === xs ? void 0 : xs.errorCode) ? this.offerSwitch(ss, ds, xs.name) : null !== xs ? console.log(`The index server refused the silent ${ss} login: ${xs.errorCode}`) : console.warn(`Failed to log in with ${ss} a … [truncated]
+                 return "switchNeedsConfirm" === (null === IF || void 0 === IF ? void 0 : IF.errorCode) ? this.offerSwitch(FF, cF, IF.name) : null !== IF ? console.log(`The index server refused the silent ${FF} login: ${IF.errorCode}`) : console.warn(`Failed to log in with ${FF} a … [truncated]
```

#### 1632. `bundles/bloxd.io/main.js` (Changed code · before: `L25810-L25811` → after: `L25810-L25811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25810-L25811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25810-L25811) · [Before (L25810-L25811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25810-L25811)

```diff
-                   const xs = !(0, Pj.j)() && dd(ds);
-                   return xs || console.log(`Dropping a late ${ss} sign-in`), xs
+                   const IF = !(0, Zc.s)() && FI(cF);
+                   return IF || console.log(`Dropping a late ${FF} sign-in`), IF
```

#### 1633. `bundles/bloxd.io/main.js` (Changed code · before: `L25823` → after: `L25823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25823) · [Before (L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25823)

```diff
-                     }), (0, hj.l)(ds.accountId, !0);
+                     }), (0, Ec.j)(cF.accountId, !0);
```

#### 1634. `bundles/bloxd.io/main.js` (Changed code · before: `L25829` → after: `L25829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25829) · [Before (L25829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25829)

```diff
-                     }) || console.log(`Didn't switch to the ${ss} account: the player is no longer a guest on the homepage`)
+                     }) || console.log(`Didn't switch to the ${FF} account: the player is no longer a guest on the homepage`)
```

#### 1635. `bundles/bloxd.io/main.js` (Changed code · before: `L25834` → after: `L25834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25834) · [Before (L25834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25834)

```diff
-                     }), (0, hj.l)(ds.accountId, !1)
+                     }), (0, Ec.j)(cF.accountId, !1)
```

#### 1636. `bundles/bloxd.io/main.js` (Changed code · before: `L25840-L25843` → after: `L25840-L25843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25840-L25843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25840-L25843) · [Before (L25840-L25843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25840-L25843)

```diff
-           var fd = xs(2302),
-             Jd = xs(2252),
-             Bd = xs(1807);
-           const Gd = `${rs.c.CRAZY_GAMES}:login:cg_page`;
+           var II = IF(2233),
+             KI = IF(2187),
+             sI = IF(1745);
+           const AI = `${bF.d.CRAZY_GAMES}:login:cg_page`;
```

#### 1637. `bundles/bloxd.io/main.js` (Changed code · before: `L25863-L25864` → after: `L25863-L25864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25863-L25864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25863-L25864) · [Before (L25863-L25864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25863-L25864)

```diff
-               isOnHomepage: Mj.c,
-               whenOnHomepage: Mj.d,
+               isOnHomepage: Nc.g,
+               whenOnHomepage: Nc.j,
```

#### 1638. `bundles/bloxd.io/main.js` (Changed code · before: `L25878` → after: `L25878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25878) · [Before (L25878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25878)

```diff
-             return vs.b.getRecaptchaToken().catch((ss => (console.error("Failed to get token via method B:", ss), null)))
+             return xF.d.getRecaptchaToken().catch((FF => (console.error("Failed to get token via method B:", FF), null)))
```

#### 1639. `bundles/bloxd.io/main.js` (Changed code · before: `L25882` → after: `L25882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25882) · [Before (L25882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25882)

```diff
-             if ((0, hs.i)("pending"), await rj.appBridge.ready, Wd && ss.usesAppCheck() && await (rd ??= new Promise((ss => {
+             if ((0, EF.j)("pending"), await bc.appBridge.ready, DI && FF.usesAppCheck() && await (bI ??= new Promise((FF => {
```

#### 1640. `bundles/bloxd.io/main.js` (Changed code · before: `L25884` → after: `L25884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25884) · [Before (L25884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25884)

```diff
-                 Cj.b.then((() => {
+                 dc.c.then((() => {
```

#### 1641. `bundles/bloxd.io/main.js` (Changed code · before: `L25887-L25888` → after: `L25887-L25888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25887-L25888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25887-L25888) · [Before (L25887-L25888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25887-L25888)

```diff
-               })), rd), ss.usesAppCheck()) return (0, hs.i)("appCheck"), uj(xs);
-             vs.b.preload();
+               })), bI), FF.usesAppCheck()) return (0, EF.j)("appCheck"), tc(IF);
+             xF.d.preload();
```

#### 1642. `bundles/bloxd.io/main.js` (Changed code · before: `L25896` → after: `L25896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25896) · [Before (L25896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25896)

```diff
-               Bs = (0, Us.k)();
+               sF = (0, aF.i)();
```

#### 1643. `bundles/bloxd.io/main.js` (Changed code · before: `L25898` → after: `L25898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25898) · [Before (L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25898)

```diff
-               (0, hs.i)("a");
+               (0, EF.j)("a");
```

#### 1644. `bundles/bloxd.io/main.js` (Changed code · before: `L25910` → after: `L25910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25910) · [Before (L25910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25910)

```diff
-               fs.x.a = await (null !== xs && void 0 !== xs ? xs : Ts.m.whenTurnstileLoaded().then((() => Ts.m.getTurnstileToken(ss.whamm, ds)))).catch((ss => (console.error("Failed to get token via method A:", ss), (0, Ts.f)(ss) || (0, Us.l)(), null)))
+               KF.x.a = await (null !== IF && void 0 !== IF ? IF : qF.j.whenTurnstileLoaded().then((() => qF.j.getTurnstileToken(FF.whamm, cF)))).catch((FF => (console.error("Failed to get token via method A:", FF), (0, qF.f)(FF) || (0, aF.k)(), null)))
```

#### 1645. `bundles/bloxd.io/main.js` (Changed code · before: `L25913` → after: `L25913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25913) · [Before (L25913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25913)

```diff
-             null !== fs.x.a ? fs.x.w = null !== (Gs = null === (Xs = (0, ys.d)()) || void 0 === Xs ? void 0 : Xs.id) && void 0 !== Gs ? Gs : null : ((0, hs.i)(Bs ? "a_b" : "b"), fs.x.b = await Ed());
+             null !== KF.x.a ? KF.x.w = null !== (AF = null === (iF = (0, PF.c)()) || void 0 === iF ? void 0 : iF.id) && void 0 !== AF ? AF : null : ((0, EF.j)(sF ? "a_b" : "b"), KF.x.b = await oI());
```

#### 1646. `bundles/bloxd.io/main.js` (Changed code · before: `L25915-L25916` → after: `L25915-L25916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25915-L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25915-L25916) · [Before (L25915-L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25915-L25916)

```diff
-             for (const Ys in fs.x)(0, as.P)(fs.x[Ys]) && delete fs.x[Ys];
-             if (0 === Object.keys(fs.x).length) throw new ej.c("No anti-bot token, as both methods failed");
+             for (const uF in KF.x)(0, lF.y)(KF.x[uF]) && delete KF.x[uF];
+             if (0 === Object.keys(KF.x).length) throw new pc.e("No anti-bot token, as both methods failed");
```

#### 1647. `bundles/bloxd.io/main.js` (Changed code · before: `L25921-L25922` → after: `L25921-L25922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25921-L25922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L25921-L25922) · [Before (L25921-L25922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L25921-L25922)

```diff
-               if ((0, as.P)(fs.x.w) || !(qs instanceof Ys.e) || 400 !== qs.httpCode) throw qs;
-               console.error("The index refused a code for the page's extra Turnstile widget's token:", qs), (0, hs.i)("a_b");
+               if ((0, lF.y)(KF.x.w) || !(rF instanceof uF.d) || 400 !== rF.httpCode) throw rF;
+               console.error("The index refused a code for the page's extra Turnstile widget's token:", rF), (0, EF.j)("a_b");
```
