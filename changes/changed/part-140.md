# Changed — Bundle Modifications Report (Part 140 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `140 / 144` (**462** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 139](part-139.md) · [Part 141 →](part-141.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/main.js` (2117 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 294. `bundles/bloxd.io/main.js` (Changed code · before: `L8824` → after: `L8824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L8824) · [Before (L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L8824)

```diff
-               const fs = await (0, Es.L)(xs);
+               const KF = await (0, oF.G)(IF);
```

#### 295. `bundles/bloxd.io/main.js` (Changed code · before: `L8829` → after: `L8829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L8829) · [Before (L8829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L8829)

```diff
-               return qs.i.setItem(Es.V, (0, Es.o)(Bs)), qs.i.setItem(Es.S, (0, Es.C)(Bs)), qs.i.setItem(Es.N, (0, Es.p)(null !== (ss = Bs.info) && void 0 !== ss ? ss : {}, null !== (ds = cs()) && void 0 !== ds ? ds : "other")), "usable"
+               return rF.g.setItem(oF.R, (0, oF.m)(sF)), rF.g.setItem(oF.Q, (0, oF.z)(sF)), rF.g.setItem(oF.J, (0, oF.q)(null !== (FF = sF.info) && void 0 !== FF ? FF : {}, null !== (cF = LF()) && void 0 !== cF ? cF : "other")), "usable"
```

#### 296. `bundles/bloxd.io/main.js` (Changed code · before: `L8843` → after: `L8843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L8843) · [Before (L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L8843)

```diff
-                     for (let fs, Bs, Gs = 0, Ys = 0; Bs = ss.charAt(Ys++); ~Bs && (fs = Gs % 4 ? 64 * fs + Bs : Bs, Gs++ % 4) ? ds += String.fromCharCode(255 & fs >> (-2 * Gs & 6)) : 0) Bs = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Bs);
+                     for (let KF, sF, AF = 0, uF = 0; sF = FF.charAt(uF++); ~sF && (KF = AF % 4 ? 64 * KF + sF : sF, AF++ % 4) ? cF += String.fromCharCode(255 & KF >> (-2 * AF & 6)) : 0) sF = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(sF);
```

#### 297. `bundles/bloxd.io/main.js` (Changed code · before: `L8850` → after: `L8850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L8850) · [Before (L8850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L8850)

```diff
-                 return Ys ? Bs = Ys : (Bs = Kj.kGdYVv(Bs), ss[Gs] = Bs), Bs
+                 return uF ? sF = uF : (sF = kc.kGdYVv(sF), FF[AF] = sF), sF
```

#### 298. `bundles/bloxd.io/main.js` (Changed code · before: `L8871` → after: `L8871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L8871) · [Before (L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L8871)

```diff
-                 ss = null !== (ds = ss) && void 0 !== ds ? ds : "";
+                 FF = null !== (cF = FF) && void 0 !== cF ? cF : "";
```

#### 299. `bundles/bloxd.io/main.js` (Changed code · before: `L8875` → after: `L8875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L8875) · [Before (L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L8875)

```diff
-                   xs += (null !== (fs = ss[Bs]) && void 0 !== fs ? fs : Bs.toString()).charCodeAt(0).toString(32)
+                   IF += (null !== (KF = FF[sF]) && void 0 !== KF ? KF : sF.toString()).charCodeAt(0).toString(32)
```

#### 300. `bundles/bloxd.io/main.js` (Changed code · before: `L8879` → after: `L8879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L8879) · [Before (L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L8879)

```diff
-               Vj = xs(861).shouldUseUkPrivacyPolicy;
+               zc = IF(887).shouldUseUkPrivacyPolicy;
```

#### 301. `bundles/bloxd.io/main.js` (Changed code · before: `L8882` → after: `L8882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L8882) · [Before (L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L8882)

```diff
-         }, , , , , , , , function(ss) {
+         }, , function(FF) {
```

#### 302. `bundles/bloxd.io/main.js` (Changed code · before: `L9164` → after: `L9164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L9164) · [Before (L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L9164)

```diff
-               var fs, Bs = (fs = xs(91)) && fs.__esModule ? fs : {
+               var KF, sF = (KF = IF(91)) && KF.__esModule ? KF : {
```

#### 303. `bundles/bloxd.io/main.js` (Changed code · before: `L9216` → after: `L9216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L9216) · [Before (L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L9216)

```diff
-                 return ss && ss.__esModule ? ss : {
+                 return FF && FF.__esModule ? FF : {
```

#### 304. `bundles/bloxd.io/main.js` (Changed code · before: `L9282` → after: `L9282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L9282) · [Before (L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L9282)

```diff
-                 }, ds.IK = function() {
+                 }, cF.gY = function() {
```

#### 305. `bundles/bloxd.io/main.js` (Changed code · before: `L9285` → after: `L9285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L9285) · [Before (L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L9285)

```diff
-                   return ss ? String(this.IK().name).toLowerCase() || "" : this.IK().name || ""
+                   return FF ? String(this.gY().name).toLowerCase() || "" : this.gY().name || ""
```

#### 306. `bundles/bloxd.io/main.js` (Changed code · before: `L9365` → after: `L9365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L9365) · [Before (L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L9365)

```diff
-               var fs, Bs = (fs = xs(17)) && fs.__esModule ? fs : {
+               var KF, sF = (KF = IF(17)) && KF.__esModule ? KF : {
```

#### 307. `bundles/bloxd.io/main.js` (Changed code · before: `L9765` → after: `L9765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L9765) · [Before (L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L9765)

```diff
-               var fs, Bs = (fs = xs(17)) && fs.__esModule ? fs : {
+               var KF, sF = (KF = IF(17)) && KF.__esModule ? KF : {
```

#### 308. `bundles/bloxd.io/main.js` (Changed code · before: `L9906` → after: `L9906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L9906) · [Before (L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L9906)

```diff
-               var fs, Bs = (fs = xs(17)) && fs.__esModule ? fs : {
+               var KF, sF = (KF = IF(17)) && KF.__esModule ? KF : {
```

#### 309. `bundles/bloxd.io/main.js` (Changed code · before: `L10106` → after: `L10106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10106) · [Before (L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10106)

```diff
-               var fs, Bs = (fs = xs(17)) && fs.__esModule ? fs : {
+               var KF, sF = (KF = IF(17)) && KF.__esModule ? KF : {
```

#### 310. `bundles/bloxd.io/main.js` (Changed code · before: `L10182` → after: `L10182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10182) · [Before (L10182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10182)

```diff
-           var fs = xs(133);
+           var KF = IF(137);
```

#### 311. `bundles/bloxd.io/main.js` (Changed code · before: `L10184` → after: `L10184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10184) · [Before (L10184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10184)

```diff
-             Gs = ["lobby", "vm", "scope", "category", "section", "page", "tab", "sort", "filters", "q", "replay", "endedAt", Bs, fs.k];
+             AF = ["lobby", "vm", "scope", "category", "section", "page", "tab", "sort", "filters", "q", "replay", "endedAt", sF, KF.p];
```

#### 312. `bundles/bloxd.io/main.js` (Changed code · before: `L10219` → after: `L10219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10219) · [Before (L10219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10219)

```diff
-                 Xs = fs.pathname + (Ys ? `?${Ys}` : "") + fs.hash;
+                 iF = KF.pathname + (uF ? `?${uF}` : "") + KF.hash;
```

#### 313. `bundles/bloxd.io/main.js` (Changed code · before: `L10236` → after: `L10236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10236) · [Before (L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10236)

```diff
-                     for (let fs, Bs, Gs = 0, Ys = 0; Bs = ss.charAt(Ys++); ~Bs && (fs = Gs % 4 ? 64 * fs + Bs : Bs, Gs++ % 4) ? ds += String.fromCharCode(255 & fs >> (-2 * Gs & 6)) : 0) Bs = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Bs);
+                     for (let KF, sF, AF = 0, uF = 0; sF = FF.charAt(uF++); ~sF && (KF = AF % 4 ? 64 * KF + sF : sF, AF++ % 4) ? cF += String.fromCharCode(255 & KF >> (-2 * AF & 6)) : 0) sF = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(sF);
```

#### 314. `bundles/bloxd.io/main.js` (Changed code · before: `L10243` → after: `L10243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10243) · [Before (L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10243)

```diff
-                 return Ys ? Bs = Ys : (Bs = Xs.TgIWQA(Bs), ss[Gs] = Bs), Bs
+                 return uF ? sF = uF : (sF = iF.TgIWQA(sF), FF[AF] = sF), sF
```

#### 315. `bundles/bloxd.io/main.js` (Changed code · before: `L10255` → after: `L10255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10255) · [Before (L10255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10255)

```diff
-                 "string" === typeof(null === (ds = ss.data) || void 0 === ds ? void 0 : ds.type) && "updateSearchParam" === (null === (xs = ss.data) || void 0 === xs ? void 0 : xs.type) && (console.log(`Adding search param ${ss.data.name} with value ${ss.data.value}`), Ys.setSear … [truncated]
+                 "string" === typeof(null === (cF = FF.data) || void 0 === cF ? void 0 : cF.type) && "updateSearchParam" === (null === (IF = FF.data) || void 0 === IF ? void 0 : IF.type) && (console.log(`Adding search param ${FF.data.name} with value ${FF.data.value}`), uF.setSear … [truncated]
```

#### 316. `bundles/bloxd.io/main.js` (Changed code · before: `L10282` → after: `L10282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10282) · [Before (L10282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10282)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 317. `bundles/bloxd.io/main.js` (Changed code · before: `L10284-L10285` → after: `L10284-L10285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10284-L10285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10284-L10285) · [Before (L10284-L10285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10284-L10285)

```diff
-             c: () => qs,
-             f: () => ws,
+             d: () => rF,
+             g: () => QF,
```

#### 318. `bundles/bloxd.io/main.js` (Changed code · before: `L10287-L10289` → after: `L10287-L10289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10287-L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10287-L10289) · [Before (L10287-L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10287-L10289)

```diff
-             j: () => is,
-             k: () => Ns,
-             n: () => Ks
+             m: () => JF,
+             p: () => GF,
+             q: () => kF
```

#### 319. `bundles/bloxd.io/main.js` (Changed code · before: `L10291-L10296` → after: `L10291-L10296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10291-L10296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10291-L10296) · [Before (L10291-L10296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10291-L10296)

```diff
-           var fs = xs(136),
-             Bs = xs(439),
-             Gs = xs(784),
-             Ys = xs(456),
-             Xs = xs(139),
-             rs = xs(744);
+           var KF = IF(144),
+             sF = IF(432),
+             AF = IF(776),
+             uF = IF(450),
+             iF = IF(147),
+             bF = IF(741);
```

#### 320. `bundles/bloxd.io/main.js` (Changed code · before: `L10300` → after: `L10300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10300) · [Before (L10300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10300)

```diff
-             return !(null === (xs = (0, Xs.b)(fs.d, ss)) || void 0 === xs || !xs.showWorldsInsteadOfCustomLobbies) && (0, Bs.z)(ds)
+             return !(null === (IF = (0, iF.d)(KF.d, FF)) || void 0 === IF || !IF.showWorldsInsteadOfCustomLobbies) && (0, sF.D)(cF)
```

#### 321. `bundles/bloxd.io/main.js` (Changed code · before: `L10305-L10306` → after: `L10305-L10306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10305-L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10305-L10306) · [Before (L10305-L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10305-L10306)

```diff
-             fs = Es(ss, ds) ? Ls : ws(ss);
-             let Bs = `/play/${encodeURIComponent(fs)}`;
+             KF = oF(FF, cF) ? YF : QF(FF);
+             let sF = `/play/${encodeURIComponent(KF)}`;
```

#### 322. `bundles/bloxd.io/main.js` (Changed code · before: `L10308` → after: `L10308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10308) · [Before (L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10308)

```diff
-             (0, rs.P)(ds) || Gs.set("lobby", ds), (0, rs.P)(ds) || (0, rs.P)(xs) || Gs.set("vm", xs);
+             (0, bF.y)(cF) || AF.set("lobby", cF), (0, bF.y)(cF) || (0, bF.y)(IF) || AF.set("vm", IF);
```

#### 323. `bundles/bloxd.io/main.js` (Changed code · before: `L10310` → after: `L10310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10310) · [Before (L10310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10310)

```diff
-             return Ys && (Bs += `?${Ys}`), Bs
+             return uF && (sF += `?${uF}`), sF
```

#### 324. `bundles/bloxd.io/main.js` (Changed code · before: `L10315` → after: `L10315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10315) · [Before (L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10315)

```diff
-             const xs = new URL(ss, Gs.c);
+             const IF = new URL(FF, AF.e);
```

#### 325. `bundles/bloxd.io/main.js` (Changed code · before: `L10318` → after: `L10318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10318) · [Before (L10318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10318)

```diff
-             return `${xs.pathname}${""===xs.search?"?":`${xs.search}&`}${Ns}=${fs}`
+             return `${IF.pathname}${""===IF.search?"?":`${IF.search}&`}${GF}=${KF}`
```

#### 326. `bundles/bloxd.io/main.js` (Changed code · before: `L10323` → after: `L10323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10323) · [Before (L10323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10323)

```diff
-             const Bs = null === (ds = (0, Xs.b)(fs.d, ss)) || void 0 === ds ? void 0 : ds.urlGameName;
+             const sF = null === (cF = (0, iF.d)(KF.d, FF)) || void 0 === cF ? void 0 : cF.urlGameName;
```

#### 327. `bundles/bloxd.io/main.js` (Changed code · before: `L10325-L10327` → after: `L10325-L10327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10325-L10327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10325-L10327) · [Before (L10325-L10327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10325-L10327)

```diff
-             const Gs = (0, Ys.rc)(ss),
-               rs = null === (xs = (0, Xs.b)(fs.d, Gs)) || void 0 === xs ? void 0 : xs.urlGameNameWithoutVariation;
-             return rs ? `${rs}${ss.slice(Gs.length)}` : ss
+             const AF = (0, uF.hc)(FF),
+               bF = null === (IF = (0, iF.d)(KF.d, AF)) || void 0 === IF ? void 0 : IF.urlGameNameWithoutVariation;
+             return bF ? `${bF}${FF.slice(AF.length)}` : FF
```

#### 328. `bundles/bloxd.io/main.js` (Changed code · before: `L10339` → after: `L10339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10339) · [Before (L10339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10339)

```diff
-             return (0, Bs.D)(xs) ? xs : null !== (ds = function() {
+             return (0, sF.F)(IF) ? IF : null !== (cF = function() {
```

#### 329. `bundles/bloxd.io/main.js` (Changed code · before: `L10348` → after: `L10348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10348) · [Before (L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10348)

```diff
-             }().get(ss.toLowerCase())) && void 0 !== ds ? ds : xs
+             }().get(FF.toLowerCase())) && void 0 !== cF ? cF : IF
```

#### 330. `bundles/bloxd.io/main.js` (Changed code · before: `L10350` → after: `L10350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10350) · [Before (L10350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10350)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 331. `bundles/bloxd.io/main.js` (Changed code · before: `L10353-L10355` → after: `L10353-L10355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10353-L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10353-L10355) · [Before (L10353-L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10353-L10355)

```diff
-             e: () => Gj,
-             g: () => Xj,
-             j: () => Yj
+             f: () => Ac,
+             h: () => ic,
+             i: () => uc
```

#### 332. `bundles/bloxd.io/main.js` (Changed code · before: `L10357-L10362` → after: `L10357-L10364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10357-L10364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10357-L10364) · [Before (L10357-L10362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10357-L10362)

```diff
-           var fs = xs(139),
-             Bs = xs(142),
-             Gs = xs(150);
-           var Ys = xs(155),
-             Xs = xs(164),
-             rs = xs(171),
+           var KF = IF(147),
+             sF = IF(153),
+             AF = IF(155);
+           var uF = IF(159),
+             iF = IF(162),
+             bF = IF(165),
+             oF = IF(173),
+             rF = IF(175),
```

#### 333. `bundles/bloxd.io/main.js` (Changed code · before: `L10364-L10366` → after: `L10366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10366) · [Before (L10364-L10366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10364-L10366)

```diff
-             qs = xs(181),
-             Ns = xs(184),
-             Ks = xs(186);
+             kF = IF(188);
```

#### 334. `bundles/bloxd.io/main.js` (Changed code · before: `L10382-L10387` → after: `L10382-L10387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10382-L10387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10382-L10387) · [Before (L10382-L10387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10382-L10387)

```diff
-           var Ls = xs(191),
-             Vs = xs(193),
-             Fs = xs(202),
-             is = xs(205),
-             Os = xs(212),
-             ps = xs(216);
+           var YF = IF(201),
+             zF = IF(206),
+             BF = IF(208),
+             JF = IF(213),
+             SF = IF(222),
+             VF = IF(228);
```

#### 335. `bundles/bloxd.io/main.js` (Changed code · before: `L10403-L10409` → after: `L10403-L10407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10403-L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10403-L10407) · [Before (L10403-L10409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10403-L10409)

```diff
-           var gs = xs(221),
-             es = xs(226),
-             Rs = xs(235),
-             Ss = xs(238),
-             bs = xs(241),
-             Ws = xs(249),
-             cs = xs(258),
+           var RF = IF(237),
+             pF = IF(245),
+             fF = IF(248),
+             MF = IF(255),
+             eF = IF(263),
```

#### 336. `bundles/bloxd.io/main.js` (Changed code · before: `L10411-L10412` → after: `L10409-L10411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10409-L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10409-L10411) · [Before (L10411-L10412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10411-L10412)

```diff
-             vs = xs(270),
-             Us = xs(279),
+             LF = IF(271),
+             CF = IF(275),
+             xF = IF(282),
```

#### 337. `bundles/bloxd.io/main.js` (Changed code · before: `L10415` → after: `L10414-L10415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10414-L10415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10414-L10415) · [Before (L10415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10415)

```diff
-             Zs = xs(293),
+             PF = IF(292),
+             TF = IF(298),
```

#### 338. `bundles/bloxd.io/main.js` (Changed code · before: `L10417-L10422` → after: `L10417-L10424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10417-L10424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10417-L10424) · [Before (L10417-L10422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10417-L10422)

```diff
-             As = xs(306),
-             zs = xs(313),
-             as = xs(317),
-             ls = xs(325),
-             os = xs(333),
-             ms = xs(342),
+             XF = IF(307),
+             yF = IF(311),
+             lF = IF(319),
+             HF = IF(323),
+             OF = IF(332),
+             UF = IF(337),
+             hF = IF(340),
+             mF = IF(345),
```

#### 339. `bundles/bloxd.io/main.js` (Changed code · before: `L10424-L10430` → after: `L10426-L10430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10426-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10426-L10430) · [Before (L10424-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10424-L10430)

```diff
-             Qs = xs(355),
-             ks = xs(363),
-             Ps = xs(371),
-             ns = xs(377),
-             Ms = xs(379),
-             ts = xs(387),
-             hs = xs(396);
+             ZF = IF(352),
+             jF = IF(359),
+             NF = IF(366),
+             wF = IF(373),
+             EF = IF(377);
```

#### 340. `bundles/bloxd.io/main.js` (Changed code · before: `L10445-L10448` → after: `L10445-L10448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10445-L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10445-L10448) · [Before (L10445-L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10445-L10448)

```diff
-           var sj = xs(402),
-             jj = xs(410),
-             dj = xs(412);
-           var xj = xs(418);
+           var WF = IF(380),
+             vF = IF(384),
+             Fc = IF(393);
+           var cc = IF(396);
```

#### 341. `bundles/bloxd.io/main.js` (Changed code · before: `L10452-L10453` → after: `L10452-L10453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10452-L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10452-L10453) · [Before (L10452-L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10452-L10453)

```diff
-               parkour: Bs.c,
-               fishing: Gs.e,
+               parkour: sF.b,
+               fishing: AF.d,
```

#### 342. `bundles/bloxd.io/main.js` (Changed code · before: `L10482-L10484` → after: `L10482-L10484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10482-L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10482-L10484) · [Before (L10482-L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10482-L10484)

```diff
-               dressUp: ks.d,
-               eatToGrow: jj.d,
-               backrooms: dj.e,
+               dressUp: nF.b,
+               eatToGrow: vF.c,
+               backrooms: Fc.d,
```

#### 343. `bundles/bloxd.io/main.js` (Changed code · before: `L10505` → after: `L10505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10505) · [Before (L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10505)

```diff
-               shooting: Es.d,
+               shooting: oF.e,
```

#### 344. `bundles/bloxd.io/main.js` (Changed code · before: `L10507` → after: `L10507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10507) · [Before (L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10507)

```diff
-                 ...Es.d,
+                 ...oF.e,
```

#### 345. `bundles/bloxd.io/main.js` (Changed code · before: `L10516` → after: `L10516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10516) · [Before (L10516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10516)

```diff
-                 ...Es.d,
+                 ...oF.e,
```

#### 346. `bundles/bloxd.io/main.js` (Changed code · before: `L10525` → after: `L10525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10525) · [Before (L10525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10525)

```diff
-                 ...as.b
+                 ...lF.c
```

#### 347. `bundles/bloxd.io/main.js` (Changed code · before: `L10528` → after: `L10528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10528) · [Before (L10528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10528)

```diff
-                 ...as.b,
+                 ...lF.c,
```

#### 348. `bundles/bloxd.io/main.js` (Changed code · before: `L10532` → after: `L10532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10532) · [Before (L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10532)

```diff
-                 ...as.b,
+                 ...lF.c,
```

#### 349. `bundles/bloxd.io/main.js` (Changed code · before: `L10536` → after: `L10536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10536) · [Before (L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10536)

```diff
-                 ...as.b,
+                 ...lF.c,
```

#### 350. `bundles/bloxd.io/main.js` (Changed code · before: `L10540` → after: `L10540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10540) · [Before (L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10540)

```diff
-                 ...as.b,
+                 ...lF.c,
```

#### 351. `bundles/bloxd.io/main.js` (Changed code · before: `L10545` → after: `L10545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10545) · [Before (L10545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10545)

```diff
-               skyblock: Ks.c,
+               skyblock: kF.e,
```

#### 352. `bundles/bloxd.io/main.js` (Changed code · before: `L10548` → after: `L10548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10548) · [Before (L10548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10548)

```diff
-                 ...Ks.c,
+                 ...kF.e,
```

#### 353. `bundles/bloxd.io/main.js` (Changed code · before: `L10556` → after: `L10556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10556) · [Before (L10556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10556)

```diff
-                 ...Ks.c,
+                 ...kF.e,
```

#### 354. `bundles/bloxd.io/main.js` (Changed code · before: `L10561` → after: `L10561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10561) · [Before (L10561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10561)

```diff
-                 ...Ks.c,
+                 ...kF.e,
```

#### 355. `bundles/bloxd.io/main.js` (Changed code · before: `L10566` → after: `L10566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10566) · [Before (L10566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10566)

```diff
-                 ...Ks.c,
+                 ...kF.e,
```

#### 356. `bundles/bloxd.io/main.js` (Changed code · before: `L10571` → after: `L10571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10571) · [Before (L10571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10571)

```diff
-                 ...Ks.c,
+                 ...kF.e,
```

#### 357. `bundles/bloxd.io/main.js` (Changed code · before: `L10576` → after: `L10576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10576) · [Before (L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10576)

```diff
-                 ...Ks.c,
+                 ...kF.e,
```

#### 358. `bundles/bloxd.io/main.js` (Changed code · before: `L10581` → after: `L10581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10581) · [Before (L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10581)

```diff
-                 ...Ks.c,
+                 ...kF.e,
```

#### 359. `bundles/bloxd.io/main.js` (Changed code · before: `L10585-L10587` → after: `L10585-L10587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10585-L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10585-L10587) · [Before (L10585-L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10585-L10587)

```diff
-               skywars: Ls.c,
-               plots: Vs.c,
-               pirates: Fs.e,
+               skywars: YF.e,
+               plots: zF.b,
+               pirates: BF.c,
```

#### 360. `bundles/bloxd.io/main.js` (Changed code · before: `L10590` → after: `L10590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10590) · [Before (L10590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10590)

```diff
-               luckyBattlegrounds: ps.c,
+               luckyBattlegrounds: VF.e,
```

#### 361. `bundles/bloxd.io/main.js` (Changed code · before: `L10610-L10614` → after: `L10610-L10614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10610-L10614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10610-L10614) · [Before (L10610-L10614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10610-L10614)

```diff
-               simonSays: ms.e,
-               snowballForts: ls.d,
-               carDash: os.c,
-               goalRush: ns.c,
-               doodle: gs.c,
+               simonSays: UF.c,
+               snowballForts: HF.b,
+               carDash: OF.b,
+               goalRush: jF.d,
+               doodle: RF.d,
```

#### 362. `bundles/bloxd.io/main.js` (Changed code · before: `L10616` → after: `L10616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10616) · [Before (L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10616)

```diff
-                 ...gs.c,
+                 ...RF.d,
```

#### 363. `bundles/bloxd.io/main.js` (Changed code · before: `L10620` → after: `L10620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10620) · [Before (L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10620)

```diff
-                 ...gs.c,
+                 ...RF.d,
```

#### 364. `bundles/bloxd.io/main.js` (Changed code · before: `L10623` → after: `L10623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10623) · [Before (L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10623)

```diff
-               greenville: es.c,
+               greenville: pF.b,
```

#### 365. `bundles/bloxd.io/main.js` (Changed code · before: `L10625` → after: `L10625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10625) · [Before (L10625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10625)

```diff
-                 ...es.c,
+                 ...pF.b,
```

#### 366. `bundles/bloxd.io/main.js` (Changed code · before: `L10629` → after: `L10629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10629) · [Before (L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10629)

```diff
-                 ...es.c,
+                 ...pF.b,
```

#### 367. `bundles/bloxd.io/main.js` (Changed code · before: `L10634` → after: `L10634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10634) · [Before (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10634)

```diff
-                 ...Rs.b,
+                 ...fF.d,
```

#### 368. `bundles/bloxd.io/main.js` (Changed code · before: `L10645` → after: `L10645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10645) · [Before (L10645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10645)

```diff
-                 ...Rs.b,
+                 ...fF.d,
```

#### 369. `bundles/bloxd.io/main.js` (Changed code · before: `L10655` → after: `L10655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10655) · [Before (L10655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10655)

```diff
-                 ...Rs.b,
+                 ...fF.d,
```

#### 370. `bundles/bloxd.io/main.js` (Changed code · before: `L10665` → after: `L10665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10665) · [Before (L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10665)

```diff
-                 ...Rs.b,
+                 ...fF.d,
```

#### 371. `bundles/bloxd.io/main.js` (Changed code · before: `L10675` → after: `L10675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10675) · [Before (L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10675)

```diff
-                 ...Rs.b,
+                 ...fF.d,
```

#### 372. `bundles/bloxd.io/main.js` (Changed code · before: `L10685` → after: `L10685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10685) · [Before (L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10685)

```diff
-                 ...Rs.b,
+                 ...fF.d,
```

#### 373. `bundles/bloxd.io/main.js` (Changed code · before: `L10699` → after: `L10699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10699) · [Before (L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10699)

```diff
-                 ...Rs.b,
+                 ...fF.d,
```

#### 374. `bundles/bloxd.io/main.js` (Changed code · before: `L10712-L10713` → after: `L10712-L10713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10712-L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10712-L10713) · [Before (L10712-L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10712-L10713)

```diff
-               murderMystery: Ss.d,
-               ranked: Cs.c,
+               murderMystery: MF.e,
+               ranked: dF.d,
```

#### 375. `bundles/bloxd.io/main.js` (Changed code · before: `L10715` → after: `L10715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10715) · [Before (L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10715)

```diff
-                 ...Cs.c,
+                 ...dF.d,
```

#### 376. `bundles/bloxd.io/main.js` (Changed code · before: `L10723` → after: `L10723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10723) · [Before (L10723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10723)

```diff
-                 ...Cs.c,
+                 ...dF.d,
```

#### 377. `bundles/bloxd.io/main.js` (Changed code · before: `L10731` → after: `L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10731) · [Before (L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10731)

```diff
-                 ...Cs.c,
+                 ...dF.d,
```

#### 378. `bundles/bloxd.io/main.js` (Changed code · before: `L10739` → after: `L10739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10739) · [Before (L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10739)

```diff
-                 ...Cs.c,
+                 ...dF.d,
```

#### 379. `bundles/bloxd.io/main.js` (Changed code · before: `L10747` → after: `L10747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10747) · [Before (L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10747)

```diff
-               hideseek: bs.e,
+               hideseek: eF.b,
```

#### 380. `bundles/bloxd.io/main.js` (Changed code · before: `L10761` → after: `L10761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10761) · [Before (L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10761)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 381. `bundles/bloxd.io/main.js` (Changed code · before: `L10777` → after: `L10777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10777) · [Before (L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10777)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 382. `bundles/bloxd.io/main.js` (Changed code · before: `L10797` → after: `L10797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10797) · [Before (L10797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10797)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 383. `bundles/bloxd.io/main.js` (Changed code · before: `L10815` → after: `L10815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10815) · [Before (L10815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10815)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 384. `bundles/bloxd.io/main.js` (Changed code · before: `L10832` → after: `L10832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10832) · [Before (L10832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10832)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 385. `bundles/bloxd.io/main.js` (Changed code · before: `L10840` → after: `L10840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10840) · [Before (L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10840)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 386. `bundles/bloxd.io/main.js` (Changed code · before: `L10849` → after: `L10849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10849) · [Before (L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10849)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 387. `bundles/bloxd.io/main.js` (Changed code · before: `L10859` → after: `L10859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10859) · [Before (L10859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10859)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 388. `bundles/bloxd.io/main.js` (Changed code · before: `L10865` → after: `L10865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10865) · [Before (L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10865)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 389. `bundles/bloxd.io/main.js` (Changed code · before: `L10882` → after: `L10882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10882) · [Before (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10882)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 390. `bundles/bloxd.io/main.js` (Changed code · before: `L10894` → after: `L10894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10894) · [Before (L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10894)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 391. `bundles/bloxd.io/main.js` (Changed code · before: `L10910` → after: `L10910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10910) · [Before (L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10910)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 392. `bundles/bloxd.io/main.js` (Changed code · before: `L10925` → after: `L10925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10925) · [Before (L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10925)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 393. `bundles/bloxd.io/main.js` (Changed code · before: `L10941` → after: `L10941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L10941) · [Before (L10941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L10941)

```diff
-                 ...Ws.f,
+                 ...DF.e,
```

#### 394. `bundles/bloxd.io/main.js` (Changed code · before: `L11012` → after: `L11012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11012) · [Before (L11012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11012)

```diff
-               infection: cs.d,
+               infection: LF.b,
```

#### 395. `bundles/bloxd.io/main.js` (Changed code · before: `L11024-L11025` → after: `L11024-L11025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11024-L11025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11024-L11025) · [Before (L11024-L11025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11024-L11025)

```diff
-               paintball: Hs.b,
-               naturalDisaster: vs.d,
+               paintball: CF.c,
+               naturalDisaster: xF.b,
```

#### 396. `bundles/bloxd.io/main.js` (Changed code · before: `L11029` → after: `L11029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11029) · [Before (L11029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11029)

```diff
-                 ...ys.e,
+                 ...PF.d,
```

#### 397. `bundles/bloxd.io/main.js` (Changed code · before: `L11036` → after: `L11036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11036) · [Before (L11036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11036)

```diff
-                 ...ys.e,
+                 ...PF.d,
```

#### 398. `bundles/bloxd.io/main.js` (Changed code · before: `L11042` → after: `L11042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11042) · [Before (L11042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11042)

```diff
-                 ...ys.e,
+                 ...PF.d,
```

#### 399. `bundles/bloxd.io/main.js` (Changed code · before: `L11047-L11051` → after: `L11047-L11051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11047-L11051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11047-L11051) · [Before (L11047-L11051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11047-L11051)

```diff
-               arcadeMode: Ys.c,
-               bridgeBattle: Zs.c,
-               tsunami: As.c,
-               cooking: zs.d,
-               knockout: Is.e,
+               arcadeMode: uF.b,
+               bridgeBattle: TF.d,
+               tsunami: XF.e,
+               cooking: yF.e,
+               knockout: hF.d,
```

#### 400. `bundles/bloxd.io/main.js` (Changed code · before: `L11084` → after: `L11084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11084) · [Before (L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11084)

```diff
-               clutch: Qs.d,
+               clutch: mF.b,
```

#### 401. `bundles/bloxd.io/main.js` (Changed code · before: `L11086` → after: `L11086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11086) · [Before (L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11086)

```diff
-                 ...Qs.d,
+                 ...mF.b,
```

#### 402. `bundles/bloxd.io/main.js` (Changed code · before: `L11090` → after: `L11090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11090) · [Before (L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11090)

```diff
-                 ...Qs.d,
+                 ...mF.b,
```

#### 403. `bundles/bloxd.io/main.js` (Changed code · before: `L11094` → after: `L11094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11094) · [Before (L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11094)

```diff
-                 ...Qs.d,
+                 ...mF.b,
```

#### 404. `bundles/bloxd.io/main.js` (Changed code · before: `L11168` → after: `L11168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11168) · [Before (L11168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11168)

```diff
-             return null !== (ds = (0, fs.b)(Bj, ss)) && void 0 !== ds ? ds : null
+             return null !== (cF = (0, KF.d)(sc, FF)) && void 0 !== cF ? cF : null
```

#### 405. `bundles/bloxd.io/main.js` (Changed code · before: `L11173` → after: `L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11173) · [Before (L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11173)

```diff
-             return null !== (ds = null === (xs = Yj(ss)) || void 0 === xs ? void 0 : xs.shaderPackPolicy) && void 0 !== ds ? ds : "strict"
+             return null !== (cF = null === (IF = uc(FF)) || void 0 === IF ? void 0 : IF.shaderPackPolicy) && void 0 !== cF ? cF : "strict"
```

#### 406. `bundles/bloxd.io/main.js` (Changed code · before: `L11197` → after: `L11196-L11197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11196-L11197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11196-L11197) · [Before (L11197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11197)

```diff
-             i: () => Ys
+             i: () => AF,
+             k: () => uF
```

#### 407. `bundles/bloxd.io/main.js` (Changed code · before: `L11199` → after: `L11199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11199) · [Before (L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11199)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 408. `bundles/bloxd.io/main.js` (Changed code · before: `L11201` → after: `L11201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11201) · [Before (L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11201)

```diff
-             c: () => fs
+             b: () => KF
```

#### 409. `bundles/bloxd.io/main.js` (Changed code · before: `L11224` → after: `L11224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11224) · [Before (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11224)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , (FF, cF, IF) => {
```

#### 410. `bundles/bloxd.io/main.js` (Changed code · before: `L11226` → after: `L11226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11226) · [Before (L11226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11226)

```diff
-             e: () => fs
+             d: () => KF
```

#### 411. `bundles/bloxd.io/main.js` (Changed code · before: `L11241` → after: `L11241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11241) · [Before (L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11241)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 412. `bundles/bloxd.io/main.js` (Changed code · before: `L11243` → after: `L11243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11243) · [Before (L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11243)

```diff
-             c: () => fs
+             b: () => KF
```

#### 413. `bundles/bloxd.io/main.js` (Changed code · before: `L11260` → after: `L11260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11260) · [Before (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11260)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 414. `bundles/bloxd.io/main.js` (Changed code · before: `L11284` → after: `L11284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11284) · [Before (L11284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11284)

```diff
-         }, , , , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 415. `bundles/bloxd.io/main.js` (Changed code · before: `L11312` → after: `L11312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11312) · [Before (L11312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11312)

```diff
-             d: () => fs
+             e: () => KF
```

#### 416. `bundles/bloxd.io/main.js` (Changed code · before: `L11364` → after: `L11364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11364) · [Before (L11364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11364)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 417. `bundles/bloxd.io/main.js` (Changed code · before: `L11392` → after: `L11392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11392) · [Before (L11392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11392)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 418. `bundles/bloxd.io/main.js` (Changed code · before: `L11394` → after: `L11394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11394) · [Before (L11394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11394)

```diff
-             c: () => fs
+             e: () => KF
```

#### 419. `bundles/bloxd.io/main.js` (Changed code · before: `L11407` → after: `L11407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11407) · [Before (L11407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11407)

```diff
-               dateAdded: xs(189).d
+               dateAdded: IF(194).d
```

#### 420. `bundles/bloxd.io/main.js` (Changed code · before: `L11411` → after: `L11411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11411) · [Before (L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11411)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 421. `bundles/bloxd.io/main.js` (Changed code · before: `L11419` → after: `L11419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11419) · [Before (L11419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11419)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 422. `bundles/bloxd.io/main.js` (Changed code · before: `L11421` → after: `L11421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11421) · [Before (L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11421)

```diff
-             c: () => fs
+             e: () => KF
```

#### 423. `bundles/bloxd.io/main.js` (Changed code · before: `L11451` → after: `L11451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11451) · [Before (L11451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11451)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 424. `bundles/bloxd.io/main.js` (Changed code · before: `L11453` → after: `L11453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11453) · [Before (L11453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11453)

```diff
-             c: () => fs
+             b: () => KF
```

#### 425. `bundles/bloxd.io/main.js` (Changed code · before: `L11468` → after: `L11468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11468) · [Before (L11468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11468)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , (FF, cF, IF) => {
```

#### 426. `bundles/bloxd.io/main.js` (Changed code · before: `L11470` → after: `L11470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11470) · [Before (L11470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11470)

```diff
-             e: () => fs
+             c: () => KF
```

#### 427. `bundles/bloxd.io/main.js` (Changed code · before: `L11487` → after: `L11487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11487) · [Before (L11487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11487)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 428. `bundles/bloxd.io/main.js` (Changed code · before: `L11512` → after: `L11512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11512) · [Before (L11512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11512)

```diff
-         }, , , , , , , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 429. `bundles/bloxd.io/main.js` (Changed code · before: `L11529` → after: `L11529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11529) · [Before (L11529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11529)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 430. `bundles/bloxd.io/main.js` (Changed code · before: `L11531` → after: `L11531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11531) · [Before (L11531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11531)

```diff
-             c: () => fs
+             e: () => KF
```

#### 431. `bundles/bloxd.io/main.js` (Changed code · before: `L11547` → after: `L11547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11547) · [Before (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11547)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 432. `bundles/bloxd.io/main.js` (Changed code · before: `L11549` → after: `L11549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11549) · [Before (L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11549)

```diff
-             c: () => fs
+             d: () => KF
```

#### 433. `bundles/bloxd.io/main.js` (Changed code · before: `L11575` → after: `L11575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11575) · [Before (L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11575)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , , , , , , , (FF, cF, IF) => {
```

#### 434. `bundles/bloxd.io/main.js` (Changed code · before: `L11577` → after: `L11577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11577) · [Before (L11577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11577)

```diff
-             c: () => fs
+             b: () => KF
```

#### 435. `bundles/bloxd.io/main.js` (Changed code · before: `L11602` → after: `L11602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11602) · [Before (L11602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11602)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 436. `bundles/bloxd.io/main.js` (Changed code · before: `L11604` → after: `L11604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11604) · [Before (L11604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11604)

```diff
-             b: () => fs
+             d: () => KF
```

#### 437. `bundles/bloxd.io/main.js` (Changed code · before: `L11629` → after: `L11629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11629) · [Before (L11629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11629)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 438. `bundles/bloxd.io/main.js` (Changed code · before: `L11631` → after: `L11631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11631) · [Before (L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11631)

```diff
-             d: () => fs
+             e: () => KF
```

#### 439. `bundles/bloxd.io/main.js` (Changed code · before: `L11652` → after: `L11652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11652) · [Before (L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11652)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , , , , , (FF, cF, IF) => {
```

#### 440. `bundles/bloxd.io/main.js` (Changed code · before: `L11654` → after: `L11654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11654) · [Before (L11654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11654)

```diff
-             e: () => fs
+             b: () => KF
```

#### 441. `bundles/bloxd.io/main.js` (Changed code · before: `L11668` → after: `L11668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11668) · [Before (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11668)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 442. `bundles/bloxd.io/main.js` (Changed code · before: `L11670-L11671` → after: `L11670-L11671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11670-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11670-L11671) · [Before (L11670-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11670-L11671)

```diff
-             e: () => fs,
-             f: () => Bs
+             c: () => KF,
+             e: () => sF
```

#### 443. `bundles/bloxd.io/main.js` (Changed code · before: `L11694` → after: `L11694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11694) · [Before (L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11694)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 444. `bundles/bloxd.io/main.js` (Changed code · before: `L11696` → after: `L11696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11696) · [Before (L11696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11696)

```diff
-             d: () => fs
+             b: () => KF
```

#### 445. `bundles/bloxd.io/main.js` (Changed code · before: `L11711` → after: `L11711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11711) · [Before (L11711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11711)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 446. `bundles/bloxd.io/main.js` (Changed code · before: `L11713` → after: `L11713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11713) · [Before (L11713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11713)

```diff
-             b: () => fs
+             c: () => KF
```

#### 447. `bundles/bloxd.io/main.js` (Changed code · before: `L11727` → after: `L11727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11727) · [Before (L11727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11727)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 448. `bundles/bloxd.io/main.js` (Changed code · before: `L11729` → after: `L11729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11729) · [Before (L11729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11729)

```diff
-             d: () => fs
+             b: () => KF
```

#### 449. `bundles/bloxd.io/main.js` (Changed code · before: `L11755` → after: `L11755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11755) · [Before (L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11755)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 450. `bundles/bloxd.io/main.js` (Changed code · before: `L11773` → after: `L11773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11773) · [Before (L11773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11773)

```diff
-         }, , , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 451. `bundles/bloxd.io/main.js` (Changed code · before: `L11792` → after: `L11792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11792) · [Before (L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11792)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 452. `bundles/bloxd.io/main.js` (Changed code · before: `L11794` → after: `L11794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11794) · [Before (L11794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11794)

```diff
-             e: () => fs
+             d: () => KF
```

#### 453. `bundles/bloxd.io/main.js` (Changed code · before: `L11812` → after: `L11812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11812) · [Before (L11812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11812)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 454. `bundles/bloxd.io/main.js` (Changed code · before: `L11814` → after: `L11814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11814) · [Before (L11814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11814)

```diff
-             c: () => fs
+             d: () => KF
```

#### 455. `bundles/bloxd.io/main.js` (Changed code · before: `L11830` → after: `L11830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11830) · [Before (L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11830)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 456. `bundles/bloxd.io/main.js` (Changed code · before: `L11832` → after: `L11832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11832) · [Before (L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11832)

```diff
-             c: () => fs
+             d: () => KF
```

#### 457. `bundles/bloxd.io/main.js` (Changed code · before: `L11852` → after: `L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11852) · [Before (L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11852)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 458. `bundles/bloxd.io/main.js` (Changed code · before: `L11854` → after: `L11854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11854) · [Before (L11854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11854)

```diff
-             c: () => fs
+             e: () => KF
```

#### 459. `bundles/bloxd.io/main.js` (Changed code · before: `L11871` → after: `L11871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11871) · [Before (L11871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11871)

```diff
-         }, , , , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 460. `bundles/bloxd.io/main.js` (Changed code · before: `L11873` → after: `L11873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11873) · [Before (L11873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11873)

```diff
-             d: () => fs
+             e: () => KF
```

#### 461. `bundles/bloxd.io/main.js` (Changed code · before: `L11887` → after: `L11887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11887) · [Before (L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11887)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , , , , , , (FF, cF, IF) => {
```

#### 462. `bundles/bloxd.io/main.js` (Changed code · before: `L11889` → after: `L11889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11889) · [Before (L11889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11889)

```diff
-             b: () => fs
+             c: () => KF
```

#### 463. `bundles/bloxd.io/main.js` (Changed code · before: `L11907` → after: `L11907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11907) · [Before (L11907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11907)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 464. `bundles/bloxd.io/main.js` (Changed code · before: `L11909` → after: `L11909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11909) · [Before (L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11909)

```diff
-             d: () => fs
+             b: () => KF
```

#### 465. `bundles/bloxd.io/main.js` (Changed code · before: `L11924` → after: `L11924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11924) · [Before (L11924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11924)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 466. `bundles/bloxd.io/main.js` (Changed code · before: `L11926` → after: `L11926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11926) · [Before (L11926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11926)

```diff
-             c: () => fs
+             b: () => KF
```

#### 467. `bundles/bloxd.io/main.js` (Changed code · before: `L11940` → after: `L11940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11940) · [Before (L11940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11940)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 468. `bundles/bloxd.io/main.js` (Changed code · before: `L11942` → after: `L11942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11942) · [Before (L11942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11942)

```diff
-             e: () => fs
+             c: () => KF
```

#### 469. `bundles/bloxd.io/main.js` (Changed code · before: `L11955` → after: `L11955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11955) · [Before (L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11955)

```diff
-         }, , , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 470. `bundles/bloxd.io/main.js` (Changed code · before: `L11957` → after: `L11957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11957) · [Before (L11957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11957)

```diff
-             e: () => fs
+             d: () => KF
```

#### 471. `bundles/bloxd.io/main.js` (Changed code · before: `L11971` → after: `L11971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11971) · [Before (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11971)

```diff
-         }, , , , , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 472. `bundles/bloxd.io/main.js` (Changed code · before: `L11973` → after: `L11973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11973) · [Before (L11973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11973)

```diff
-             d: () => fs
+             b: () => KF
```

#### 473. `bundles/bloxd.io/main.js` (Changed code · before: `L11993` → after: `L11993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11993) · [Before (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11993)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 474. `bundles/bloxd.io/main.js` (Changed code · before: `L11995` → after: `L11995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L11995) · [Before (L11995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L11995)

```diff
-             d: () => fs
+             b: () => KF
```

#### 475. `bundles/bloxd.io/main.js` (Changed code · before: `L12009` → after: `L12009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12009) · [Before (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12009)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 476. `bundles/bloxd.io/main.js` (Changed code · before: `L12029` → after: `L12029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12029) · [Before (L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12029)

```diff
-         }, , , , , , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 477. `bundles/bloxd.io/main.js` (Changed code · before: `L12031` → after: `L12031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12031) · [Before (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12031)

```diff
-             c: () => fs
+             d: () => KF
```

#### 478. `bundles/bloxd.io/main.js` (Changed code · before: `L12047` → after: `L12047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12047) · [Before (L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12047)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 479. `bundles/bloxd.io/main.js` (Changed code · before: `L12063` → after: `L12063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12063) · [Before (L12063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12063)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 480. `bundles/bloxd.io/main.js` (Changed code · before: `L12082` → after: `L12082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12082) · [Before (L12082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12082)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 481. `bundles/bloxd.io/main.js` (Changed code · before: `L12099` → after: `L12099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12099) · [Before (L12099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12099)

```diff
-         }, , , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 482. `bundles/bloxd.io/main.js` (Changed code · before: `L12116` → after: `L12116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12116) · [Before (L12116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12116)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 483. `bundles/bloxd.io/main.js` (Changed code · before: `L12118` → after: `L12118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12118) · [Before (L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12118)

```diff
-             d: () => fs
+             c: () => KF
```

#### 484. `bundles/bloxd.io/main.js` (Changed code · before: `L12131` → after: `L12131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12131) · [Before (L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12131)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 485. `bundles/bloxd.io/main.js` (Changed code · before: `L12133` → after: `L12133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12133) · [Before (L12133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12133)

```diff
-             e: () => fs
+             d: () => KF
```

#### 486. `bundles/bloxd.io/main.js` (Changed code · before: `L12147` → after: `L12147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12147) · [Before (L12147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12147)

```diff
-         }, , , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 487. `bundles/bloxd.io/main.js` (Changed code · before: `L12151-L12153` → after: `L12151-L12153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12151-L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12151-L12153) · [Before (L12151-L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12151-L12153)

```diff
-           var fs = xs(139),
-             Bs = xs(427),
-             Gs = xs(431);
+           var KF = IF(147),
+             sF = IF(401),
+             AF = IF(415);
```

#### 488. `bundles/bloxd.io/main.js` (Changed code · before: `L12173` → after: `L12173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12173) · [Before (L12173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12173)

```diff
-           (0, Bs.l)() && (! function(ss) {
+           (0, sF.j)() && (! function(FF) {
```

#### 489. `bundles/bloxd.io/main.js` (Changed code · before: `L12175` → after: `L12175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12175) · [Before (L12175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12175)

```diff
-               const xs = (0, fs.b)({
+               const IF = (0, KF.d)({
```

#### 490. `bundles/bloxd.io/main.js` (Changed code · before: `L12179` → after: `L12179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12179) · [Before (L12179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12179)

```diff
-               if (void 0 !== xs) throw new Error(`Rename ${ds} to ${xs} in packages/shared/src/localConfigValues.ts`);
+               if (void 0 !== IF) throw new Error(`Rename ${cF} to ${IF} in packages/shared/src/localConfigValues.ts`);
```

#### 491. `bundles/bloxd.io/main.js` (Changed code · before: `L12182` → after: `L12182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12182) · [Before (L12182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12182)

```diff
-             if (null !== Ys.localCountry && !Gs.b.includes(Ys.localCountry)) throw new Error(`Set localCountry in packages/shared/src/localConfigValues.ts to a country code such as "GB", not ${String(Ys.localCountry)}`)
+             if (null !== uF.localCountry && !AF.d.includes(uF.localCountry)) throw new Error(`Set localCountry in packages/shared/src/localConfigValues.ts to a country code such as "GB", not ${String(uF.localCountry)}`)
```

#### 492. `bundles/bloxd.io/main.js` (Changed code · before: `L12185` → after: `L12185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12185) · [Before (L12185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12185)

```diff
-               const ss = xs(434);
+               const FF = IF(424);
```

#### 493. `bundles/bloxd.io/main.js` (Changed code · before: `L12205` → after: `L12205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12205) · [Before (L12205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12205)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 494. `bundles/bloxd.io/main.js` (Changed code · before: `L12209-L12210` → after: `L12209-L12210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12209-L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12209-L12210) · [Before (L12209-L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12209-L12210)

```diff
-             h: () => Fs,
-             l: () => Gs
+             f: () => BF,
+             j: () => AF
```

#### 495. `bundles/bloxd.io/main.js` (Changed code · before: `L12212` → after: `L12212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12212) · [Before (L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12212)

```diff
-           var fs = xs(429);
+           var KF = IF(408);
```

#### 496. `bundles/bloxd.io/main.js` (Changed code · before: `L12223` → after: `L12223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12223) · [Before (L12223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12223)

```diff
-               return ss.includes("preprod") || ss.includes(fs.e)
+               return FF.includes("preprod") || FF.includes(KF.b)
```

#### 497. `bundles/bloxd.io/main.js` (Changed code · before: `L12234` → after: `L12234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12234) · [Before (L12234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12234)

```diff
-               if (!Es.includes(ds)) throw new Error(`Invalid port offset "${ss}". Must be one of: ${Es.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+               if (!oF.includes(cF)) throw new Error(`Invalid port offset "${FF}". Must be one of: ${oF.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 498. `bundles/bloxd.io/main.js` (Changed code · before: `L12312` → after: `L12312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12312) · [Before (L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12312)

```diff
-             const ds = Ys() ? ws : Ls;
+             const cF = uF() ? QF : YF;
```

#### 499. `bundles/bloxd.io/main.js` (Changed code · before: `L12324` → after: `L12324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12324) · [Before (L12324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12324)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 500. `bundles/bloxd.io/main.js` (Changed code · before: `L12326-L12327` → after: `L12326-L12327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12326-L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12326-L12327) · [Before (L12326-L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12326-L12327)

```diff
-             e: () => Bs,
-             i: () => fs
+             b: () => sF,
+             c: () => KF
```

#### 501. `bundles/bloxd.io/main.js` (Changed code · before: `L12331` → after: `L12331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12331) · [Before (L12331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12331)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 502. `bundles/bloxd.io/main.js` (Changed code · before: `L12333-L12334` → after: `L12333-L12334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12333-L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12333-L12334) · [Before (L12333-L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12333-L12334)

```diff
-             b: () => Bs,
-             f: () => fs
+             d: () => sF,
+             h: () => KF
```

#### 503. `bundles/bloxd.io/main.js` (Changed code · before: `L12338` → after: `L12338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12338) · [Before (L12338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12338)

```diff
-         }, , , ss => {
+         }, , , , , , , , , FF => {
```

#### 504. `bundles/bloxd.io/main.js` (Changed code · before: `L12343-L12344` → after: `L12343-L12344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12343-L12344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12343-L12344) · [Before (L12343-L12344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12343-L12344)

```diff
-           ds.keys = () => [], ds.resolve = ds, ds.id = 434, ss.exports = ds
-         }, , , , , (ss, ds, xs) => {
+           cF.keys = () => [], cF.resolve = cF, cF.id = 424, FF.exports = cF
+         }, , , , , , , , (FF, cF, IF) => {
```

#### 505. `bundles/bloxd.io/main.js` (Changed code · before: `L12347-L12349` → after: `L12348-L12350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12348-L12350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12348-L12350) · [Before (L12347-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12347-L12349)

```diff
-             G: () => is,
-             H: () => ps,
-             I: () => Vs,
+             F: () => MF,
+             J: () => JF,
+             L: () => VF,
```

#### 506. `bundles/bloxd.io/main.js` (Changed code · before: `L12351` → after: `L12352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12352) · [Before (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12351)

```diff
-             P: () => Zs,
+             N: () => sc,
```

#### 507. `bundles/bloxd.io/main.js` (Changed code · before: `L12359-L12362` → after: `L12359-L12362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12359-L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12359-L12362) · [Before (L12359-L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12359-L12362)

```diff
-             f: () => os,
-             fb: () => as,
-             h: () => us,
-             i: () => qj,
+             d: () => UF,
+             eb: () => bc,
+             g: () => OF,
+             hb: () => lF,
```

#### 508. `bundles/bloxd.io/main.js` (Changed code · before: `L12364-L12369` → after: `L12364-L12366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12364-L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12364-L12366) · [Before (L12364-L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12364-L12369)

```diff
-             j: () => Ej,
-             jb: () => Hs,
-             kb: () => cs,
-             l: () => Ts,
-             lb: () => es,
-             n: () => Xj,
+             k: () => tF,
+             mb: () => CF,
+             o: () => rc,
```

#### 509. `bundles/bloxd.io/main.js` (Changed code · before: `L12371-L12374` → after: `L12368-L12372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12368-L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12368-L12372) · [Before (L12371-L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12371-L12374)

```diff
-             pb: () => Rs,
-             q: () => gs,
-             rb: () => vs,
-             s: () => Jj,
+             p: () => oc,
+             qb: () => pF,
+             sb: () => HF,
+             t: () => qF,
+             u: () => ic,
```

#### 510. `bundles/bloxd.io/main.js` (Changed code · before: `L12376` → after: `L12374-L12376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12374-L12376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12374-L12376) · [Before (L12376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12376)

```diff
-             y: () => Cs,
+             vb: () => fF,
+             x: () => Kc,
+             xb: () => xF,
```

#### 511. `bundles/bloxd.io/main.js` (Changed code · before: `L12379-L12383` → after: `L12379-L12385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12379-L12385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12379-L12385) · [Before (L12379-L12383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12379-L12383)

```diff
-           var fs = xs(763),
-             Bs = xs(443),
-             Gs = xs(136),
-             Ys = xs(456),
-             Xs = xs(755),
+           var KF = IF(766),
+             sF = IF(435),
+             AF = IF(144),
+             uF = IF(450),
+             iF = IF(759),
+             bF = IF(769),
+             oF = IF(741),
```

#### 512. `bundles/bloxd.io/main.js` (Changed code · before: `L12385-L12388` → after: `L12387-L12388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12387-L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12387-L12388) · [Before (L12385-L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12385-L12388)

```diff
-             Es = xs(744),
-             qs = xs(776),
-             Ns = xs(721),
-             Ks = xs(447),
+             GF = IF(718),
+             kF = IF(440),
```

#### 513. `bundles/bloxd.io/main.js` (Changed code · before: `L12390` → after: `L12390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12390) · [Before (L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12390)

```diff
-             Ls = xs(139);
+             YF = IF(147);
```

#### 514. `bundles/bloxd.io/main.js` (Changed code · before: `L12395` → after: `L12395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12395) · [Before (L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12395)

```diff
-             return !(0, Es.P)((0, Ys.Pe)(ss))
+             return !(0, oF.y)((0, uF.Se)(FF))
```

#### 515. `bundles/bloxd.io/main.js` (Changed code · before: `L12403` → after: `L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12403) · [Before (L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12403)

```diff
-             return (0, Ls.d)(ss)
+             return (0, YF.f)(FF)
```

#### 516. `bundles/bloxd.io/main.js` (Changed code · before: `L12408` → after: `L12408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12408) · [Before (L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12408)

```diff
-             return !is(ds) || null === (xs = null === (fs = (0, Gs.j)(ss)) || void 0 === fs ? void 0 : fs.canJoinPublicRequestedLobbyName) || void 0 === xs || xs
+             return !JF(cF) || null === (IF = null === (KF = (0, AF.i)(FF)) || void 0 === KF ? void 0 : KF.canJoinPublicRequestedLobbyName) || void 0 === IF || IF
```

#### 517. `bundles/bloxd.io/main.js` (Changed code · before: `L12412` → after: `L12412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12412) · [Before (L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12412)

```diff
-             return Bs.k.lobbyNameIsGuild(ss) ? fs.b.DISCORD_GUILD : Bs.j.lobbyNameIsDm(ss) ? fs.b.DISCORD_DM : fs.b.STANDARD
+             return sF.k.lobbyNameIsGuild(FF) ? KF.b.DISCORD_GUILD : sF.g.lobbyNameIsDm(FF) ? KF.b.DISCORD_DM : KF.b.STANDARD
```

#### 518. `bundles/bloxd.io/main.js` (Changed code · before: `L12418` → after: `L12418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12418) · [Before (L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12418)

```diff
-               const Bs = (0, Ys.Pe)(ss);
+               const sF = (0, uF.Se)(FF);
```

#### 519. `bundles/bloxd.io/main.js` (Changed code · before: `L12422-L12423` → after: `L12422-L12423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12422-L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12422-L12423) · [Before (L12422-L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12422-L12423)

```diff
-                 const Gs = (null !== (ds = null === (xs = ss.match(/^0+\d/)) || void 0 === xs || null === (fs = xs[0]) || void 0 === fs ? void 0 : fs.length) && void 0 !== ds ? ds : 1) - 1;
-                 ss = `${"0".repeat(Gs)}${Bs}`
+                 const AF = (null !== (cF = null === (IF = FF.match(/^0+\d/)) || void 0 === IF || null === (KF = IF[0]) || void 0 === KF ? void 0 : KF.length) && void 0 !== cF ? cF : 1) - 1;
+                 FF = `${"0".repeat(AF)}${sF}`
```

#### 520. `bundles/bloxd.io/main.js` (Changed code · before: `L12438` → after: `L12438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12438) · [Before (L12438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12438)

```diff
-             if (null === (ds = null === (xs = (0, Gs.j)(Ys)) || void 0 === xs ? void 0 : xs.canCreateCustomLobbies) || void 0 === ds || ds || fs.push("This game does not support creating custom lobbies"), ss.listedOptions.emojis && (Xs = ss.listedOptions.emojis, /^[\p{Emoji}]{1,3 … [truncated]
+             if (null === (cF = null === (IF = (0, AF.i)(uF)) || void 0 === IF ? void 0 : IF.canCreateCustomLobbies) || void 0 === cF || cF || KF.push("This game does not support creating custom lobbies"), FF.listedOptions.emojis && (iF = FF.listedOptions.emojis, /^[\p{Emoji}]{1,3 … [truncated]
```

#### 521. `bundles/bloxd.io/main.js` (Changed code · before: `L12441` → after: `L12441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12441) · [Before (L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12441)

```diff
-               ss.worldOptions.voidDeathHeight && (ds < qs.K || ds > qs.F) && fs.push(`Void Death Height must be between ${qs.K} and ${qs.F}`), ss.worldOptions.worldBorder && (xs < qs.O || xs > qs.H) && fs.push(`World Border must be between ${qs.O} and ${qs.H}`), ss.worldOptions.w … [truncated]
+               FF.worldOptions.voidDeathHeight && (cF < rF.H || cF > rF.D) && KF.push(`Void Death Height must be between ${rF.H} and ${rF.D}`), FF.worldOptions.worldBorder && (IF < rF.L || IF > rF.E) && KF.push(`World Border must be between ${rF.L} and ${rF.E}`), FF.worldOptions.w … [truncated]
```

#### 522. `bundles/bloxd.io/main.js` (Changed code · before: `L12447` → after: `L12447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12447) · [Before (L12447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12447)

```diff
-             return ss !== fs.k && (void 0 !== (0, Ls.b)(Gs.d, ss) || (0, Xs.l)(ss))
+             return FF !== KF.h && (void 0 !== (0, YF.d)(AF.d, FF) || (0, iF.l)(FF))
```

#### 523. `bundles/bloxd.io/main.js` (Changed code · before: `L12453` → after: `L12453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12453) · [Before (L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12453)

```diff
-               const xs = /^[a-z]+:\/\//i.test(ss) ? ss : `https://${ss}`;
+               const IF = /^[a-z]+:\/\//i.test(FF) ? FF : `https://${FF}`;
```

#### 524. `bundles/bloxd.io/main.js` (Changed code · before: `L12462` → after: `L12462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12462) · [Before (L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12462)

```diff
-             const Ys = Object.values(Ks.h).find((ss => ss === `${Bs}.${Gs}`));
+             const uF = Object.values(kF.g).find((FF => FF === `${sF}.${AF}`));
```

#### 525. `bundles/bloxd.io/main.js` (Changed code · before: `L12485` → after: `L12485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12485) · [Before (L12485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12485)

```diff
-             } : ds && (0, rs.b)(ss).length < rs.t ? {
+             } : cF && (0, bF.b)(FF).length < bF.s ? {
```

#### 526. `bundles/bloxd.io/main.js` (Changed code · before: `L12488` → after: `L12488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12488) · [Before (L12488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12488)

```diff
-                 min: String(rs.t)
+                 min: String(bF.s)
```

#### 527. `bundles/bloxd.io/main.js` (Changed code · before: `L12502` → after: `L12502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12502) · [Before (L12502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12502)

```diff
-                     if ("string" !== typeof ds.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof ds.type}. schema.type: ${ds.type}`);
+                     if ("string" !== typeof cF.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof cF.type}. schema.type: ${cF.type}`);
```

#### 528. `bundles/bloxd.io/main.js` (Changed code · before: `L12538` → after: `L12538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12538) · [Before (L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12538)

```diff
-           function as(ss) {
+           function lF(FF) {
```

#### 529. `bundles/bloxd.io/main.js` (Changed code · before: `L12555` → after: `L12555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12555) · [Before (L12555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12555)

```diff
-           const jj = [1, 120, 0, 8, "c", 9, 7, 5, 6, 170, 255, "length", 134, 21, "e", "undefined", void 0, 2, 224, 185, 63, "fromCodePoint", 12, "push", 93, 111, "b"];
+           const vF = ["b", 0, 1, 8, 3, "a", 9, 35, "e", 58, 4, 255, "length", "d", "undefined", void 0, 2, 77, 63, 6, "fromCodePoint", 7, 12, "push", 164];
```

#### 530. `bundles/bloxd.io/main.js` (Changed code · before: `L12558-L12560` → after: `L12558-L12560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12558-L12560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12558-L12560) · [Before (L12558-L12560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12558-L12560)

```diff
-             for (fj(ss[jj[11]] = jj[0], ss[jj[0]] = 'EaHVZABSDobnje1CIxht#cF*dNLwrf2iMU%gqW3.7kTzGQJlX^syPKv+8)O[pR<Y}?"!/5{9&]0=4(|$:>;`@6~,_um', ss[-jj[1]] = "" + (ss[jj[2]] || ""), ss[jj[4]] = ss[-jj[1]].length, ss[-jj[9]] = [], ss[jj[7]] = jj[2], ss[jj[8]] = jj[2], ss[jj[6]]  … [truncated]
-               if (ss[jj[5]] = ss[jj[0]].indexOf(ss[-jj[1]][ss[jj[3]]]), ss[jj[5]] !== -jj[0])
-                 if (ss[jj[6]] < jj[2]) ss[jj[6]] = ss[jj[5]];
+             for (Ic(FF[vF[12]] = vF[2], FF[vF[5]] = 'NPJ>^3#0%}[({um2C]Y1jv*<sz$QoWyw@efqSL4pt+`?aV9_"!5E;~F)D/.|x8=&K6in,7XrGlIBbUdZhkAOTgHcRM:', FF[vF[0]] = "" + (FF[vF[1]] || ""), FF[vF[4]] = FF[vF[0]].length, FF[vF[10]] = [], FF[vF[8]] = vF[1], FF[-vF[9]] = vF[1], FF[vF[7]] = … [truncated]
+               if (FF[vF[6]] = FF[vF[5]].indexOf(FF[vF[0]][FF[vF[3]]]), FF[vF[6]] !== -vF[2])
+                 if (FF[vF[7]] < vF[1]) FF[vF[7]] = FF[vF[6]];
```

#### 531. `bundles/bloxd.io/main.js` (Changed code · before: `L12562` → after: `L12562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12562) · [Before (L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12562)

```diff
-                   fj(ss[jj[6]] += 91 * ss[jj[5]], ss[jj[7]] |= ss[jj[6]] << ss[jj[8]], ss[jj[8]] += (8191 & ss[jj[6]]) > 88 ? 13 : 14);
+                   Ic(FF[vF[7]] += 91 * FF[vF[6]], FF[vF[8]] |= FF[vF[7]] << FF[-vF[9]], FF[-vF[9]] += (8191 & FF[vF[7]]) > 88 ? 13 : 14);
```

#### 532. `bundles/bloxd.io/main.js` (Changed code · before: `L12564-L12567` → after: `L12564-L12567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12564-L12567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12564-L12567) · [Before (L12564-L12567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12564-L12567)

```diff
-                     fj(ss[-jj[9]].push(ss[jj[7]] & jj[10]), ss[jj[7]] >>= jj[3], ss[jj[8]] -= jj[3])
-                   } while (ss[jj[8]] > jj[6]);
-                   ss[jj[6]] = -jj[0]
-                 } return ss[jj[6]] > -jj[0] && ss[-jj[9]].push((ss[jj[7]] | ss[jj[6]] << ss[jj[8]]) & jj[10]),
+                     Ic(FF[vF[10]].push(FF[vF[8]] & vF[11]), FF[vF[8]] >>= vF[3], FF[-vF[9]] -= vF[3])
+                   } while (FF[-vF[9]] > vF[21]);
+                   FF[vF[7]] = -vF[2]
+                 } return FF[vF[7]] > -vF[2] && FF[vF[10]].push((FF[vF[8]] | FF[vF[7]] << FF[-vF[9]]) & vF[11]),
```

#### 533. `bundles/bloxd.io/main.js` (Changed code · before: `L12569-L12570` → after: `L12569-L12570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12569-L12570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12569-L12570) · [Before (L12569-L12570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12569-L12570)

```diff
-                 return ss[jj[11]] = jj[0], typeof ns !== jj[15] && ns ? (new ns).decode(new Ms(ss[jj[2]])) : typeof ts !== jj[15] && ts ? ts.from(ss[jj[2]]).toString("utf-8") : sj(ss[jj[2]])
-               }(ss[-jj[9]])
+                 return FF[vF[12]] = vF[2], typeof jF !== vF[14] && jF ? (new jF).decode(new NF(FF[vF[1]])) : typeof wF !== vF[14] && wF ? wF.from(FF[vF[1]]).toString("utf-8") : WF(FF[vF[1]])
+               }(FF[vF[10]])
```

#### 534. `bundles/bloxd.io/main.js` (Changed code · before: `L12573-L12574` → after: `L12573-L12574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12573-L12574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12573-L12574) · [Before (L12573-L12574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12573-L12574)

```diff
-           function xj(ss) {
-             return typeof Qs[ss] === jj[15] ? Qs[ss] = dj(ks[ss]) : Qs[ss]
+           function cc(...FF) {
+             return FF[vF[12]] = vF[2], typeof mF[FF[vF[1]]] === vF[14] ? mF[FF[vF[1]]] = Fc(nF[FF[vF[1]]]) : mF[FF[vF[1]]]
```

#### 535. `bundles/bloxd.io/main.js` (Changed code · before: `L12586` → after: `L12586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12586) · [Before (L12586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12586)

```diff
-                 colour: xs ? Ns.x[xs] : void 0
+                 colour: IF ? GF.C[IF] : void 0
```

#### 536. `bundles/bloxd.io/main.js` (Changed code · before: `L12593` → after: `L12593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12593) · [Before (L12593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12593)

```diff
-             return ss > 999999 ? `${(ss/1e6).toFixed(ds)}m` : ss > 999 ? `${(ss/1e3).toFixed(ds)}k` : ss.toString()
+             return FF > 999999 ? `${(FF/1e6).toFixed(cF)}m` : FF > 999 ? `${(FF/1e3).toFixed(cF)}k` : FF.toString()
```

#### 537. `bundles/bloxd.io/main.js` (Changed code · before: `L12595-L12596` → after: `L12595-L12596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12595-L12596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12595-L12596) · [Before (L12595-L12596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12595-L12596)

```diff
-           fj(Qs = {}, ks = ['.X.Bi]8/I"ii/CghiW?BY$te%C', '_rTMTvvhw1p:,C?io)2oWW6xaC84Ap9N"X/S', 'n^w&V~IPq)+4l{V2$?@KAqVN~twBW&AzJ)bfs;Tj9}6h"^[fk<<oM];PMjP', "1oow)pC5/}}MqV>.uV$^{&;P$C>AD.v%LCpf%:vH^pOPo@BWu#QiN", "S06SS>5eN1KYXw@7QB|4~sE", 'BY~4$s>ya"u{Rp_Fdf2+361HQ</MNIiTP9 … [truncated]
-             fj(ss[jj[11]] = jj[2], ss[-jj[13]] = [function() {
+           Ic(mF = {}, nF = [":6tB}=u1KY]A<A{4", "0$[Es4/<0", '`r1GJI(u;u{.~^N<,VT~b"ZukFqb%>*tIw.@xxhtpuwj!"u', "TV$QG)cq%6!", '3<^5I"ihCi)0=L.o+<"F=pY.Hu=mOmns#@#bWgluC{YZ$mns', "+?<e%x~BB6>.w4O+_fIEm)2z;/0F/S4s3x8[_&1+s.OI%Ts`1Ei@0~$y0", 't?+F,"b#>}^uwJ3wJ/M#', "EL,$E9`sFuouC2g … [truncated]
+             Ic(FF[vF[12]] = vF[1], FF[vF[0]] = [function() {
```

#### 538. `bundles/bloxd.io/main.js` (Changed code · before: `L12604` → after: `L12604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12604) · [Before (L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12604)

```diff
-             }], ss[jj[0]] = jj[16], ss[jj[4]] = []);
+             }], FF[vF[2]] = vF[15], FF[vF[13]] = []);
```

#### 539. `bundles/bloxd.io/main.js` (Changed code · before: `L12606` → after: `L12606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12606) · [Before (L12606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12606)

```diff
-               fj(ss[jj[0]] = Object, ss[jj[4]][jj[23]]("".__proto__.constructor.name))
+               Ic(FF[vF[2]] = Object, FF[vF[13]][vF[23]]("".__proto__.constructor.name))
```

#### 540. `bundles/bloxd.io/main.js` (Changed code · before: `L12608-L12611` → after: `L12608-L12611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12608-L12611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12608-L12611) · [Before (L12608-L12611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12608-L12611)

```diff
-             ss: for (ss[jj[12]] = jj[2]; ss[jj[12]] < ss[-jj[13]][jj[11]]; ss[jj[12]]++) try {
-               for (ss[jj[0]] = ss[-jj[13]][ss[jj[12]]](), ss[jj[14]] = jj[2]; ss[jj[14]] < ss[jj[4]][jj[11]]; ss[jj[14]]++)
-                 if (typeof ss[jj[0]][ss[jj[4]][ss[jj[14]]]] === jj[15]) continue ss;
-               return ss[jj[0]]
+             FF: for (FF[vF[4]] = vF[1]; FF[vF[4]] < FF[vF[0]][vF[12]]; FF[vF[4]]++) try {
+               for (FF[vF[2]] = FF[vF[0]][FF[vF[4]]](), FF[vF[10]] = vF[1]; FF[vF[10]] < FF[vF[13]][vF[12]]; FF[vF[10]]++)
+                 if (typeof FF[vF[2]][FF[vF[13]][FF[vF[10]]]] === vF[14]) continue FF;
+               return FF[vF[2]]
```

#### 541. `bundles/bloxd.io/main.js` (Changed code · before: `L12613-L12615` → after: `L12613-L12615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12613-L12615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12613-L12615) · [Before (L12613-L12615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12613-L12615)

```diff
-             return ss[jj[0]] || this
-           }() || {}, ns = Ps.TextDecoder, Ms = Ps.Uint8Array, ts = Ps.qE, hs = Ps.String || String, Ds = Ps.Array || Array, sj = function(...ss) {
-             return fj(ss[jj[11]] = jj[2], ss[jj[17]] = new Ds(128), ss[-jj[24]] = hs[jj[21]] || hs.fromCharCode, ss[jj[4]] = []),
+             return FF[vF[2]] || this
+           }() || {}, jF = ZF.TextDecoder, NF = ZF.Uint8Array, wF = ZF.zG, EF = ZF.String || String, gF = ZF.Array || Array, WF = function(...FF) {
+             return Ic(FF[vF[12]] = vF[1], FF[-vF[24]] = new gF(128), FF[vF[13]] = EF[vF[20]] || EF.fromCharCode, FF[vF[16]] = []),
```

#### 542. `bundles/bloxd.io/main.js` (Changed code · before: `L12617-L12618` → after: `L12617-L12618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12617-L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12617-L12618) · [Before (L12617-L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12617-L12618)

```diff
-                 for (fj(ds[jj[11]] = jj[0], ds[jj[0]] = jj[16], ds[jj[17]] = jj[16], ds[-jj[19]] = ds[jj[2]][jj[11]], ss[jj[4]][jj[11]] = jj[2]), ds[jj[18]] = jj[2]; ds[jj[18]] < ds[-jj[19]];) fj(ds[jj[17]] = ds[jj[2]][ds[jj[18]]++], ds[jj[17]] <= 127 ? ds[jj[0]] = ds[jj[17]] : d … [truncated]
-                 return ss[jj[4]].join("")
+                 for (Ic(cF[vF[12]] = vF[2], cF[vF[5]] = vF[15], cF[vF[0]] = vF[15], cF[-vF[10]] = cF[vF[1]][vF[12]], FF[vF[16]][vF[12]] = vF[1]), cF[vF[17]] = vF[1]; cF[vF[17]] < cF[-vF[10]];) Ic(cF[vF[0]] = cF[vF[1]][cF[vF[17]]++], cF[vF[0]] <= 127 ? cF[vF[5]] = cF[vF[0]] : cF[v … [truncated]
+                 return FF[vF[16]].join("")
```

#### 543. `bundles/bloxd.io/main.js` (Changed code · before: `L12620` → after: `L12620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12620) · [Before (L12620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12620)

```diff
-           }()), Is = Math[xj(110)](jj[25] * Math[xj(jj[25])](ws[jj[26]] * (ws[jj[26]] - jj[0]))) + 165;
+           }()), hF = Math[cc(105)](111 * Math[cc(106)](QF[vF[8]] * (QF[vF[8]] - vF[2]))) + 165;
```

#### 544. `bundles/bloxd.io/main.js` (Changed code · before: `L12635-L12657` → after: `L12635-L12657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12635-L12657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12635-L12657) · [Before (L12635-L12657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12635-L12657)

```diff
-             Cs: "texture",
-             zs: "minLifeTime",
-             ls: "maxLifeTime",
-             os: "minEmitPower",
-             Is: "maxEmitPower",
-             Qs: "minSize",
-             ks: "maxSize",
-             Ps: "gravity",
-             Ms: "velocityGradients",
-             hs: "timeFraction",
-             Ds: "factor",
-             sj: "factor2",
-             jj: "colorGradients",
-             dj: "minColor",
-             xj: "maxColor",
-             fj: "color",
- ... (7 more removed lines; see GitHub link above)
+             jI: "texture",
+             NI: "minLifeTime",
+             wI: "maxLifeTime",
+             EI: "minEmitPower",
+             gI: "maxEmitPower",
+             WI: "minSize",
+             vI: "maxSize",
+             FK: "gravity",
+             cK: "velocityGradients",
+             IK: "timeFraction",
+             KK: "factor",
+             sK: "factor2",
+             AK: "colorGradients",
+             uK: "minColor",
+             iK: "maxColor",
+             bK: "color",
+ ... (7 more added lines; see GitHub link above)
```

#### 545. `bundles/bloxd.io/main.js` (Changed code · before: `L12661` → after: `L12661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12661) · [Before (L12661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12661)

```diff
-             return Gj(ss, (ss => Yj[ss] ? Yj[ss] : (console.error(`Unknown particle system option key: ${ss}.`), ss)))
+             return Ac(FF, (FF => uc[FF] ? uc[FF] : (console.error(`Unknown particle system option key: ${FF}.`), FF)))
```

#### 546. `bundles/bloxd.io/main.js` (Changed code · before: `L12672` → after: `L12672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12672) · [Before (L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12672)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 547. `bundles/bloxd.io/main.js` (Changed code · before: `L12678` → after: `L12678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12678) · [Before (L12678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12678)

```diff
-             o: () => rs
+             l: () => bF
```

#### 548. `bundles/bloxd.io/main.js` (Changed code · before: `L12680` → after: `L12680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12680) · [Before (L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12680)

```diff
-           var fs = xs(447);
+           var KF = IF(440);
```

#### 549. `bundles/bloxd.io/main.js` (Changed code · before: `L12698` → after: `L12698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12698) · [Before (L12698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12698)

```diff
-               return `${ss}-${ds=ds.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
+               return `${FF}-${cF=cF.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
```

#### 550. `bundles/bloxd.io/main.js` (Changed code · before: `L12707` → after: `L12707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12707) · [Before (L12707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12707)

```diff
-                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(ss)}`)
+                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(FF)}`)
```

#### 551. `bundles/bloxd.io/main.js` (Changed code · before: `L12763-L12765` → after: `L12763-L12765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12763-L12765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12763-L12765) · [Before (L12763-L12765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12763-L12765)

```diff
-             [fs.e.LOCAL]: "http://localhost:3000/auth-callback/discord",
-             [fs.e.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
-             [fs.e.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
+             [KF.d.LOCAL]: "http://localhost:3000/auth-callback/discord",
+             [KF.d.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
+             [KF.d.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
```

#### 552. `bundles/bloxd.io/main.js` (Changed code · before: `L12767` → after: `L12767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12767) · [Before (L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12767)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 553. `bundles/bloxd.io/main.js` (Changed code · before: `L12769-L12770` → after: `L12769-L12770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12769-L12770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12769-L12770) · [Before (L12769-L12770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12769-L12770)

```diff
-             A: () => as,
-             Ac: () => bs,
+             B: () => aF,
+             Cb: () => yF,
```

#### 554. `bundles/bloxd.io/main.js` (Changed code · before: `L12774-L12785` → after: `L12773-L12776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12773-L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12773-L12776) · [Before (L12774-L12785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12774-L12785)

```diff
-             Fc: () => As,
-             G: () => Us,
-             Gb: () => xj,
-             H: () => Qs,
-             Ib: () => Fs,
-             Ic: () => jj,
-             K: () => Yj,
-             Kb: () => zs,
-             Kc: () => Ds,
-             M: () => rs,
-             Nb: () => Zs,
-             Oc: () => dj,
+             Hb: () => PF,
+             I: () => uc,
+             L: () => bF,
+             Lb: () => iF,
```

#### 555. `bundles/bloxd.io/main.js` (Changed code · before: `L12789` → after: `L12781-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12781-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12781-L12783) · [Before (L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12789)

```diff
-             T: () => us,
+             S: () => tF,
+             Sb: () => EF,
+             U: () => VF,
```

#### 556. `bundles/bloxd.io/main.js` (Changed code · before: `L12791` → after: `L12785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12785) · [Before (L12791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12791)

```diff
-             W: () => ps,
+             X: () => RF,
```

#### 557. `bundles/bloxd.io/main.js` (Changed code · before: `L12793-L12794` → after: `L12787-L12789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12787-L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12787-L12789) · [Before (L12793-L12794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12793-L12794)

```diff
-             Yb: () => Gj,
-             _: () => gs,
+             Y: () => WF,
+             _b: () => YF,
+             ab: () => DF,
```

#### 558. `bundles/bloxd.io/main.js` (Changed code · before: `L12796-L12797` → after: `L12791-L12793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12791-L12793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12791-L12793) · [Before (L12796-L12797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12796-L12797)

```diff
-             bb: () => sj,
-             e: () => Ms,
+             cb: () => GF,
+             d: () => NF,
+             dc: () => QF,
```

#### 559. `bundles/bloxd.io/main.js` (Changed code · before: `L12799-L12807` → after: `L12795-L12808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12795-L12808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12795-L12808) · [Before (L12799-L12807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12799-L12807)

```diff
-             ec: () => ts,
-             h: () => ks,
-             hb: () => Ns,
-             ic: () => Vs,
-             l: () => os,
-             lb: () => es,
-             mc: () => Ls,
-             nb: () => Ks,
-             o: () => ms,
+             g: () => nF,
+             gb: () => kF,
+             gc: () => Ic,
+             ib: () => jF,
+             jb: () => rF,
+             jc: () => Kc,
+             k: () => OF,
+             kc: () => qF,
+             lc: () => eF,
+             mb: () => MF,
+             n: () => UF,
+             nc: () => sc,
+             oc: () => XF,
+             p: () => hF,
```

#### 560. `bundles/bloxd.io/main.js` (Changed code · before: `L12811-L12813` → after: `L12813-L12815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12813-L12815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12813-L12815) · [Before (L12811-L12813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12811-L12813)

```diff
-             sc: () => ws,
-             tb: () => qs,
-             u: () => vs,
+             s: () => ic,
+             tc: () => gF,
+             vb: () => cc,
```

#### 561. `bundles/bloxd.io/main.js` (Changed code · before: `L12815-L12819` → after: `L12817-L12819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12817-L12819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12817-L12819) · [Before (L12815-L12819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12815-L12819)

```diff
-             wb: () => Ss,
-             wc: () => fj,
-             yc: () => Jj,
-             zb: () => Hs,
-             zc: () => Ts
+             x: () => HF,
+             xc: () => Fc,
+             yb: () => BF
```

#### 562. `bundles/bloxd.io/main.js` (Changed code · before: `L12821` → after: `L12821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12821) · [Before (L12821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12821)

```diff
-           var fs = xs(449);
+           var KF = IF(443);
```

#### 563. `bundles/bloxd.io/main.js` (Changed code · before: `L12916` → after: `L12916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12916) · [Before (L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12916)

```diff
-             return ds.endsWith("games") ? ds : `${ds} Games`
+             return cF.endsWith("games") ? cF : `${cF} Games`
```

#### 564. `bundles/bloxd.io/main.js` (Changed code · before: `L12958` → after: `L12958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12958) · [Before (L12958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12958)

```diff
-             return null !== (ds = Rs[ss]) && void 0 !== ds ? ds : ss
+             return null !== (cF = fF[FF]) && void 0 !== cF ? cF : FF
```

#### 565. `bundles/bloxd.io/main.js` (Changed code · before: `L12993` → after: `L12993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L12993) · [Before (L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L12993)

```diff
-             return (0, fs.h)(null !== (ds = null === ss || void 0 === ss ? void 0 : ss.color) && void 0 !== ds ? ds : null === ss || void 0 === ss ? void 0 : ss.colour)
+             return (0, KF.f)(null !== (cF = null === FF || void 0 === FF ? void 0 : FF.color) && void 0 !== cF ? cF : null === FF || void 0 === FF ? void 0 : FF.colour)
```

#### 566. `bundles/bloxd.io/main.js` (Changed code · before: `L13017` → after: `L13017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13017) · [Before (L13017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13017)

```diff
-               return [fs, `${fs}s`, `${fs}es`].some((ss => Gs.endsWith(ss))) ? "" : xs + fs
+               return [KF, `${KF}s`, `${KF}es`].some((FF => AF.endsWith(FF))) ? "" : IF + KF
```

#### 567. `bundles/bloxd.io/main.js` (Changed code · before: `L13020` → after: `L13020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13020) · [Before (L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13020)

```diff
-           const as = {
+           const lF = {
```

#### 568. `bundles/bloxd.io/main.js` (Changed code · before: `L13145` → after: `L13145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13145) · [Before (L13145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13145)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 569. `bundles/bloxd.io/main.js` (Changed code · before: `L13147-L13148` → after: `L13147-L13148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13147-L13148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13147-L13148) · [Before (L13147-L13148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13147-L13148)

```diff
-             d: () => Gs,
-             h: () => Ys
+             b: () => AF,
+             f: () => uF
```

#### 570. `bundles/bloxd.io/main.js` (Changed code · before: `L13158` → after: `L13158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13158) · [Before (L13158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13158)

```diff
-             return Gs(ss) ? ss : void 0
+             return AF(FF) ? FF : void 0
```

#### 571. `bundles/bloxd.io/main.js` (Changed code · before: `L13169-L13170` → after: `L13169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13169) · [Before (L13169-L13170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13169-L13170)

```diff
-             Ce: () => Ej,
-             D: () => Is,
+             Db: () => gF,
```

#### 572. `bundles/bloxd.io/main.js` (Changed code · before: `L13172-L13175` → after: `L13171-L13174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13171-L13174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13171-L13174) · [Before (L13172-L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13172-L13175)

```diff
-             Dd: () => Oj,
-             Eb: () => qd,
-             Ed: () => aj,
-             Fd: () => gd,
+             De: () => WF,
+             E: () => VF,
+             Fc: () => Mc,
+             Fe: () => Bc,
```

#### 573. `bundles/bloxd.io/main.js` (Changed code · before: `L13179` → after: `L13177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13177) · [Before (L13179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13179)

```diff
-             Hc: () => yj,
+             Hb: () => fI,
```

#### 574. `bundles/bloxd.io/main.js` (Changed code · before: `L13181` → after: `L13179-L13182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13179-L13182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13179-L13182) · [Before (L13181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13181)

```diff
-             Ib: () => Ed,
+             J: () => ZF,
+             Jc: () => rc,
+             Jd: () => ec,
+             Je: () => DI,
```

#### 575. `bundles/bloxd.io/main.js` (Changed code · before: `L13184-L13186` → after: `L13185-L13188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13185-L13188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13185-L13188) · [Before (L13184-L13186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13184-L13186)

```diff
-             Kc: () => cj,
-             Kd: () => Yj,
-             Ke: () => Ts,
+             Lb: () => VI,
+             Lc: () => Gc,
+             Ld: () => BF,
+             Le: () => JF,
```

#### 576. `bundles/bloxd.io/main.js` (Changed code · before: `L13189-L13192` → after: `L13191-L13196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13191-L13196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13191-L13196) · [Before (L13189-L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13189-L13192)

```diff
-             Nc: () => Ws,
-             Nd: () => bj,
-             Ne: () => ns,
-             Oc: () => Pj,
+             Mc: () => Dc,
+             N: () => Ec,
+             O: () => pI,
+             Oe: () => qF,
+             Pc: () => Jc,
+             Pd: () => vF,
```

#### 577. `bundles/bloxd.io/main.js` (Changed code · before: `L13197` → after: `L13201-L13202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13201-L13202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13201-L13202) · [Before (L13197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13197)

```diff
-             Qe: () => Rs,
+             R: () => zF,
+             Rb: () => Tc,
```

#### 578. `bundles/bloxd.io/main.js` (Changed code · before: `L13199-L13201` → after: `L13204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13204) · [Before (L13199-L13201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13199-L13201)

```diff
-             Re: () => us,
-             Sb: () => Rd,
-             Sd: () => jj,
+             Se: () => Vc,
```

#### 579. `bundles/bloxd.io/main.js` (Changed code · before: `L13206` → after: `L13207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13207) · [Before (L13206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13206)

```diff
-             V: () => Xd,
+             Ud: () => nF,
```

#### 580. `bundles/bloxd.io/main.js` (Changed code · before: `L13208-L13210` → after: `L13209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13209) · [Before (L13208-L13210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13208-L13210)

```diff
-             Wc: () => Sj,
-             Wd: () => Qs,
-             We: () => Hs,
+             Ve: () => fF,
```

#### 581. `bundles/bloxd.io/main.js` (Changed code · before: `L13212` → after: `L13211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13211) · [Before (L13212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13212)

```diff
-             Xb: () => Od,
+             Xe: () => tF,
```

#### 582. `bundles/bloxd.io/main.js` (Changed code · before: `L13217-L13220` → after: `L13216-L13217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13216-L13217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13216-L13217) · [Before (L13217-L13220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13217-L13220)

```diff
-             Zd: () => ms,
-             _: () => xd,
-             _d: () => ys,
-             ab: () => dd,
+             Ze: () => MF,
+             _e: () => CF,
```

#### 583. `bundles/bloxd.io/main.js` (Changed code · before: `L13222-L13224` → after: `L13219-L13223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13219-L13223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13219-L13223) · [Before (L13222-L13224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13222-L13224)

```diff
-             ad: () => Wj,
-             bd: () => ij,
-             be: () => Jj,
+             ae: () => PF,
+             bc: () => zI,
+             cf: () => RF,
+             d: () => Hc,
+             db: () => KI,
```

#### 584. `bundles/bloxd.io/main.js` (Changed code · before: `L13227-L13228` → after: `L13226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13226) · [Before (L13227-L13228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13227-L13228)

```diff
-             eb: () => Yd,
-             ec: () => Uj,
+             ee: () => HF,
```

#### 585. `bundles/bloxd.io/main.js` (Changed code · before: `L13230-L13233` → after: `L13228-L13230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13228-L13230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13228-L13230) · [Before (L13230-L13233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13230-L13233)

```diff
-             fe: () => Kj,
-             g: () => Kd,
-             gc: () => vj,
-             ge: () => wj,
+             fb: () => sI,
+             fc: () => QI,
+             gf: () => TF,
```

#### 586. `bundles/bloxd.io/main.js` (Changed code · before: `L13238-L13241` → after: `L13237-L13238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13237-L13238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13237-L13238) · [Before (L13238-L13241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13238-L13241)

```diff
-             jb: () => Bd,
-             je: () => Mj,
-             kc: () => bd,
-             kd: () => ej,
+             jc: () => pF,
+             lb: () => Wc,
```

#### 587. `bundles/bloxd.io/main.js` (Changed code · before: `L13243` → after: `L13240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13240) · [Before (L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13243)

```diff
-             le: () => As,
+             m: () => Fc,
```

#### 588. `bundles/bloxd.io/main.js` (Changed code · before: `L13246-L13248` → after: `L13243-L13244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13243-L13244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13243-L13244) · [Before (L13246-L13248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13246-L13248)

```diff
-             n: () => dj,
-             nb: () => Hd,
-             nc: () => wd,
+             oc: () => Xc,
+             p: () => tI,
```

#### 589. `bundles/bloxd.io/main.js` (Changed code · before: `L13251-L13252` → after: `L13247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13247) · [Before (L13251-L13252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13251-L13252)

```diff
-             q: () => ud,
-             qd: () => Cs,
+             qb: () => YF,
```

#### 590. `bundles/bloxd.io/main.js` (Changed code · before: `L13256-L13257` → after: `L13250-L13255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13250-L13255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13250-L13255) · [Before (L13256-L13257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13256-L13257)

```diff
-             sd: () => Rj,
-             tb: () => oj,
+             sb: () => Uc,
+             se: () => Nc,
+             t: () => aF,
+             td: () => wF,
+             ub: () => rI,
+             uc: () => Pc,
```

#### 591. `bundles/bloxd.io/main.js` (Changed code · before: `L13267` → after: `L13266-L13267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13266-L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13266-L13267) · [Before (L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13267)

```diff
-             yd: () => Ms,
+             yb: () => bI,
+             yc: () => Zc,
```

#### 592. `bundles/bloxd.io/main.js` (Changed code · before: `L13269` → after: `L13269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13269) · [Before (L13269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13269)

```diff
-             zc: () => zj
+             ze: () => eF
```

#### 593. `bundles/bloxd.io/main.js` (Changed code · before: `L13271-L13272` → after: `L13271-L13272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13271-L13272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13271-L13272) · [Before (L13271-L13272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13271-L13272)

```diff
-           var fs = xs(462),
-             Bs = xs(467),
+           var KF = IF(455),
+             sF = IF(462),
```

#### 594. `bundles/bloxd.io/main.js` (Changed code · before: `L13274` → after: `L13274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13274) · [Before (L13274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13274)

```diff
-             Ys = xs(705),
+             uF = IF(709),
```

#### 595. `bundles/bloxd.io/main.js` (Changed code · before: `L13276-L13280` → after: `L13276-L13280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13276-L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13276-L13280) · [Before (L13276-L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13276-L13280)

```diff
-             rs = xs(744),
-             Es = xs(721),
-             qs = xs(724),
-             Ns = xs(726),
-             Ks = xs(447);
+             bF = IF(741),
+             oF = IF(718),
+             rF = IF(727),
+             GF = IF(730),
+             kF = IF(440);
```

#### 596. `bundles/bloxd.io/main.js` (Changed code · before: `L13306` → after: `L13306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13306) · [Before (L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13306)

```diff
-             return xs > 0 ? `${xs}:${Fs(fs)}:${Fs(Bs)}` : `${fs}:${Fs(Bs)}`
+             return IF > 0 ? `${IF}:${BF(KF)}:${BF(sF)}` : `${KF}:${BF(sF)}`
```

#### 597. `bundles/bloxd.io/main.js` (Changed code · before: `L13351` → after: `L13351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13351) · [Before (L13351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13351)

```diff
-             return null !== (xs = gs(ds)) && void 0 !== xs ? xs : `item:${us(ss)}`
+             return null !== (IF = RF(cF)) && void 0 !== IF ? IF : `item:${tF(FF)}`
```

#### 598. `bundles/bloxd.io/main.js` (Changed code · before: `L13378` → after: `L13378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13378) · [Before (L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13378)

```diff
-             Hs = ["Torch", ...cs.map((ss => `${ss} Torch`))];
+             CF = ["Torch", ...LF.map((FF => `${FF} Torch`))];
```

#### 599. `bundles/bloxd.io/main.js` (Changed code · before: `L13382` → after: `L13382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13382) · [Before (L13382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13382)

```diff
-             return "rock" === ss.heldToolType ? ss.harvestLevel > (null !== (ds = ss.heldToolLevel) && void 0 !== ds ? ds : 0) : "rock" === ss.blockHarvestType && 0 !== ss.blockHarvestLevel
+             return "rock" === FF.heldToolType ? FF.harvestLevel > (null !== (cF = FF.heldToolLevel) && void 0 !== cF ? cF : 0) : "rock" === FF.blockHarvestType && 0 !== FF.blockHarvestLevel
```

#### 600. `bundles/bloxd.io/main.js` (Changed code · before: `L13385` → after: `L13385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13385) · [Before (L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13385)

```diff
-             Ts = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...fs.n.map((ss => `${ss} Spade`))],
+             qF = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...KF.n.map((FF => `${FF} Spade`))],
```

#### 601. `bundles/bloxd.io/main.js` (Changed code · before: `L13391` → after: `L13391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13391) · [Before (L13391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13391)

```diff
-             as = ["Aspen Log", "Barkless Aspen Log"],
+             lF = ["Aspen Log", "Barkless Aspen Log"],
```

#### 602. `bundles/bloxd.io/main.js` (Changed code · before: `L13418` → after: `L13418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13418) · [Before (L13418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13418)

```diff
-             Ej = new Xs.e({
+             oc = new iF.b({
```

#### 603. `bundles/bloxd.io/main.js` (Changed code · before: `L13431` → after: `L13431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13431) · [Before (L13431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13431)

```diff
-             return ss === ds ? 0 !== ss || 0 !== ds || 1 / ss === 1 / ds : ss !== ss && ds !== ds
+             return FF === cF ? 0 !== FF || 0 !== cF || 1 / FF === 1 / cF : FF !== FF && cF !== cF
```

#### 604. `bundles/bloxd.io/main.js` (Changed code · before: `L13458` → after: `L13458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13458) · [Before (L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13458)

```diff
-             return Number.isInteger(ds) && ds >= 0 && ds < 1e16 ? ds : null
+             return Number.isInteger(cF) && cF >= 0 && cF < 1e16 ? cF : null
```

#### 605. `bundles/bloxd.io/main.js` (Changed code · before: `L13482` → after: `L13482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13482) · [Before (L13482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13482)

```diff
-               content: null !== ss && void 0 !== ss ? ss : "",
+               content: null !== FF && void 0 !== FF ? FF : "",
```

#### 606. `bundles/bloxd.io/main.js` (Changed code · before: `L13511` → after: `L13511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13511) · [Before (L13511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13511)

```diff
-             return `${ss} Spawn Orb`
+             return `${FF} Spawn Orb`
```

#### 607. `bundles/bloxd.io/main.js` (Changed code · before: `L13515` → after: `L13515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13515) · [Before (L13515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13515)

```diff
-             return `${ss} Spawner Block`
+             return `${FF} Spawner Block`
```

#### 608. `bundles/bloxd.io/main.js` (Changed code · before: `L13519` → after: `L13519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13519) · [Before (L13519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13519)

```diff
-             return `Caught Mob ${ss.replaceAll(" ","_")} ${Os(ds)}`
+             return `Caught Mob ${FF.replaceAll(" ","_")} ${SF(cF)}`
```

#### 609. `bundles/bloxd.io/main.js` (Changed code · before: `L13533` → after: `L13533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13533) · [Before (L13533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13533)

```diff
-             return Cj[ss] ? Cj[ss] : `${ss} Painting`
+             return dc[FF] ? dc[FF] : `${FF} Painting`
```

#### 610. `bundles/bloxd.io/main.js` (Changed code · before: `L13566` → after: `L13566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13566) · [Before (L13566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13566)

```diff
-             return xs % 24 === 0 ? fs : new Intl.ListFormat(ss).format([fs, Ij(ss, "hour", xs % 24)])
+             return IF % 24 === 0 ? KF : new Intl.ListFormat(FF).format([KF, hc(FF, "hour", IF % 24)])
```

#### 611. `bundles/bloxd.io/main.js` (Changed code · before: `L13578` → after: `L13578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13578) · [Before (L13578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13578)

```diff
-             if (!Es.q.includes(ds)) return !1;
+             if (!oF.o.includes(cF)) return !1;
```

#### 612. `bundles/bloxd.io/main.js` (Changed code · before: `L13582-L13583` → after: `L13582-L13583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13582-L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13582-L13583) · [Before (L13582-L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13582-L13583)

```diff
-             } = Es.j[ds];
-             return (!xs || (0, Ys.b)(ss)) && (void 0 === fs || ss.includes(fs))
+             } = oF.k[cF];
+             return (!IF || (0, uF.c)(FF)) && (void 0 === KF || FF.includes(KF))
```

#### 613. `bundles/bloxd.io/main.js` (Changed code · before: `L13602` → after: `L13602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13602) · [Before (L13602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13602)

```diff
-             return ds in Es.x && (ds === Es.d || (0, Ys.b)(ss))
+             return cF in oF.C && (cF === oF.e || (0, uF.c)(FF))
```

#### 614. `bundles/bloxd.io/main.js` (Changed code · before: `L13616` → after: `L13616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13616) · [Before (L13616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13616)

```diff
-               return ss > 0 && ss < ds ? ss : (ss % ds + ds) % ds
+               return FF > 0 && FF < cF ? FF : (FF % cF + cF) % cF
```

#### 615. `bundles/bloxd.io/main.js` (Changed code · before: `L13628` → after: `L13628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13628) · [Before (L13628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13628)

```diff
-               fs.min = ss, fs.max = "excludeMax" === xs ? ds : ds + 1;
+               KF.min = FF, KF.max = "excludeMax" === IF ? cF : cF + 1;
```

#### 616. `bundles/bloxd.io/main.js` (Changed code · before: `L13697` → after: `L13697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13697) · [Before (L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13697)

```diff
-           qs.h.CHAT_MSG, qs.h.CHAT_MSG, qs.h.PLAYER_JOIN, qs.h.PLAYER_REPORT, qs.h.PLAYER_NAME_CHANGE, qs.h.ADMIN_ACTIVITY, qs.h.MODERATION, qs.h.LOBBY_INFO, qs.h.TRIBE_NAME, qs.h.TRIBE_INFO, qs.h.FACTION_NAME, qs.h.FACTION_INFO, qs.h.NAME_TAG, qs.h.BOOK, qs.h.BOARD, qs.h.MULTI_L … [truncated]
+           rF.i.CHAT_MSG, rF.i.CHAT_MSG, rF.i.PLAYER_JOIN, rF.i.PLAYER_REPORT, rF.i.PLAYER_NAME_CHANGE, rF.i.ADMIN_ACTIVITY, rF.i.MODERATION, rF.i.LOBBY_INFO, rF.i.TRIBE_NAME, rF.i.TRIBE_INFO, rF.i.FACTION_NAME, rF.i.FACTION_INFO, rF.i.NAME_TAG, rF.i.BOOK, rF.i.BOARD, rF.i.MULTI_L … [truncated]
```

#### 617. `bundles/bloxd.io/main.js` (Changed code · before: `L13795` → after: `L13795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13795) · [Before (L13795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13795)

```diff
-             return tj[`${us(ss)}Team`]
+             return wc[`${tF(FF)}Team`]
```

#### 618. `bundles/bloxd.io/main.js` (Changed code · before: `L13805` → after: `L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13805) · [Before (L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13805)

```diff
-             const ds = tj[`${ss}UiText`];
+             const cF = wc[`${FF}UiText`];
```

#### 619. `bundles/bloxd.io/main.js` (Changed code · before: `L13814` → after: `L13814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13814) · [Before (L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13814)

```diff
-             return null !== (ds = Gd[ss]) && void 0 !== ds ? ds : ss
+             return null !== (cF = AI[FF]) && void 0 !== cF ? cF : FF
```

#### 620. `bundles/bloxd.io/main.js` (Changed code · before: `L13846` → after: `L13846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13846) · [Before (L13846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13846)

```diff
-             return void 0 === ds ? ss : `${ss}_${ds}`
+             return void 0 === cF ? FF : `${FF}_${cF}`
```

#### 621. `bundles/bloxd.io/main.js` (Changed code · before: `L13861` → after: `L13861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13861) · [Before (L13861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13861)

```diff
-             return null !== (xs = null === ss || void 0 === ss || null === (fs = ss.attributes) || void 0 === fs || null === (Bs = fs.customAttributes) || void 0 === Bs || null === (Gs = Bs.enchantments) || void 0 === Gs ? void 0 : Gs[ds]) && void 0 !== xs ? xs : null
+             return null !== (IF = null === FF || void 0 === FF || null === (KF = FF.attributes) || void 0 === KF || null === (sF = KF.customAttributes) || void 0 === sF || null === (AF = sF.enchantments) || void 0 === AF ? void 0 : AF[cF]) && void 0 !== IF ? IF : null
```

#### 622. `bundles/bloxd.io/main.js` (Changed code · before: `L13868` → after: `L13868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13868) · [Before (L13868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13868)

```diff
-               if (Ns.d.includes(ss)) return ss
+               if (GF.e.includes(FF)) return FF
```

#### 623. `bundles/bloxd.io/main.js` (Changed code · before: `L13874` → after: `L13874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13874) · [Before (L13874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13874)

```diff
-             return rs.u - Ns.d.length + Ns.d.indexOf(ss)
+             return bF.o - GF.e.length + GF.e.indexOf(FF)
```

#### 624. `bundles/bloxd.io/main.js` (Changed code · before: `L13883-L13884` → after: `L13883-L13884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13883-L13884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13883-L13884) · [Before (L13883-L13884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13883-L13884)

```diff
-             const xs = null !== ss && void 0 !== ss ? ss : 450;
-             return !ds || ds <= 0 ? xs : xs / 2 ** (ds / 5)
+             const IF = null !== FF && void 0 !== FF ? FF : 450;
+             return !cF || cF <= 0 ? IF : IF / 2 ** (cF / 5)
```

#### 625. `bundles/bloxd.io/main.js` (Changed code · before: `L13913` → after: `L13913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13913) · [Before (L13913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13913)

```diff
-               return xs <= ds ? ss + xs : fs
+               return IF <= cF ? FF + IF : KF
```

#### 626. `bundles/bloxd.io/main.js` (Changed code · before: `L13948` → after: `L13948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13948) · [Before (L13948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13948)

```diff
-             }] : (0, Ks.Qb)(ss) ? [ss] : [{
+             }] : (0, kF.Hb)(FF) ? [FF] : [{
```

#### 627. `bundles/bloxd.io/main.js` (Changed code · before: `L13960` → after: `L13960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13960) · [Before (L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13960)

```diff
-             } = null !== ds && void 0 !== ds ? ds : {};
+             } = null !== cF && void 0 !== cF ? cF : {};
```

#### 628. `bundles/bloxd.io/main.js` (Changed code · before: `L13969` → after: `L13969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L13969) · [Before (L13969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L13969)

```diff
-             } = null !== ss && void 0 !== ss ? ss : {};
+             } = null !== FF && void 0 !== FF ? FF : {};
```

#### 629. `bundles/bloxd.io/main.js` (Changed code · before: `L14007` → after: `L14007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14007) · [Before (L14007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14007)

```diff
-         }, , , , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 630. `bundles/bloxd.io/main.js` (Changed code · before: `L14011` → after: `L14011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14011) · [Before (L14011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14011)

```diff
-             l: () => Gs,
+             j: () => AF,
```

#### 631. `bundles/bloxd.io/main.js` (Changed code · before: `L14018` → after: `L14018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14018) · [Before (L14018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14018)

```diff
-             Gs = fs.map((ss => `${ss} Boomerang`)),
+             AF = KF.map((FF => `${FF} Boomerang`)),
```

#### 632. `bundles/bloxd.io/main.js` (Changed code · before: `L14022-L14023` → after: `L14022-L14023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14022-L14023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14022-L14023) · [Before (L14022-L14023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14022-L14023)

```diff
-         }, , , , , (ss, ds, xs) => {
-           var fs = xs(470);
+         }, , , , , , , (FF, cF, IF) => {
+           var KF = IF(471);
```

#### 633. `bundles/bloxd.io/main.js` (Changed code · before: `L14025` → after: `L14025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14025) · [Before (L14025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14025)

```diff
-             EPSILON: xs(475),
+             EPSILON: IF(473),
```

#### 634. `bundles/bloxd.io/main.js` (Changed code · before: `L14028-L14046` → after: `L14028-L14046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14028-L14046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14028-L14046) · [Before (L14028-L14046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14028-L14046)

```diff
-             clone: xs(477),
-             angle: xs(482),
-             sq: xs(490),
-             copy: xs(502),
-             set: xs(504),
-             equals: xs(509),
-             exactEquals: xs(515),
-             add: xs(523),
-             subtract: xs(525),
-             sub: xs(530),
-             multiply: xs(535),
-             mul: xs(544),
-             divide: xs(551),
-             div: xs(558),
-             min: xs(562),
-             max: xs(571),
- ... (3 more removed lines; see GitHub link above)
+             clone: IF(478),
+             angle: IF(484),
+             fi: IF(489),
+             copy: IF(508),
+             set: IF(515),
+             equals: IF(518),
+             exactEquals: IF(526),
+             add: IF(530),
+             subtract: IF(533),
+             sub: IF(538),
+             multiply: IF(545),
+             mul: IF(547),
+             divide: IF(553),
+             div: IF(556),
+             min: IF(558),
+             max: IF(561),
+ ... (3 more added lines; see GitHub link above)
```

#### 635. `bundles/bloxd.io/main.js` (Changed code · before: `L14048-L14070` → after: `L14048-L14070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14048-L14070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14048-L14070) · [Before (L14048-L14070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14048-L14070)

```diff
-             gq: xs(592),
-             distance: xs(601),
-             FX: xs(608),
-             squaredDistance: xs(613),
-             sqrDist: xs(619),
-             length: xs(623),
-             len: xs(631),
-             squaredLength: xs(637),
-             GL: xs(645),
-             EL: xs(650),
-             inverse: xs(652),
-             normalize: xs(494),
-             dot: xs(499),
-             cross: xs(654),
-             lerp: xs(659),
-             random: xs(661),
- ... (7 more removed lines; see GitHub link above)
+             pk: IF(591),
+             distance: IF(600),
+             wr: IF(609),
+             squaredDistance: IF(614),
+             sqrDist: IF(616),
+             length: IF(618),
+             len: IF(620),
+             squaredLength: IF(622),
+             ek: IF(629),
+             nY: IF(638),
+             inverse: IF(644),
+             normalize: IF(495),
+             dot: IF(502),
+             cross: IF(651),
+             lerp: IF(660),
+             random: IF(666),
+ ... (7 more added lines; see GitHub link above)
```

#### 636. `bundles/bloxd.io/main.js` (Changed code · before: `L14072` → after: `L14072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14072) · [Before (L14072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14072)

```diff
-         }, , , ss => {
+         }, , , , , , , , , FF => {
```

#### 637. `bundles/bloxd.io/main.js` (Changed code · before: `L14084` → after: `L14084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14084) · [Before (L14084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14084)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 638. `bundles/bloxd.io/main.js` (Changed code · before: `L14092-L14095` → after: `L14092-L14095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14092-L14095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14092-L14095) · [Before (L14092-L14095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14092-L14095)

```diff
-           var fs = xs(490),
-             Bs = xs(494),
-             Gs = xs(499)
-         }, , , , , , , , ss => {
+           var KF = IF(489),
+             sF = IF(495),
+             AF = IF(502)
+         }, , , , , FF => {
```

#### 639. `bundles/bloxd.io/main.js` (Changed code · before: `L14100` → after: `L14100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14100) · [Before (L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14100)

```diff
-         }, , , , ss => {
+         }, , , , , , FF => {
```

#### 640. `bundles/bloxd.io/main.js` (Changed code · before: `L14109` → after: `L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14109) · [Before (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14109)

```diff
-         }, , , , , ss => {
+         }, , , , , , , FF => {
```

#### 641. `bundles/bloxd.io/main.js` (Changed code · before: `L14113` → after: `L14113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14113) · [Before (L14113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14113)

```diff
-         }, , , ss => {
+         }, , , , , , FF => {
```

#### 642. `bundles/bloxd.io/main.js` (Changed code · before: `L14117` → after: `L14117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14117) · [Before (L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14117)

```diff
-         }, , ss => {
+         }, , , , , , , FF => {
```

#### 643. `bundles/bloxd.io/main.js` (Changed code · before: `L14121` → after: `L14121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14121) · [Before (L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14121)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 644. `bundles/bloxd.io/main.js` (Changed code · before: `L14131-L14132` → after: `L14131-L14132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14131-L14132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14131-L14132) · [Before (L14131-L14132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14131-L14132)

```diff
-           var fs = xs(475)
-         }, , , , , , ss => {
+           var KF = IF(473)
+         }, , , , , , , , FF => {
```

#### 645. `bundles/bloxd.io/main.js` (Changed code · before: `L14136` → after: `L14136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14136) · [Before (L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14136)

```diff
-         }, , , , , , , , ss => {
+         }, , , , FF => {
```

#### 646. `bundles/bloxd.io/main.js` (Changed code · before: `L14140` → after: `L14140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14140) · [Before (L14140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14140)

```diff
-         }, , ss => {
+         }, , , FF => {
```

#### 647. `bundles/bloxd.io/main.js` (Changed code · before: `L14145-L14146` → after: `L14145-L14146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14145-L14146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14145-L14146) · [Before (L14145-L14146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14145-L14146)

```diff
-           ss.exports = xs(525)
-         }, , , , , ss => {
+           FF.exports = IF(533)
+         }, , , , , , , FF => {
```

#### 648. `bundles/bloxd.io/main.js` (Changed code · before: `L14150-L14152` → after: `L14150-L14152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14150-L14152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14150-L14152) · [Before (L14150-L14152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14150-L14152)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
-           ss.exports = xs(535)
-         }, , , , , , , ss => {
+         }, , (FF, cF, IF) => {
+           FF.exports = IF(545)
+         }, , , , , , FF => {
```

#### 649. `bundles/bloxd.io/main.js` (Changed code · before: `L14156-L14158` → after: `L14156-L14158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14156-L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14156-L14158) · [Before (L14156-L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14156-L14158)

```diff
-         }, , , , , , , (ss, ds, xs) => {
-           ss.exports = xs(551)
-         }, , , , ss => {
+         }, , , (FF, cF, IF) => {
+           FF.exports = IF(553)
+         }, , FF => {
```

#### 650. `bundles/bloxd.io/main.js` (Changed code · before: `L14162` → after: `L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14162) · [Before (L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14162)

```diff
-         }, , , , , , , , , ss => {
+         }, , , FF => {
```

#### 651. `bundles/bloxd.io/main.js` (Changed code · before: `L14166` → after: `L14166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14166) · [Before (L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14166)

```diff
-         }, , ss => {
+         }, , , , , FF => {
```

#### 652. `bundles/bloxd.io/main.js` (Changed code · before: `L14170` → after: `L14170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14170) · [Before (L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14170)

```diff
-         }, , , , , , , , ss => {
+         }, , , , , , , , , FF => {
```

#### 653. `bundles/bloxd.io/main.js` (Changed code · before: `L14174` → after: `L14174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14174) · [Before (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14174)

```diff
-         }, , , , ss => {
+         }, , , , , , , , , FF => {
```

#### 654. `bundles/bloxd.io/main.js` (Changed code · before: `L14178` → after: `L14178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14178) · [Before (L14178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14178)

```diff
-         }, , , ss => {
+         }, , , , FF => {
```

#### 655. `bundles/bloxd.io/main.js` (Changed code · before: `L14182` → after: `L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14182) · [Before (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14182)

```diff
-         }, , , , ss => {
+         }, , , FF => {
```

#### 656. `bundles/bloxd.io/main.js` (Changed code · before: `L14193-L14194` → after: `L14193-L14194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14193-L14194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14193-L14194) · [Before (L14193-L14194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14193-L14194)

```diff
-         }, , , , , , , (ss, ds, xs) => {
-           ss.exports = xs(601)
+         }, , , , , , , , , (FF, cF, IF) => {
+           FF.exports = IF(600)
```

#### 657. `bundles/bloxd.io/main.js` (Changed code · before: `L14202-L14204` → after: `L14202-L14204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14202-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14202-L14204) · [Before (L14202-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14202-L14204)

```diff
-         }, , , , , , (ss, ds, xs) => {
-           ss.exports = xs(613)
-         }, , , , ss => {
+         }, , (FF, cF, IF) => {
+           FF.exports = IF(614)
+         }, , FF => {
```

#### 658. `bundles/bloxd.io/main.js` (Changed code · before: `L14211-L14213` → after: `L14211-L14213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14211-L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14211-L14213) · [Before (L14211-L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14211-L14213)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
-           ss.exports = xs(623)
-         }, , , , , , ss => {
+         }, , (FF, cF, IF) => {
+           FF.exports = IF(618)
+         }, , FF => {
```

#### 659. `bundles/bloxd.io/main.js` (Changed code · before: `L14220-L14222` → after: `L14220-L14222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14220-L14222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14220-L14222) · [Before (L14220-L14222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14220-L14222)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
-           ss.exports = xs(637)
-         }, , , , , ss => {
+         }, , , , , , , (FF, cF, IF) => {
+           FF.exports = IF(622)
+         }, , , , , , , , , FF => {
```

#### 660. `bundles/bloxd.io/main.js` (Changed code · before: `L14226` → after: `L14226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14226) · [Before (L14226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14226)

```diff
-         }, , ss => {
+         }, , , , , , FF => {
```

#### 661. `bundles/bloxd.io/main.js` (Changed code · before: `L14230` → after: `L14230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14230) · [Before (L14230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14230)

```diff
-         }, , ss => {
+         }, , , , , , , FF => {
```

#### 662. `bundles/bloxd.io/main.js` (Changed code · before: `L14240` → after: `L14240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14240) · [Before (L14240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14240)

```diff
-         }, , , , , ss => {
+         }, , , , , , , , , FF => {
```

#### 663. `bundles/bloxd.io/main.js` (Changed code · before: `L14247` → after: `L14247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14247) · [Before (L14247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14247)

```diff
-         }, , ss => {
+         }, , , , , , FF => {
```

#### 664. `bundles/bloxd.io/main.js` (Changed code · before: `L14255` → after: `L14255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14255) · [Before (L14255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14255)

```diff
-         }, , , , ss => {
+         }, , , , , FF => {
```

#### 665. `bundles/bloxd.io/main.js` (Changed code · before: `L14263` → after: `L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14263) · [Before (L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14263)

```diff
-         }, , ss => {
+         }, , , , FF => {
```

#### 666. `bundles/bloxd.io/main.js` (Changed code · before: `L14270` → after: `L14270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14270) · [Before (L14270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14270)

```diff
-         }, , , , , , ss => {
+         }, , , , , , , FF => {
```

#### 667. `bundles/bloxd.io/main.js` (Changed code · before: `L14285` → after: `L14285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14285) · [Before (L14285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14285)

```diff
-         }, , , , , , , ss => {
+         }, , , , , , , , , FF => {
```

#### 668. `bundles/bloxd.io/main.js` (Changed code · before: `L14295` → after: `L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14295) · [Before (L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14295)

```diff
-         }, , , , , , ss => {
+         }, , , , , FF => {
```

#### 669. `bundles/bloxd.io/main.js` (Changed code · before: `L14305` → after: `L14305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14305) · [Before (L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14305)

```diff
-         }, , , , , , ss => {
+         }, , , , , FF => {
```

#### 670. `bundles/bloxd.io/main.js` (Changed code · before: `L14315` → after: `L14315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14315) · [Before (L14315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14315)

```diff
-         }, , , , , , , (ss, ds, xs) => {
+         }, , (FF, cF, IF) => {
```

#### 671. `bundles/bloxd.io/main.js` (Changed code · before: `L14324` → after: `L14324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14324) · [Before (L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14324)

```diff
-           var fs = xs(470)()
+           var KF = IF(471)()
```

#### 672. `bundles/bloxd.io/main.js` (Changed code · before: `L14329` → after: `L14328-L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14328-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14328-L14329) · [Before (L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14329)

```diff
-             e: () => Xs,
+             f: () => AF,
+             g: () => iF,
```

#### 673. `bundles/bloxd.io/main.js` (Changed code · before: `L14332-L14333` → after: `L14332-L14333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14332-L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14332-L14333) · [Before (L14332-L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14332-L14333)

```diff
-             k: () => Ys,
-             o: () => Bs
+             m: () => uF,
+             n: () => sF
```

#### 674. `bundles/bloxd.io/main.js` (Changed code · before: `L14367` → after: `L14367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14367) · [Before (L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14367)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 675. `bundles/bloxd.io/main.js` (Changed code · before: `L14369` → after: `L14369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14369) · [Before (L14369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14369)

```diff
-             e: () => fs
+             b: () => KF
```

#### 676. `bundles/bloxd.io/main.js` (Changed code · before: `L14377-L14378` → after: `L14377-L14378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14377-L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14377-L14378) · [Before (L14377-L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14377-L14378)

```diff
-                 if (void 0 !== xs[ss]) throw new Error(`Duplicate value found in bi-directional table: ${String(ss)}`);
-                 xs[ss] = "string" === ds ? fs : Number(fs)
+                 if (void 0 !== IF[FF]) throw new Error(`Duplicate value found in bi-directional table: ${String(FF)}`);
+                 IF[FF] = "string" === cF ? KF : Number(KF)
```

#### 677. `bundles/bloxd.io/main.js` (Changed code · before: `L14389` → after: `L14389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14389) · [Before (L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14389)

```diff
-         }, , , , , , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 678. `bundles/bloxd.io/main.js` (Changed code · before: `L14391-L14400` → after: `L14391-L14400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14391-L14400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14391-L14400) · [Before (L14391-L14400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14391-L14400)

```diff
-             A: () => fs,
-             d: () => Ls,
-             g: () => qs,
-             j: () => Ks,
-             m: () => Es,
-             q: () => Ns,
-             t: () => rs,
-             v: () => Gs,
-             w: () => Xs,
-             x: () => Vs
+             C: () => zF,
+             F: () => KF,
+             e: () => YF,
+             i: () => rF,
+             k: () => kF,
+             n: () => oF,
+             o: () => GF,
+             r: () => bF,
+             u: () => AF,
+             y: () => iF
```

#### 679. `bundles/bloxd.io/main.js` (Changed code · before: `L14576` → after: `L14576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14576) · [Before (L14576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14576)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 680. `bundles/bloxd.io/main.js` (Changed code · before: `L14590` → after: `L14591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14591) · [Before (L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14590)

```diff
-             G: () => Ks,
+             H: () => kF,
```

#### 681. `bundles/bloxd.io/main.js` (Changed code · before: `L14593-L14595` → after: `L14594-L14597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14594-L14597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14594-L14597) · [Before (L14593-L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14593-L14595)

```diff
-             M: () => Fs,
-             Q: () => is,
-             U: () => ps,
+             P: () => BF,
+             S: () => JF,
+             V: () => VF,
+             d: () => bF,
```

#### 682. `bundles/bloxd.io/main.js` (Changed code · before: `L14601-L14602` → after: `L14601-L14603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14601-L14603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14601-L14603) · [Before (L14601-L14602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14601-L14602)

```diff
-             l: () => Vs,
-             m: () => Ys,
+             k: () => tF,
+             n: () => zF,
+             o: () => uF,
```

#### 683. `bundles/bloxd.io/main.js` (Changed code · before: `L14604-L14606` → after: `L14605-L14606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14605-L14606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14605-L14606) · [Before (L14604-L14606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14604-L14606)

```diff
-             t: () => fs,
-             x: () => Bs,
-             z: () => Gs
+             u: () => KF,
+             w: () => sF
```

#### 684. `bundles/bloxd.io/main.js` (Changed code · before: `L14672` → after: `L14672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14672) · [Before (L14672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14672)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 685. `bundles/bloxd.io/main.js` (Changed code · before: `L14674-L14676` → after: `L14674-L14676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14674-L14676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14674-L14676) · [Before (L14674-L14676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14674-L14676)

```diff
-             d: () => rs,
-             g: () => Xs,
-             i: () => qs,
+             e: () => bF,
+             h: () => iF,
+             j: () => rF,
```

#### 686. `bundles/bloxd.io/main.js` (Changed code · before: `L14679` → after: `L14679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14679) · [Before (L14679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14679)

```diff
-             p: () => Ys
+             q: () => uF
```

#### 687. `bundles/bloxd.io/main.js` (Changed code · before: `L14681-L14682` → after: `L14681-L14682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14681-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14681-L14682) · [Before (L14681-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14681-L14682)

```diff
-           var fs = xs(462),
-             Bs = xs(735);
+           var KF = IF(455),
+             sF = IF(736);
```

#### 688. `bundles/bloxd.io/main.js` (Changed code · before: `L14688` → after: `L14688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14688) · [Before (L14688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14688)

```diff
-             Es = ["Player", ...Bs.n],
+             oF = ["Player", ...sF.i],
```

#### 689. `bundles/bloxd.io/main.js` (Changed code · before: `L14690` → after: `L14690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14690) · [Before (L14690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14690)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , , , (FF, cF, IF) => {
```

#### 690. `bundles/bloxd.io/main.js` (Changed code · before: `L14692` → after: `L14692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14692) · [Before (L14692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14692)

```diff
-             A: () => Ns,
+             c: () => zF,
```

#### 691. `bundles/bloxd.io/main.js` (Changed code · before: `L14694-L14697` → after: `L14694-L14697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14694-L14697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14694-L14697) · [Before (L14694-L14697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14694-L14697)

```diff
-             f: () => Gs,
-             j: () => qs,
-             m: () => Fs,
-             n: () => Es,
+             e: () => rF,
+             g: () => BF,
+             i: () => oF,
+             l: () => QF,
```

#### 692. `bundles/bloxd.io/main.js` (Changed code · before: `L14699-L14701` → after: `L14699-L14701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14699-L14701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14699-L14701) · [Before (L14699-L14701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14699-L14701)

```diff
-             s: () => Ls,
-             v: () => rs,
-             z: () => Bs
+             q: () => bF,
+             t: () => sF,
+             v: () => GF
```

#### 693. `bundles/bloxd.io/main.js` (Changed code · before: `L14789` → after: `L14789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14789) · [Before (L14789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14789)

```diff
-             if (0 === ds.size) throw new Error(`No visible variations for mob type: ${ss}.`);
+             if (0 === cF.size) throw new Error(`No visible variations for mob type: ${FF}.`);
```

#### 694. `bundles/bloxd.io/main.js` (Changed code · before: `L14792` → after: `L14792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14792) · [Before (L14792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14792)

```diff
-         }, , , , , , , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 695. `bundles/bloxd.io/main.js` (Changed code · before: `L14795` → after: `L14795-L14798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14795-L14798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14795-L14798) · [Before (L14795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14795)

```diff
-             F: () => ps,
+             C: () => BF,
+             G: () => fF,
+             I: () => kF,
+             K: () => zF,
```

#### 696. `bundles/bloxd.io/main.js` (Changed code · before: `L14798-L14806` → after: `L14802-L14804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14802-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14802-L14804) · [Before (L14798-L14806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14798-L14806)

```diff
-             T: () => es,
-             X: () => Fs,
-             Z: () => Rs,
-             ab: () => Ks,
-             eb: () => Vs,
-             gb: () => Ls,
-             h: () => us,
-             ib: () => is,
-             lb: () => Os,
+             e: () => tF,
+             j: () => sF,
+             k: () => AF,
```

#### 697. `bundles/bloxd.io/main.js` (Changed code · before: `L14810-L14811` → after: `L14808-L14811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14808-L14811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14808-L14811) · [Before (L14810-L14811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14810-L14811)

```diff
-             u: () => Ys,
-             x: () => ws
+             s: () => oF,
+             t: () => VF,
+             w: () => RF,
+             y: () => bF
```

#### 698. `bundles/bloxd.io/main.js` (Changed code · before: `L14848` → after: `L14848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14848) · [Before (L14848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14848)

```diff
-             return `${Ks(ss[0])}|${Ks(ss[1])}|${Ks(ss[2])}`
+             return `${kF(FF[0])}|${kF(FF[1])}|${kF(FF[2])}`
```

#### 699. `bundles/bloxd.io/main.js` (Changed code · before: `L14861` → after: `L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14861) · [Before (L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14861)

```diff
-             return ss === us ? us : ss
+             return FF === tF ? tF : FF
```

#### 700. `bundles/bloxd.io/main.js` (Changed code · before: `L14863` → after: `L14863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14863) · [Before (L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14863)

```diff
-           const es = fs.b * Number(atob("NQ==")) + Number(atob("MTM="));
+           const pF = KF.e * Number(atob("NQ==")) + Number(atob("MTM="));
```

#### 701. `bundles/bloxd.io/main.js` (Changed code · before: `L14871` → after: `L14871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14871) · [Before (L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14871)

```diff
-         }, , , , , , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 702. `bundles/bloxd.io/main.js` (Changed code · before: `L14873` → after: `L14873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14873) · [Before (L14873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14873)

```diff
-             b: () => fs
+             e: () => KF
```

#### 703. `bundles/bloxd.io/main.js` (Changed code · before: `L14875-L14876` → after: `L14875-L14876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14875-L14876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14875-L14876) · [Before (L14875-L14876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14875-L14876)

```diff
-           const fs = 882
-         }, , , , , (ss, ds, xs) => {
+           const KF = 883
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 704. `bundles/bloxd.io/main.js` (Changed code · before: `L14879-L14880` → after: `L14879-L14880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14879-L14880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14879-L14880) · [Before (L14879-L14880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14879-L14880)

```diff
-             i: () => Gs,
-             k: () => Fs,
+             g: () => AF,
+             j: () => BF,
```

#### 705. `bundles/bloxd.io/main.js` (Changed code · before: `L14885` → after: `L14884-L14885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14884-L14885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14884-L14885) · [Before (L14885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14885)

```diff
-             r: () => ws
+             u: () => YF,
+             x: () => QF
```

#### 706. `bundles/bloxd.io/main.js` (Changed code · before: `L14887-L14888` → after: `L14887-L14888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14887-L14888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14887-L14888) · [Before (L14887-L14888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14887-L14888)

```diff
-           var fs = xs(763),
-             Bs = xs(456);
+           var KF = IF(766),
+             sF = IF(450);
```

#### 707. `bundles/bloxd.io/main.js` (Changed code · before: `L14893` → after: `L14893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14893) · [Before (L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14893)

```diff
-             return rs((0, Bs.mc)(ss))
+             return bF((0, sF.bc)(FF))
```

#### 708. `bundles/bloxd.io/main.js` (Changed code · before: `L14898` → after: `L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14898) · [Before (L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14898)

```diff
-             return null !== (ds = null === ss || void 0 === ss ? void 0 : ss.startsWith(fs.f)) && void 0 !== ds && ds
+             return null !== (cF = null === FF || void 0 === FF ? void 0 : FF.startsWith(KF.c)) && void 0 !== cF && cF
```

#### 709. `bundles/bloxd.io/main.js` (Changed code · before: `L14906` → after: `L14906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14906) · [Before (L14906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14906)

```diff
-             return Es((0, Bs.mc)(ss))
+             return oF((0, sF.bc)(FF))
```

#### 710. `bundles/bloxd.io/main.js` (Changed code · before: `L14910` → after: `L14910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14910) · [Before (L14910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14910)

```diff
-             return ds && ds !== Gs ? `${fs.f}|${ss}|${ds}` : `${fs.f}|${ss}`
+             return cF && cF !== AF ? `${KF.c}|${FF}|${cF}` : `${KF.c}|${FF}`
```

#### 711. `bundles/bloxd.io/main.js` (Changed code · before: `L14914` → after: `L14914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14914) · [Before (L14914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14914)

```diff
-             return `classic_${Ns(ss,ds)}`
+             return `classic_${GF(FF,cF)}`
```

#### 712. `bundles/bloxd.io/main.js` (Changed code · before: `L14928` → after: `L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14928) · [Before (L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14928)

```diff
-               const xs = (0, Bs.mc)(ss);
+               const IF = (0, sF.bc)(FF);
```

#### 713. `bundles/bloxd.io/main.js` (Changed code · before: `L14936` → after: `L14936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14936) · [Before (L14936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14936)

```diff
-             return fs && fs !== Gs ? fs : null
+             return KF && KF !== AF ? KF : null
```

#### 714. `bundles/bloxd.io/main.js` (Changed code · before: `L14940` → after: `L14940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14940) · [Before (L14940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14940)

```diff
-             return `${ss}|${ds&&ds!==Gs?ds:Gs}|${xs}`
+             return `${FF}|${cF&&cF!==AF?cF:AF}|${IF}`
```

#### 715. `bundles/bloxd.io/main.js` (Changed code · before: `L14942` → after: `L14942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14942) · [Before (L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14942)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 716. `bundles/bloxd.io/main.js` (Changed code · before: `L14945-L14947` → after: `L14945-L14947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14945-L14947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14945-L14947) · [Before (L14945-L14947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14945-L14947)

```diff
-             f: () => fs,
-             g: () => Gs,
-             k: () => Bs
+             c: () => KF,
+             e: () => AF,
+             h: () => sF
```

#### 717. `bundles/bloxd.io/main.js` (Changed code · before: `L14955` → after: `L14955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14955) · [Before (L14955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14955)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , (FF, cF, IF) => {
```

#### 718. `bundles/bloxd.io/main.js` (Changed code · before: `L14961-L14964` → after: `L14962-L14964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14962-L14964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14962-L14964) · [Before (L14961-L14964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14961-L14964)

```diff
-             n: () => rs,
-             o: () => Es,
-             s: () => Bs,
-             t: () => Gs
+             p: () => oF,
+             q: () => sF,
+             s: () => AF
```

#### 719. `bundles/bloxd.io/main.js` (Changed code · before: `L14979` → after: `L14979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14979) · [Before (L14979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14979)

```diff
-             return ds.length >= Gs ? ds : null
+             return cF.length >= AF ? cF : null
```

#### 720. `bundles/bloxd.io/main.js` (Changed code · before: `L14983` → after: `L14983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14983) · [Before (L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14983)

```diff
-             return xs ? `/${ss}/${ds}/${encodeURIComponent(xs)}` : `/${ss}/${ds}`
+             return IF ? `/${FF}/${cF}/${encodeURIComponent(IF)}` : `/${FF}/${cF}`
```

#### 721. `bundles/bloxd.io/main.js` (Changed code · before: `L14992` → after: `L14992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L14992) · [Before (L14992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L14992)

```diff
-             return ss.urlId ? rs("player", ss.urlId, null !== (ds = Xs(ss.name)) && void 0 !== ds ? ds : ss.name) : `/player/${encodeURIComponent(ss.name)}`
+             return FF.urlId ? bF("player", FF.urlId, null !== (cF = iF(FF.name)) && void 0 !== cF ? cF : FF.name) : `/player/${encodeURIComponent(FF.name)}`
```

#### 722. `bundles/bloxd.io/main.js` (Changed code · before: `L15017` → after: `L15017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15017) · [Before (L15017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15017)

```diff
-         }, , , , , (ss, ds, xs) => {
+         }, , (FF, cF, IF) => {
```

#### 723. `bundles/bloxd.io/main.js` (Changed code · before: `L15019-L15020` → after: `L15019-L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15019-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15019-L15021) · [Before (L15019-L15020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15019-L15020)

```diff
-             C: () => Bs,
-             F: () => Os,
+             B: () => sF,
+             D: () => SF,
+             E: () => BF,
```

#### 724. `bundles/bloxd.io/main.js` (Changed code · before: `L15022-L15023` → after: `L15023-L15024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15023-L15024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15023-L15024) · [Before (L15022-L15023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15022-L15023)

```diff
-             K: () => is,
-             O: () => Vs,
+             L: () => zF,
+             N: () => oF,
```

#### 725. `bundles/bloxd.io/main.js` (Changed code · before: `L15025-L15028` → after: `L15026-L15027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15026-L15027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15026-L15027) · [Before (L15025-L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15025-L15028)

```diff
-             Q: () => Ys,
-             d: () => Xs,
-             h: () => Ks,
-             i: () => ws,
+             b: () => iF,
+             f: () => kF,
```

#### 726. `bundles/bloxd.io/main.js` (Changed code · before: `L15030` → after: `L15029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15029) · [Before (L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15030)

```diff
-             m: () => qs,
+             k: () => YF,
```

#### 727. `bundles/bloxd.io/main.js` (Changed code · before: `L15032-L15033` → after: `L15031-L15032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15031-L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15031-L15032) · [Before (L15032-L15033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15032-L15033)

```diff
-             r: () => Ns,
-             v: () => rs,
+             q: () => AF,
+             s: () => GF,
```

#### 728. `bundles/bloxd.io/main.js` (Changed code · before: `L15035` → after: `L15034-L15035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15034-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15034-L15035) · [Before (L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15035)

```diff
-             z: () => fs
+             x: () => VF,
+             y: () => KF
```

#### 729. `bundles/bloxd.io/main.js` (Changed code · before: `L15048` → after: `L15048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15048) · [Before (L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15048)

```diff
-               return null !== (fs = null === ss || void 0 === ss ? void 0 : ss[xs]) && void 0 !== fs ? fs : ""
+               return null !== (KF = null === FF || void 0 === FF ? void 0 : FF[IF]) && void 0 !== KF ? KF : ""
```

#### 730. `bundles/bloxd.io/main.js` (Changed code · before: `L15057` → after: `L15057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15057) · [Before (L15057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15057)

```diff
-             Ns = ["development", "npc", "default", "superRank", "y2k", "spring", "astro", "highSociety", "bee", "medieval", "halloween2026", "christmas2026", "y2kAlice", "y2kRoy", "y2kEla", "y2kTilly", "springHarry", "springGnome", "springPoppy", "springDaisy", "astroZara", "astr … [truncated]
+             GF = ["development", "npc", "default", "superRank", "y2k", "spring", "astro", "highSociety", "bee", "medieval", "halloween2026", "christmas2026", "y2kAlice", "y2kRoy", "y2kEla", "y2kTilly", "springHarry", "springGnome", "springPoppy", "springDaisy", "astroZara", "astr … [truncated]
```

#### 731. `bundles/bloxd.io/main.js` (Changed code · before: `L15068` → after: `L15068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15068) · [Before (L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15068)

```diff
-         }, , , , , , , , (ss, ds, xs) => {
+         }, , , , , (FF, cF, IF) => {
```

#### 732. `bundles/bloxd.io/main.js` (Changed code · before: `L15070` → after: `L15070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15070) · [Before (L15070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15070)

```diff
-             c: () => fs
+             e: () => KF
```

#### 733. `bundles/bloxd.io/main.js` (Changed code · before: `L15073` → after: `L15073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15073) · [Before (L15073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15073)

```diff
-         }, , , , (ss, ds, xs) => {
+         }, , , , , , , , , (FF, cF, IF) => {
```

#### 734. `bundles/bloxd.io/main.js` (Changed code · before: `L15105` → after: `L15105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15105) · [Before (L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15105)

```diff
-         }, , , (ss, ds, xs) => {
+         }, , , , (FF, cF, IF) => {
```

#### 735. `bundles/bloxd.io/main.js` (Changed code · before: `L15107` → after: `L15107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15107) · [Before (L15107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15107)

```diff
-             $: () => ps,
+             B: () => rF,
```

#### 736. `bundles/bloxd.io/main.js` (Changed code · before: `L15109-L15112` → after: `L15109-L15112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15109-L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15109-L15112) · [Before (L15109-L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15109-L15112)

```diff
-             E: () => qs,
-             G: () => Vs,
-             I: () => Gs.m,
-             L: () => Gs.q,
+             D: () => AF.l,
+             G: () => AF.m,
+             H: () => tF,
+             J: () => BF,
```

#### 737. `bundles/bloxd.io/main.js` (Changed code · before: `L15114-L15116` → after: `L15114-L15116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15114-L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15114-L15116) · [Before (L15114-L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15114-L15116)

```diff
-             N: () => Fs,
-             P: () => Os,
-             S: () => is,
+             Q: () => JF,
+             R: () => YF,
+             T: () => RF,
```

#### 738. `bundles/bloxd.io/main.js` (Changed code · before: `L15122-L15123` → after: `L15122-L15123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15122-L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15122-L15123) · [Before (L15122-L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15122-L15123)

```diff
-             o: () => Ys,
-             p: () => rs,
+             q: () => bF,
+             s: () => kF,
```

#### 739. `bundles/bloxd.io/main.js` (Changed code · before: `L15125-L15126` → after: `L15125-L15126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15125-L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15125-L15126) · [Before (L15125-L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15125-L15126)

```diff
-             u: () => Ns,
-             y: () => ws
+             x: () => QF,
+             z: () => iF
```

#### 740. `bundles/bloxd.io/main.js` (Changed code · before: `L15128` → after: `L15128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15128) · [Before (L15128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15128)

```diff
-           var fs = xs(125),
+           var KF = IF(122),
```

#### 741. `bundles/bloxd.io/main.js` (Changed code · before: `L15130` → after: `L15130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15130) · [Before (L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15130)

```diff
-             Gs = xs(793);
+             AF = IF(796);
```

#### 742. `bundles/bloxd.io/main.js` (Changed code · before: `L15151` → after: `L15151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15151) · [Before (L15151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15151)

```diff
-             let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ds = null === (xs = globalThis.navigator) || void 0 === xs ? void 0 : xs.userAgent) && void 0 !== ds ? ds : "";
+             let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (cF = null === (IF = globalThis.navigator) || void 0 === IF ? void 0 : IF.userAgent) && void 0 !== cF ? cF : "";
```

#### 743. `bundles/bloxd.io/main.js` (Changed code · before: `L15157` → after: `L15157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15157) · [Before (L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15157)

```diff
-             let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ds = null === (xs = globalThis.navigator) || void 0 === xs ? void 0 : xs.userAgent) && void 0 !== ds ? ds : "";
+             let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (cF = null === (IF = globalThis.navigator) || void 0 === IF ? void 0 : IF.userAgent) && void 0 !== cF ? cF : "";
```

#### 744. `bundles/bloxd.io/main.js` (Changed code · before: `L15167` → after: `L15167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15167) · [Before (L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15167)

```diff
-             let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ds = null === (xs = globalThis.navigator) || void 0 === xs ? void 0 : xs.userAgent) && void 0 !== ds ? ds : "";
+             let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (cF = null === (IF = globalThis.navigator) || void 0 === IF ? void 0 : IF.userAgent) && void 0 !== cF ? cF : "";
```

#### 745. `bundles/bloxd.io/main.js` (Changed code · before: `L15180` → after: `L15180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15180) · [Before (L15180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15180)

```diff
-         }, , (ss, ds, xs) => {
+         }, , , , , , , (FF, cF, IF) => {
```

#### 746. `bundles/bloxd.io/main.js` (Changed code · before: `L15182-L15186` → after: `L15182-L15186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15182-L15186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15182-L15186) · [Before (L15182-L15186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15182-L15186)

```diff
-             e: () => Ys,
-             h: () => Gs,
-             k: () => Xs,
-             m: () => Es,
-             q: () => Bs
+             c: () => uF,
+             g: () => AF,
+             i: () => iF,
+             l: () => oF,
+             m: () => sF
```

#### 747. `bundles/bloxd.io/main.js` (Changed code · before: `L15188` → after: `L15188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15188) · [Before (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15188)

```diff
-           var fs = xs(801);
+           var KF = IF(804);
```

#### 748. `bundles/bloxd.io/main.js` (Changed code · before: `L15195` → after: `L15195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15195) · [Before (L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15195)

```diff
-               powerPreference: fs.c
+               powerPreference: KF.d
```

#### 749. `bundles/bloxd.io/main.js` (Changed code · before: `L15200` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15200) · [Before (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15200)

```diff
-                 powerPreference: fs.c,
+                 powerPreference: KF.d,
```

#### 750. `bundles/bloxd.io/main.js` (Changed code · before: `L15216` → after: `L15216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15216) · [Before (L15216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15216)

```diff
-               (0, fs.D)(ss, ds, qs)
+               (0, KF.E)(FF, cF, rF)
```

#### 751. `bundles/bloxd.io/main.js` (Changed code · before: `L15230-L15231` → after: `L15230-L15231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15230-L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15230-L15231) · [Before (L15230-L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15230-L15231)

```diff
-               vendor: null !== (ds = null === (xs = ss.info) || void 0 === xs ? void 0 : xs.vendor) && void 0 !== ds ? ds : "",
-               architecture: null !== (fs = null === (Bs = ss.info) || void 0 === Bs ? void 0 : Bs.architecture) && void 0 !== fs ? fs : ""
+               vendor: null !== (cF = null === (IF = FF.info) || void 0 === IF ? void 0 : IF.vendor) && void 0 !== cF ? cF : "",
+               architecture: null !== (KF = null === (sF = FF.info) || void 0 === sF ? void 0 : sF.architecture) && void 0 !== KF ? KF : ""
```

#### 752. `bundles/bloxd.io/main.js` (Changed code · before: `L15237` → after: `L15237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15237) · [Before (L15237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15237)

```diff
-             return /swiftshader/i.test(`${null!==(ds=null===(xs=ss.info)||void 0===xs?void 0:xs.vendor)&&void 0!==ds?ds:""} ${null!==(fs=null===(Bs=ss.info)||void 0===Bs?void 0:Bs.architecture)&&void 0!==fs?fs:""}`)
+             return /swiftshader/i.test(`${null!==(cF=null===(IF=FF.info)||void 0===IF?void 0:IF.vendor)&&void 0!==cF?cF:""} ${null!==(KF=null===(sF=FF.info)||void 0===sF?void 0:sF.architecture)&&void 0!==KF?KF:""}`)
```

#### 753. `bundles/bloxd.io/main.js` (Changed code · before: `L15242` → after: `L15242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15242) · [Before (L15242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15242)

```diff
-             return null !== (ds = null !== (xs = null === (fs = ss.info) || void 0 === fs ? void 0 : fs.isFallbackAdapter) && void 0 !== xs ? xs : ss.isFallbackAdapter) && void 0 !== ds && ds
+             return null !== (cF = null !== (IF = null === (KF = FF.info) || void 0 === KF ? void 0 : KF.isFallbackAdapter) && void 0 !== IF ? IF : FF.isFallbackAdapter) && void 0 !== cF && cF
```

#### 754. `bundles/bloxd.io/main.js` (Changed code · before: `L15250-L15253` → after: `L15250-L15254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15250-L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15250-L15254) · [Before (L15250-L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15250-L15253)

```diff
-             C: () => es,
-             D: () => is,
-             G: () => Fs,
-             c: () => Ss,
+             B: () => pF,
+             E: () => JF,
+             F: () => BF,
+             d: () => MF,
+             e: () => fF,
```

#### 755. `bundles/bloxd.io/main.js` (Changed code · before: `L15255-L15256` → after: `L15256-L15258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15256-L15258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/main.js#L15256-L15258) · [Before (L15255-L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/main.js#L15255-L15256)

```diff
-             i: () => gs,
-             m: () => us,
+             j: () => tF,
+             l: () => SF,
+             n: () => oF,
```
