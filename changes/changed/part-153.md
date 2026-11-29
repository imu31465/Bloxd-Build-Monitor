# Changed — Bundle Modifications Report (Part 153 / 156)

- **Updated at**: `2026-11-29T13:25 JST`
- **Part**: `153 / 156` (**458** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 152](part-152.md) · [Part 154 →](part-154.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (75ii39.2d2d305d → rsoc6a.fa9d956b · continued)

- **File**: `bundles/bloxd.io/main.js` (1760 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 400. `bundles/bloxd.io/main.js` (Changed code · before: `L12348-L12349` → after: `L12348-L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12348-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12348-L12349) · [Before (L12348-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12348-L12349)

```diff
-             void 0 !== ZJ.antiAliasing && JJ.antiAliasing === RJ.antiAliasing && (eJ.antiAliasing = null !== (sJ = ZJ.antiAliasing) && void 0 !== sJ ? sJ : cJ.antiAliasing);
-             void 0 !== ZJ.pixelScale && JJ.pixelScale === RJ.pixelScale && (eJ.pixelScale = null !== (nJ = ZJ.pixelScale) && void 0 !== nJ ? nJ : cJ.pixelScale);
+             void 0 !== RX.antiAliasing && XX.antiAliasing === PX.antiAliasing && (fX.antiAliasing = null !== (aX = RX.antiAliasing) && void 0 !== aX ? aX : CX.antiAliasing);
+             void 0 !== RX.pixelScale && XX.pixelScale === PX.pixelScale && (fX.pixelScale = null !== (nX = RX.pixelScale) && void 0 !== nX ? nX : CX.pixelScale);
```

#### 401. `bundles/bloxd.io/main.js` (Changed code · before: `L12352` → after: `L12352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12352) · [Before (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12352)

```diff
-         }, , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , (XX, RX, CX) => {
```

#### 402. `bundles/bloxd.io/main.js` (Changed code · before: `L12354-L12355` → after: `L12354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12354) · [Before (L12354-L12355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12354-L12355)

```diff
-             A: () => sJ,
-             C: () => WJ,
+             B: () => AX,
```

#### 403. `bundles/bloxd.io/main.js` (Changed code · before: `L12357-L12360` → after: `L12356-L12361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12356-L12361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12356-L12361) · [Before (L12357-L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12357-L12360)

```diff
-             E: () => tJ,
-             c: () => SJ,
-             e: () => hJ,
-             i: () => pJ,
+             G: () => NX,
+             b: () => hX,
+             d: () => dX,
+             f: () => bX,
+             g: () => iX,
+             h: () => LX,
```

#### 404. `bundles/bloxd.io/main.js` (Changed code · before: `L12366` → after: `L12365-L12366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12365-L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12365-L12366) · [Before (L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12366)

```diff
-             w: () => RJ,
+             v: () => PX,
+             x: () => eX,
```

#### 405. `bundles/bloxd.io/main.js` (Changed code · before: `L12387` → after: `L12387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12387) · [Before (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12387)

```diff
-         }, , , (JJ, ZJ, cJ) => {
+         }, , (XX, RX, CX) => {
```

#### 406. `bundles/bloxd.io/main.js` (Changed code · before: `L12389-L12391` → after: `L12389-L12392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12389-L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12389-L12392) · [Before (L12389-L12391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12389-L12391)

```diff
-             B: () => pJ,
-             E: () => hJ,
-             G: () => PJ,
+             A: () => oX,
+             D: () => cX,
+             H: () => nX,
+             I: () => NX,
```

#### 407. `bundles/bloxd.io/main.js` (Changed code · before: `L12393-L12399` → after: `L12394-L12399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12394-L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12394-L12399) · [Before (L12393-L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12393-L12399)

```diff
-             L: () => nJ,
-             N: () => tJ,
-             O: () => xJ,
-             c: () => SJ,
-             g: () => sJ,
-             j: () => RJ,
-             n: () => FJ,
+             b: () => hX,
+             d: () => aX,
+             e: () => PX,
+             i: () => LX,
+             k: () => GX,
+             l: () => AX,
```

#### 408. `bundles/bloxd.io/main.js` (Changed code · before: `L12402-L12403` → after: `L12402-L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12402-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12402-L12403) · [Before (L12402-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12402-L12403)

```diff
-             w: () => gJ,
-             x: () => qJ
+             v: () => bX,
+             z: () => dX
```

#### 409. `bundles/bloxd.io/main.js` (Changed code · before: `L12405` → after: `L12405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12405) · [Before (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12405)

```diff
-           var eJ = cJ(171);
+           var fX = CX(202);
```

#### 410. `bundles/bloxd.io/main.js` (Changed code · before: `L12422` → after: `L12422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12422) · [Before (L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12422)

```diff
-             return eJ.C.some((ZJ => ZJ === JJ))
+             return fX.H.some((RX => RX === XX))
```

#### 411. `bundles/bloxd.io/main.js` (Changed code · before: `L12424` → after: `L12424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12424) · [Before (L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12424)

```diff
-         }, , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , (XX, RX, CX) => {
```

#### 412. `bundles/bloxd.io/main.js` (Changed code · before: `L12426-L12428` → after: `L12426-L12430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12426-L12430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12426-L12430) · [Before (L12426-L12428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12426-L12428)

```diff
-             $: () => fJ,
-             C: () => FJ,
-             G: () => UJ,
+             A: () => aR,
+             Cb: () => NX,
+             D: () => RR,
+             E: () => tX,
+             Fb: () => xX,
```

#### 413. `bundles/bloxd.io/main.js` (Changed code · before: `L12432-L12435` → after: `L12435-L12437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12435-L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12435-L12437) · [Before (L12432-L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12432-L12435)

```diff
-             N: () => mJ,
-             O: () => rJ,
-             S: () => FZ,
-             U: () => cZ,
+             Nb: () => ZX,
+             Q: () => XR,
+             T: () => yX,
```

#### 414. `bundles/bloxd.io/main.js` (Changed code · before: `L12439` → after: `L12440-L12441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12440-L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12440-L12441) · [Before (L12439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12439)

```diff
-             _: () => xZ,
+             bb: () => LR,
+             cb: () => CR,
```

#### 415. `bundles/bloxd.io/main.js` (Changed code · before: `L12441` → after: `L12443-L12444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12443-L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12443-L12444) · [Before (L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12441)

```diff
-             db: () => BJ,
+             eb: () => nR,
+             g: () => rX,
```

#### 416. `bundles/bloxd.io/main.js` (Changed code · before: `L12443-L12445` → after: `L12446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12446) · [Before (L12443-L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12443-L12445)

```diff
-             h: () => oJ,
-             i: () => WZ,
-             jb: () => CJ,
+             k: () => AR,
```

#### 417. `bundles/bloxd.io/main.js` (Changed code · before: `L12451` → after: `L12449-L12450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12449-L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12449-L12450) · [Before (L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12451)

```diff
-             p: () => xJ,
+             ob: () => iR,
+             q: () => oR,
```

#### 418. `bundles/bloxd.io/main.js` (Changed code · before: `L12456-L12458` → after: `L12455-L12458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12455-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12455-L12458) · [Before (L12456-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12456-L12458)

```diff
-             x: () => sZ,
-             y: () => ZZ,
-             z: () => TJ
+             u: () => iX,
+             vb: () => GX,
+             w: () => fR,
+             zb: () => bX
```

#### 419. `bundles/bloxd.io/main.js` (Changed code · before: `L12460-L12462` → after: `L12460-L12462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12460-L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12460-L12462) · [Before (L12460-L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12460-L12462)

```diff
-           var eJ = cJ(150),
-             sJ = cJ(160),
-             nJ = cJ(179);
+           var fX = CX(177),
+             aX = CX(195),
+             nX = CX(206);
```

#### 420. `bundles/bloxd.io/main.js` (Changed code · before: `L12476` → after: `L12476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12476) · [Before (L12476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12476)

```diff
-             hJ = ["cached", "a", "b", "a_b", "appCheck", "appCheck_b", ...["failed", "error", "timeout", "late", "refused"].map((JJ => `appCheck_b_${JJ}`))],
+             dX = ["cached", "a", "b", "a_b", "appCheck", "appCheck_b", ...["failed", "error", "timeout", "late", "refused"].map((XX => `appCheck_b_${XX}`))],
```

#### 421. `bundles/bloxd.io/main.js` (Changed code · before: `L12484` → after: `L12484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12484) · [Before (L12484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12484)

```diff
-             jJ = [...RJ.flatMap((JJ => [`${CJ}:${JJ}:popup`, `${CJ}:${JJ}:click`, `${tJ}:${JJ}`, ...SJ.map((ZJ => `${tJ}:${JJ}:${ZJ}`))])), ...gJ.map((JJ => `${pJ}:${JJ}`)), qJ],
+             TX = [...PX.flatMap((XX => [`${GX}:${XX}:popup`, `${GX}:${XX}:click`, `${NX}:${XX}`, ...hX.map((RX => `${NX}:${XX}:${RX}`))])), ...eX.map((XX => `${bX}:${XX}`)), QX],
```

#### 422. `bundles/bloxd.io/main.js` (Changed code · before: `L12487` → after: `L12487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12487) · [Before (L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12487)

```diff
-             LJ = IJ.flatMap((JJ => wJ.map((ZJ => `${JJ}:${ZJ}`)))),
+             SX = uX.flatMap((XX => jX.map((RX => `${XX}:${RX}`)))),
```

#### 423. `bundles/bloxd.io/main.js` (Changed code · before: `L12491` → after: `L12491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12491) · [Before (L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12491)

```diff
-             }, ((JJ, ZJ) => `queued_${ZJ}`));
+             }, ((XX, RX) => `queued_${RX}`));
```

#### 424. `bundles/bloxd.io/main.js` (Changed code · before: `L12494` → after: `L12494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12494) · [Before (L12494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12494)

```diff
-             return `queued_${Math.min(JJ,AJ)}`
+             return `queued_${Math.min(XX,zX)}`
```

#### 425. `bundles/bloxd.io/main.js` (Changed code · before: `L12507-L12509` → after: `L12507-L12509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12507-L12509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12507-L12509) · [Before (L12507-L12509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12507-L12509)

```diff
-             QJ = ["ok", "fetch", "timeout", "integrity", "compile", "call", ...zJ.flatMap((JJ => [`instantiate_${JJ}`, `core_${JJ}`]))],
-             VJ = aJ.flatMap((JJ => vJ.flatMap((ZJ => HJ.map((cJ => `${JJ}:${ZJ}:${cJ}`)))))),
-             GJ = QJ.flatMap((JJ => HJ.map((ZJ => `${JJ}:${ZJ}`)))),
+             MX = ["ok", "fetch", "timeout", "integrity", "compile", "call", ...VX.flatMap((XX => [`instantiate_${XX}`, `core_${XX}`]))],
+             UX = pX.flatMap((XX => BX.flatMap((RX => JX.map((CX => `${XX}:${RX}:${CX}`)))))),
+             FX = MX.flatMap((XX => JX.map((RX => `${XX}:${RX}`)))),
```

#### 426. `bundles/bloxd.io/main.js` (Changed code · before: `L12513` → after: `L12513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12513) · [Before (L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12513)

```diff
-             YJ = ["blocked", "blocked_ipv6", "direct_reachable", "cf_unreachable", "cf_join", "cf_join_failed", ...MJ.map((JJ => `cf_join_failed:${JJ}`)), "cf_join_refused", "cf_join_left", "alias_recovery_on", "alias_recovery_holdout", "cf_failed_since_route", "cf_retry_joined", … [truncated]
+             mX = ["blocked", "blocked_ipv6", "direct_reachable", "cf_unreachable", "cf_join", "cf_join_failed", ...kX.map((XX => `cf_join_failed:${XX}`)), "cf_join_refused", "cf_join_left", "alias_recovery_on", "alias_recovery_holdout", "cf_failed_since_route", "cf_retry_joined", … [truncated]
```

#### 427. `bundles/bloxd.io/main.js` (Changed code · before: `L12518` → after: `L12518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12518) · [Before (L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12518)

```diff
-             NJ = uJ.flatMap((JJ => OJ.flatMap((ZJ => KJ.flatMap((cJ => lJ.map((eJ => `${JJ}:${ZJ}:${cJ}:${eJ}`)))))))),
+             YX = vX.flatMap((XX => KX.flatMap((RX => qX.flatMap((CX => lX.map((fX => `${XX}:${RX}:${CX}:${fX}`)))))))),
```

#### 428. `bundles/bloxd.io/main.js` (Changed code · before: `L12520` → after: `L12520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12520) · [Before (L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12520)

```diff
-             DJ = (nJ.e, nJ.f, eJ.K, sJ.A, 20),
+             IX = (nX.c, nX.e, fX.M, aX.z, 20),
```

#### 429. `bundles/bloxd.io/main.js` (Changed code · before: `L12532` → after: `L12532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12532) · [Before (L12532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12532)

```diff
-             eZ = new RegExp(`^[A-Za-z0-9_.:-]{0,${cZ}}$`),
+             fR = new RegExp(`^[A-Za-z0-9_.:-]{0,${CR}}$`),
```

#### 430. `bundles/bloxd.io/main.js` (Changed code · before: `L12540` → after: `L12540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12540) · [Before (L12540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12540)

```diff
-         }, , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , (XX, RX, CX) => {
```

#### 431. `bundles/bloxd.io/main.js` (Changed code · before: `L12542` → after: `L12542-L12543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12542-L12543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12542-L12543) · [Before (L12542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12542)

```diff
-             d: () => PJ,
+             b: () => oX,
+             c: () => fX,
```

#### 432. `bundles/bloxd.io/main.js` (Changed code · before: `L12544-L12545` → after: `L12545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12545) · [Before (L12544-L12545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12544-L12545)

```diff
-             f: () => sJ,
-             j: () => WJ,
+             g: () => AX,
```

#### 433. `bundles/bloxd.io/main.js` (Changed code · before: `L12547-L12549` → after: `L12547-L12549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12547-L12549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12547-L12549) · [Before (L12547-L12549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12547-L12549)

```diff
-             l: () => xJ,
-             n: () => iJ,
-             o: () => nJ
+             o: () => iX,
+             p: () => cX,
+             q: () => nX
```

#### 434. `bundles/bloxd.io/main.js` (Changed code · before: `L12555-L12568` → after: `L12555-L12568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12555-L12568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12555-L12568) · [Before (L12555-L12568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12555-L12568)

```diff
-               operatingSystem: "YF",
-               platformType: "GF",
-               gpuVendor: "kF",
-               gpuFamily: "yF",
-               softwareRenderer: "ci",
-               iosDeviceClass: "Fi",
-               deviceMemory: "Wi",
-               screenResolutionBand: "Si",
-               refreshHzBand: "xi",
-               renderBackend: "dF",
-               webgpuFallbackReason: "TF",
-               antiAliasing: "ii",
-               shaderPackActive: "UF",
-               shaderPackShadows: "si"
+               operatingSystem: "yL",
+               platformType: "ML",
+               gpuVendor: "UL",
+               gpuFamily: "qL",
+               softwareRenderer: "rL",
+               iosDeviceClass: "oc",
+               deviceMemory: "fc",
+               screenResolutionBand: "dc",
+               refreshHzBand: "Ac",
+               renderBackend: "FL",
+               webgpuFallbackReason: "OL",
+               antiAliasing: "Lc",
+               shaderPackActive: "sL",
+               shaderPackShadows: "Rc"
```

#### 435. `bundles/bloxd.io/main.js` (Changed code · before: `L12574` → after: `L12574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12574) · [Before (L12574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12574)

```diff
-         }, , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , (XX, RX, CX) => {
```

#### 436. `bundles/bloxd.io/main.js` (Changed code · before: `L12576-L12580` → after: `L12576-L12580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12576-L12580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12576-L12580) · [Before (L12576-L12580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12576-L12580)

```diff
-             e: () => PJ,
-             h: () => WJ,
-             l: () => FJ,
-             m: () => iJ,
-             o: () => nJ,
+             c: () => oX,
+             d: () => AX,
+             g: () => LX,
+             j: () => cX,
+             n: () => nX,
```

#### 437. `bundles/bloxd.io/main.js` (Changed code · before: `L12583-L12584` → after: `L12583-L12584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12583-L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12583-L12584) · [Before (L12583-L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12583-L12584)

```diff
-           var eJ = cJ(194),
-             sJ = cJ(215);
+           var fX = CX(216),
+             aX = CX(227);
```

#### 438. `bundles/bloxd.io/main.js` (Changed code · before: `L12596-L12597` → after: `L12596-L12597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12596-L12597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12596-L12597) · [Before (L12596-L12597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12596-L12597)

```diff
-               jp: .5,
-               Ip: 1.8,
+               Gb: .5,
+               Nb: 1.8,
```

#### 439. `bundles/bloxd.io/main.js` (Changed code · before: `L12607` → after: `L12607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12607) · [Before (L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12607)

```diff
-               kh: 32,
+               Ud: 32,
```

#### 440. `bundles/bloxd.io/main.js` (Changed code · before: `L12614` → after: `L12614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12614) · [Before (L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12614)

```diff
-               wp: !0,
+               eb: !0,
```

#### 441. `bundles/bloxd.io/main.js` (Changed code · before: `L12618` → after: `L12618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12618) · [Before (L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12618)

```diff
-               Lp: 6,
+               bb: 6,
```

#### 442. `bundles/bloxd.io/main.js` (Changed code · before: `L12653` → after: `L12653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12653) · [Before (L12653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12653)

```diff
-               FR: 3,
+               iP: 3,
```

#### 443. `bundles/bloxd.io/main.js` (Changed code · before: `L12655-L12656` → after: `L12655-L12656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12655-L12656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L12655-L12656) · [Before (L12655-L12656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L12655-L12656)

```diff
-               discordProductionId: sJ.e,
-               discordPreprodId: sJ.b,
+               discordProductionId: aX.d,
+               discordPreprodId: aX.c,
```

#### 444. `bundles/bloxd.io/main.js` (Changed code · before: `L13056` → after: `L13056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13056) · [Before (L13056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13056)

```diff
-             if (hJ.has(JJ)) throw new Error(`Duplicate leave code: ${JJ}`);
+             if (dX.has(XX)) throw new Error(`Duplicate leave code: ${XX}`);
```

#### 445. `bundles/bloxd.io/main.js` (Changed code · before: `L13059` → after: `L13059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13059) · [Before (L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13059)

```diff
-         }, , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , (XX, RX, CX) => {
```

#### 446. `bundles/bloxd.io/main.js` (Changed code · before: `L13063-L13064` → after: `L13063-L13064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13063-L13064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13063-L13064) · [Before (L13063-L13064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13063-L13064)

```diff
-           var eJ = cJ(202),
-             sJ = cJ(211);
+           var fX = CX(219),
+             aX = CX(225);
```

#### 447. `bundles/bloxd.io/main.js` (Changed code · before: `L13085` → after: `L13085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13085) · [Before (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13085)

```diff
-               const cJ = (0, eJ.b)({
+               const CX = (0, fX.d)({
```

#### 448. `bundles/bloxd.io/main.js` (Changed code · before: `L13089` → after: `L13089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13089) · [Before (L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13089)

```diff
-               if (void 0 !== cJ) throw new Error(`Rename ${ZJ} to ${cJ} in packages/shared/src/localConfigValues.ts`);
+               if (void 0 !== CX) throw new Error(`Rename ${RX} to ${CX} in packages/shared/src/localConfigValues.ts`);
```

#### 449. `bundles/bloxd.io/main.js` (Changed code · before: `L13094` → after: `L13094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13094) · [Before (L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13094)

```diff
-               const JJ = cJ(223);
+               const XX = CX(236);
```

#### 450. `bundles/bloxd.io/main.js` (Changed code · before: `L13098` → after: `L13098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13098) · [Before (L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13098)

```diff
-         }, , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , (XX, RX, CX) => {
```

#### 451. `bundles/bloxd.io/main.js` (Changed code · before: `L13111-L13113` → after: `L13111-L13113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13111-L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13111-L13113) · [Before (L13111-L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13111-L13113)

```diff
-             b: () => sJ,
-             e: () => eJ,
-             f: () => nJ
+             d: () => aX,
+             h: () => fX,
+             j: () => nX
```

#### 452. `bundles/bloxd.io/main.js` (Changed code · before: `L13115` → after: `L13115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13115) · [Before (L13115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13115)

```diff
-         }, , , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , (XX, RX, CX) => {
```

#### 453. `bundles/bloxd.io/main.js` (Changed code · before: `L13117-L13119` → after: `L13117-L13119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13117-L13119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13117-L13119) · [Before (L13117-L13119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13117-L13119)

```diff
-             e: () => sJ,
-             g: () => WJ,
-             k: () => gJ,
+             d: () => aX,
+             f: () => AX,
+             j: () => eX,
```

#### 454. `bundles/bloxd.io/main.js` (Changed code · before: `L13122` → after: `L13122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13122) · [Before (L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13122)

```diff
-           var eJ = cJ(215);
+           var fX = CX(227);
```

#### 455. `bundles/bloxd.io/main.js` (Changed code · before: `L13133` → after: `L13133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13133) · [Before (L13133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13133)

```diff
-               return JJ.includes("preprod") || JJ.includes(eJ.b)
+               return XX.includes("preprod") || XX.includes(fX.c)
```

#### 456. `bundles/bloxd.io/main.js` (Changed code · before: `L13144` → after: `L13144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13144) · [Before (L13144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13144)

```diff
-               if (!FJ.includes(ZJ)) throw new Error(`Invalid port offset "${JJ}". Must be one of: ${FJ.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+               if (!LX.includes(RX)) throw new Error(`Invalid port offset "${XX}". Must be one of: ${LX.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 457. `bundles/bloxd.io/main.js` (Changed code · before: `L13222` → after: `L13222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13222) · [Before (L13222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13222)

```diff
-             const ZJ = WJ() ? RJ : CJ;
+             const RX = AX() ? PX : GX;
```

#### 458. `bundles/bloxd.io/main.js` (Changed code · before: `L13234` → after: `L13234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13234) · [Before (L13234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13234)

```diff
-         }, , , , (JJ, ZJ, cJ) => {
+         }, , (XX, RX, CX) => {
```

#### 459. `bundles/bloxd.io/main.js` (Changed code · before: `L13236-L13237` → after: `L13236-L13237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13236-L13237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13236-L13237) · [Before (L13236-L13237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13236-L13237)

```diff
-             b: () => sJ,
-             e: () => eJ
+             c: () => aX,
+             d: () => fX
```

#### 460. `bundles/bloxd.io/main.js` (Changed code · before: `L13241` → after: `L13241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13241) · [Before (L13241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13241)

```diff
-         }, , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , , , (XX, RX, CX) => {
```

#### 461. `bundles/bloxd.io/main.js` (Changed code · before: `L13243` → after: `L13243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13243) · [Before (L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13243)

```diff
-             "./localConfigValues.ts.clientRelease": 229
+             "./localConfigValues.ts.clientRelease": 243
```

#### 462. `bundles/bloxd.io/main.js` (Changed code · before: `L13260-L13262` → after: `L13260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13260) · [Before (L13260-L13262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13260-L13262)

```diff
-           }, sJ.resolve = nJ, JJ.exports = sJ, sJ.id = 223
-         }, , , , , , (JJ, ZJ, cJ) => {
-           JJ.exports = cJ.p + "static/media/localConfigValues.ts.3f6ee800434514cb12b7.clientRelease"
+           }, aX.resolve = nX, XX.exports = aX, aX.id = 236
```

#### 463. `bundles/bloxd.io/main.js` (Changed code · before: `L13271` → after: `L13271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13271) · [Before (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13271)

```diff
-           var eJ = cJ(239),
+           var fX = CX(250),
```

#### 464. `bundles/bloxd.io/main.js` (Changed code · before: `L13273` → after: `L13273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13273) · [Before (L13273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13273)

```diff
-             nJ = cJ(247),
+             nX = CX(254),
```

#### 465. `bundles/bloxd.io/main.js` (Changed code · before: `L13275` → after: `L13275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13275) · [Before (L13275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13275)

```diff
-             PJ = cJ(252),
+             oX = CX(261),
```

#### 466. `bundles/bloxd.io/main.js` (Changed code · before: `L13277` → after: `L13277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13277) · [Before (L13277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13277)

```diff
-             FJ = cJ(259);
+             LX = CX(266);
```

#### 467. `bundles/bloxd.io/main.js` (Changed code · before: `L13381` → after: `L13381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13381) · [Before (L13381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13381)

```diff
-             return void 0 === cJ && (cJ = SJ(ZJ), null === cJ && console.error(`LocationDetection: "${ZJ}" (listed for ${JJ}) is not a timezone this browser recognises`), CJ.set(ZJ, cJ)), cJ
+             return void 0 === CX && (CX = hX(RX), null === CX && console.error(`LocationDetection: "${RX}" (listed for ${XX}) is not a timezone this browser recognises`), GX.set(RX, CX)), CX
```

#### 468. `bundles/bloxd.io/main.js` (Changed code · before: `L13386` → after: `L13386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13386) · [Before (L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13386)

```diff
-             return (null !== (cJ = RJ[JJ]) && void 0 !== cJ ? cJ : []).some((cJ => tJ(JJ, cJ) === ZJ))
+             return (null !== (CX = PX[XX]) && void 0 !== CX ? CX : []).some((CX => NX(XX, CX) === RX))
```

#### 469. `bundles/bloxd.io/main.js` (Changed code · before: `L13396` → after: `L13396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13396) · [Before (L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13396)

```diff
-               return (null !== (ZJ = RJ[JJ]) && void 0 !== ZJ ? ZJ : []).map((ZJ => ({
+               return (null !== (RX = PX[XX]) && void 0 !== RX ? RX : []).map((RX => ({
```

#### 470. `bundles/bloxd.io/main.js` (Changed code · before: `L13405` → after: `L13405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13405) · [Before (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13405)

```diff
-               cJ < ZJ.length && (0, FJ.d)(eJ)
+               CX < RX.length && (0, LX.c)(fX)
```

#### 471. `bundles/bloxd.io/main.js` (Changed code · before: `L13407` → after: `L13407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13407) · [Before (L13407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13407)

```diff
-             (0, FJ.d)(eJ)
+             (0, LX.c)(fX)
```

#### 472. `bundles/bloxd.io/main.js` (Changed code · before: `L13420` → after: `L13420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13420) · [Before (L13420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13420)

```diff
-         }, , , function(JJ) {
+         }, , , , function(XX) {
```

#### 473. `bundles/bloxd.io/main.js` (Changed code · before: `L13450` → after: `L13450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13450) · [Before (L13450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13450)

```diff
-                 return !eJ || eJ.length >= ZJ ? JJ : "" + Array(ZJ + 1 - eJ.length).join(cJ) + JJ
+                 return !fX || fX.length >= RX ? XX : "" + Array(RX + 1 - fX.length).join(CX) + XX
```

#### 474. `bundles/bloxd.io/main.js` (Changed code · before: `L13467` → after: `L13467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13467) · [Before (L13467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13467)

```diff
-                   return +(-(eJ + (cJ - sJ) / (nJ ? sJ - WJ : WJ - sJ)) || 0)
+                   return +(-(fX + (CX - aX) / (nX ? aX - AX : AX - aX)) || 0)
```

#### 475. `bundles/bloxd.io/main.js` (Changed code · before: `L13513` → after: `L13513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13513) · [Before (L13513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13513)

```diff
-                 var cJ = "object" == typeof ZJ ? ZJ : {};
+                 var CX = "object" == typeof RX ? RX : {};
```

#### 476. `bundles/bloxd.io/main.js` (Changed code · before: `L13573` → after: `L13573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13573) · [Before (L13573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13573)

```diff
-                       return eJ ? sJ : sJ.endOf(PJ)
+                       return fX ? aX : aX.endOf(oX)
```

#### 477. `bundles/bloxd.io/main.js` (Changed code · before: `L13583` → after: `L13583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13583) · [Before (L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13583)

```diff
-                     case hJ:
+                     case dX:
```

#### 478. `bundles/bloxd.io/main.js` (Changed code · before: `L13585` → after: `L13585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13585) · [Before (L13585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13585)

```diff
-                     case FJ:
+                     case LX:
```

#### 479. `bundles/bloxd.io/main.js` (Changed code · before: `L13587` → after: `L13587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13587) · [Before (L13587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13587)

```diff
-                     case xJ:
+                     case iX:
```

#### 480. `bundles/bloxd.io/main.js` (Changed code · before: `L13590-L13592` → after: `L13590-L13592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13590-L13592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13590-L13592) · [Before (L13590-L13592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13590-L13592)

```diff
-                       return RJ(eJ ? pJ - IJ : pJ + (6 - IJ), gJ);
-                     case PJ:
-                     case SJ:
+                       return PX(fX ? bX - uX : bX + (6 - uX), eX);
+                     case oX:
+                     case hX:
```

#### 481. `bundles/bloxd.io/main.js` (Changed code · before: `L13594` → after: `L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13594) · [Before (L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13594)

```diff
-                     case WJ:
+                     case AX:
```

#### 482. `bundles/bloxd.io/main.js` (Changed code · before: `L13596` → after: `L13596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13596) · [Before (L13596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13596)

```diff
-                     case nJ:
+                     case nX:
```

#### 483. `bundles/bloxd.io/main.js` (Changed code · before: `L13598` → after: `L13598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13598) · [Before (L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13598)

```diff
-                     case sJ:
+                     case aX:
```

#### 484. `bundles/bloxd.io/main.js` (Changed code · before: `L13725` → after: `L13725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13725) · [Before (L13725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13725)

```diff
-                     case hJ:
+                     case dX:
```

#### 485. `bundles/bloxd.io/main.js` (Changed code · before: `L13728` → after: `L13728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13728) · [Before (L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13728)

```diff
-                     case FJ:
+                     case LX:
```

#### 486. `bundles/bloxd.io/main.js` (Changed code · before: `L13731` → after: `L13731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13731) · [Before (L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13731)

```diff
-                     case iJ:
+                     case cX:
```

#### 487. `bundles/bloxd.io/main.js` (Changed code · before: `L13734` → after: `L13734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13734) · [Before (L13734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13734)

```diff
-                     case xJ:
+                     case iX:
```

#### 488. `bundles/bloxd.io/main.js` (Changed code · before: `L13737` → after: `L13737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13737) · [Before (L13737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13737)

```diff
-                     case PJ:
+                     case oX:
```

#### 489. `bundles/bloxd.io/main.js` (Changed code · before: `L13740` → after: `L13740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13740) · [Before (L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13740)

```diff
-                     case WJ:
+                     case AX:
```

#### 490. `bundles/bloxd.io/main.js` (Changed code · before: `L13743` → after: `L13743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13743) · [Before (L13743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13743)

```diff
-                     case nJ:
+                     case nX:
```

#### 491. `bundles/bloxd.io/main.js` (Changed code · before: `L13746` → after: `L13746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13746) · [Before (L13746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13746)

```diff
-                     case sJ:
+                     case aX:
```

#### 492. `bundles/bloxd.io/main.js` (Changed code · before: `L13752` → after: `L13752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13752) · [Before (L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13752)

```diff
-                   return RJ ? CJ : EJ.a(CJ)
+                   return PX ? GX : ZX.a(GX)
```

#### 493. `bundles/bloxd.io/main.js` (Changed code · before: `L13794` → after: `L13794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13794) · [Before (L13794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13794)

```diff
-         }, , , , , , , , function(JJ) {
+         }, , , , function(XX) {
```

#### 494. `bundles/bloxd.io/main.js` (Changed code · before: `L13841` → after: `L13841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13841) · [Before (L13841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13841)

```diff
-                     return 0 === WJ ? 0 : "+" === nJ ? WJ : -WJ
+                     return 0 === AX ? 0 : "+" === nX ? AX : -AX
```

#### 495. `bundles/bloxd.io/main.js` (Changed code · before: `L13843` → after: `L13843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13843) · [Before (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13843)

```diff
-                 var WJ = Math.abs(eJ) <= 16 ? 60 * eJ : eJ,
+                 var AX = Math.abs(fX) <= 16 ? 60 * fX : fX,
```

#### 496. `bundles/bloxd.io/main.js` (Changed code · before: `L13879` → after: `L13879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13879) · [Before (L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13879)

```diff
-         }, , , , , function(JJ) {
+         }, , , , , , , function(XX) {
```

#### 497. `bundles/bloxd.io/main.js` (Changed code · before: `L13985` → after: `L13985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13985) · [Before (L13985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13985)

```diff
-         }, , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , (XX, RX, CX) => {
```

#### 498. `bundles/bloxd.io/main.js` (Changed code · before: `L13987` → after: `L13987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13987) · [Before (L13987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13987)

```diff
-             d: () => sJ
+             c: () => aX
```

#### 499. `bundles/bloxd.io/main.js` (Changed code · before: `L13998` → after: `L13998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L13998) · [Before (L13998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L13998)

```diff
-                 nJ = null !== (ZJ = sJ.nativeRequestIdleCallback) && void 0 !== ZJ ? ZJ : sJ.requestIdleCallback,
+                 nX = null !== (RX = aX.nativeRequestIdleCallback) && void 0 !== RX ? RX : aX.requestIdleCallback,
```

#### 500. `bundles/bloxd.io/main.js` (Changed code · before: `L14015` → after: `L14015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14015) · [Before (L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14015)

```diff
-         }, , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , (XX, RX, CX) => {
```

#### 501. `bundles/bloxd.io/main.js` (Changed code · before: `L14017-L14018` → after: `L14017-L14018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14017-L14018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14017-L14018) · [Before (L14017-L14018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14017-L14018)

```diff
-             c: () => iJ,
-             d: () => SJ,
+             e: () => cX,
+             g: () => hX,
```

#### 502. `bundles/bloxd.io/main.js` (Changed code · before: `L14021-L14025` → after: `L14021-L14025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14021-L14025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14021-L14025) · [Before (L14021-L14025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14021-L14025)

```diff
-           var eJ = cJ(274),
-             sJ = cJ(280),
-             nJ = cJ(80),
-             WJ = cJ(286),
-             PJ = cJ(110);
+           var fX = CX(281),
+             aX = CX(289),
+             nX = CX(104),
+             AX = CX(296),
+             oX = CX(139);
```

#### 503. `bundles/bloxd.io/main.js` (Changed code · before: `L14030` → after: `L14030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14030) · [Before (L14030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14030)

```diff
-             if ((0, WJ.f)()) return !1;
+             if ((0, AX.h)()) return !1;
```

#### 504. `bundles/bloxd.io/main.js` (Changed code · before: `L14033-L14034` → after: `L14033-L14034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14033-L14034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14033-L14034) · [Before (L14033-L14034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14033-L14034)

```diff
-             const FJ = null !== (JJ = null !== (ZJ = null === (cJ = (0, PJ.o)()) || void 0 === cJ ? void 0 : cJ.renderer) && void 0 !== ZJ ? ZJ : null === (sJ = (0, PJ.D)()) || void 0 === sJ ? void 0 : sJ.renderer) && void 0 !== JJ ? JJ : "";
-             return RJ((0, eJ.l)(FJ).family)
+             const LX = null !== (XX = null !== (RX = null === (CX = (0, oX.r)()) || void 0 === CX ? void 0 : CX.renderer) && void 0 !== RX ? RX : null === (aX = (0, oX.C)()) || void 0 === aX ? void 0 : aX.renderer) && void 0 !== XX ? XX : "";
+             return PX((0, fX.j)(LX).family)
```

#### 505. `bundles/bloxd.io/main.js` (Changed code · before: `L14038` → after: `L14038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14038) · [Before (L14038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14038)

```diff
-             return !(0, WJ.f)() && hJ(JJ)
+             return !(0, AX.h)() && dX(XX)
```

#### 506. `bundles/bloxd.io/main.js` (Changed code · before: `L14044` → after: `L14044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14044) · [Before (L14044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14044)

```diff
-             const ZJ = (0, sJ.h)(JJ.vendor, JJ.architecture);
+             const RX = (0, aX.c)(XX.vendor, XX.architecture);
```

#### 507. `bundles/bloxd.io/main.js` (Changed code · before: `L14055` → after: `L14055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14055) · [Before (L14055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14055)

```diff
-         }, , , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , , (XX, RX, CX) => {
```

#### 508. `bundles/bloxd.io/main.js` (Changed code · before: `L14057-L14058` → after: `L14057-L14060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14057-L14060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14057-L14060) · [Before (L14057-L14058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14057-L14058)

```diff
-             e: () => pJ,
-             i: () => xJ,
+             c: () => bX,
+             d: () => iX,
+             h: () => PX,
+             j: () => dX,
```

#### 509. `bundles/bloxd.io/main.js` (Changed code · before: `L14060-L14062` → after: `L14062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14062) · [Before (L14060-L14062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14060-L14062)

```diff
-             l: () => hJ,
-             p: () => iJ,
-             q: () => CJ
+             l: () => GX
```

#### 510. `bundles/bloxd.io/main.js` (Changed code · before: `L14064-L14065` → after: `L14064-L14065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14064-L14065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14064-L14065) · [Before (L14064-L14065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14064-L14065)

```diff
-           var eJ = cJ(80),
-             sJ = cJ(110);
+           var fX = CX(104),
+             aX = CX(139);
```

#### 511. `bundles/bloxd.io/main.js` (Changed code · before: `L14070` → after: `L14070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14070) · [Before (L14070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14070)

```diff
-                 return "intel" === ZJ ? `windows_intel_${cJ()}` : "nvidia" === ZJ || "amd" === ZJ ? `windows_${ZJ}` : "other";
+                 return "intel" === RX ? `windows_intel_${CX()}` : "nvidia" === RX || "amd" === RX ? `windows_${RX}` : "other";
```

#### 512. `bundles/bloxd.io/main.js` (Changed code · before: `L14076` → after: `L14076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14076) · [Before (L14076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14076)

```diff
-                 return "qualcomm" === ZJ || "arm" === ZJ ? `android_${ZJ}` : "android_other";
+                 return "qualcomm" === RX || "arm" === RX ? `android_${RX}` : "android_other";
```

#### 513. `bundles/bloxd.io/main.js` (Changed code · before: `L14172` → after: `L14172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14172) · [Before (L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14172)

```diff
-               const ZJ = (0, sJ.D)();
+               const RX = (0, aX.C)();
```

#### 514. `bundles/bloxd.io/main.js` (Changed code · before: `L14174` → after: `L14174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14174) · [Before (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14174)

```diff
-             }(), null !== (JJ = SJ) && void 0 !== JJ ? JJ : "other"
+             }(), null !== (XX = hX) && void 0 !== XX ? XX : "other"
```

#### 515. `bundles/bloxd.io/main.js` (Changed code · before: `L14180` → after: `L14180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14180) · [Before (L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14180)

```diff
-               cJ = (0, sJ.y)();
+               CX = (0, aX.x)();
```

#### 516. `bundles/bloxd.io/main.js` (Changed code · before: `L14182` → after: `L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14182) · [Before (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14182)

```diff
-               const JJ = null === cJ ? (0, sJ.C)() : cJ;
+               const XX = null === CX ? (0, aX.y)() : CX;
```

#### 517. `bundles/bloxd.io/main.js` (Changed code · before: `L14201` → after: `L14201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14201) · [Before (L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14201)

```diff
-         }, , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , , (XX, RX, CX) => {
```

#### 518. `bundles/bloxd.io/main.js` (Changed code · before: `L14205-L14209` → after: `L14208-L14209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14208-L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14208-L14209) · [Before (L14205-L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14205-L14209)

```diff
-             k: () => qJ,
-             l: () => HJ,
-             p: () => IJ,
-             r: () => LJ,
-             u: () => AJ
+             j: () => SX,
+             k: () => zX
```

#### 519. `bundles/bloxd.io/main.js` (Changed code · before: `L14211-L14216` → after: `L14211-L14216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14211-L14216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14211-L14216) · [Before (L14211-L14216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14211-L14216)

```diff
-           var eJ = cJ(160),
-             sJ = cJ(80),
-             nJ = cJ(110),
-             WJ = cJ(155),
-             PJ = cJ(31),
-             xJ = cJ(274);
+           var fX = CX(195),
+             aX = CX(104),
+             nX = CX(139),
+             AX = CX(188),
+             oX = CX(34),
+             iX = CX(281);
```

#### 520. `bundles/bloxd.io/main.js` (Changed code · before: `L14328-L14329` → after: `L14328-L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14328-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14328-L14329) · [Before (L14328-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14328-L14329)

```diff
-             if ((0, WJ.e)(ZJ)) return "unknown";
-             if ((0, WJ.i)(ZJ)) return "other";
+             if ((0, AX.h)(RX)) return "unknown";
+             if ((0, AX.j)(RX)) return "other";
```

#### 521. `bundles/bloxd.io/main.js` (Changed code · before: `L14332` → after: `L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14332) · [Before (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14332)

```diff
-             if (/\b(mali|immortalis)\b/.test(nJ)) return null !== (PJ = pJ(FJ, nJ)) && void 0 !== PJ ? PJ : "other_arm";
+             if (/\b(mali|immortalis)\b/.test(nX)) return null !== (oX = bX(LX, nX)) && void 0 !== oX ? oX : "other_arm";
```

#### 522. `bundles/bloxd.io/main.js` (Changed code · before: `L14335` → after: `L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14335) · [Before (L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14335)

```diff
-             if (gJ) return null !== (qJ = iJ[gJ[1]]) && void 0 !== qJ ? qJ : "other_qualcomm";
+             if (eX) return null !== (QX = cX[eX[1]]) && void 0 !== QX ? QX : "other_qualcomm";
```

#### 523. `bundles/bloxd.io/main.js` (Changed code · before: `L14339-L14340` → after: `L14339-L14340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14339-L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14339-L14340) · [Before (L14339-L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14339-L14340)

```diff
-             const jJ = null !== (cJ = pJ(CJ, nJ)) && void 0 !== cJ ? cJ : (0, sJ.normaliseGpuVendor)(JJ),
-               IJ = xJ.i.test(nJ) ? void 0 : function(JJ, ZJ) {
+             const TX = null !== (CX = bX(GX, nX)) && void 0 !== CX ? CX : (0, aX.normaliseGpuVendor)(XX),
+               uX = iX.d.test(nX) ? void 0 : function(XX, RX) {
```

#### 524. `bundles/bloxd.io/main.js` (Changed code · before: `L14343` → after: `L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14343) · [Before (L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14343)

```diff
-                     return (0, xJ.l)(ZJ).family;
+                     return (0, iX.j)(RX).family;
```

#### 525. `bundles/bloxd.io/main.js` (Changed code · before: `L14346` → after: `L14346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14346) · [Before (L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14346)

```diff
-                     const JJ = (0, xJ.p)(ZJ);
+                     const XX = (0, iX.k)(RX);
```

#### 526. `bundles/bloxd.io/main.js` (Changed code · before: `L14360` → after: `L14360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14360) · [Before (L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14360)

```diff
-             return null !== (eJ = null !== IJ && void 0 !== IJ ? IJ : tJ[jJ]) && void 0 !== eJ ? eJ : "other"
+             return null !== (fX = null !== uX && void 0 !== uX ? uX : NX[TX]) && void 0 !== fX ? fX : "other"
```

#### 527. `bundles/bloxd.io/main.js` (Changed code · before: `L14367` → after: `L14367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14367) · [Before (L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14367)

```diff
-             return null !== (cJ = null !== (eJ = null === (nJ = gJ[WJ]) || void 0 === nJ ? void 0 : nJ[PJ]) && void 0 !== eJ ? eJ : tJ[WJ]) && void 0 !== cJ ? cJ : "other"
+             return null !== (CX = null !== (fX = null === (nX = eX[AX]) || void 0 === nX ? void 0 : nX[oX]) && void 0 !== fX ? fX : NX[AX]) && void 0 !== CX ? CX : "other"
```

#### 528. `bundles/bloxd.io/main.js` (Changed code · before: `L14384` → after: `L14384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14384) · [Before (L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14384)

```diff
-             return null !== (JJ = eJ.p.find((JJ => JJ === ZJ && "_unloaded" !== JJ))) && void 0 !== JJ ? JJ : null
+             return null !== (XX = fX.l.find((XX => XX === RX && "_unloaded" !== XX))) && void 0 !== XX ? XX : null
```

#### 529. `bundles/bloxd.io/main.js` (Changed code · before: `L14390` → after: `L14390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14390) · [Before (L14390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14390)

```diff
-               const JJ = (0, nJ.o)();
+               const XX = (0, nX.r)();
```

#### 530. `bundles/bloxd.io/main.js` (Changed code · before: `L14392` → after: `L14392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14392) · [Before (L14392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14392)

```diff
-               const ZJ = (0, nJ.k)();
+               const RX = (0, nX.n)();
```

#### 531. `bundles/bloxd.io/main.js` (Changed code · before: `L14394` → after: `L14394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14394) · [Before (L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14394)

```diff
-               if ("" === ZJ.architecture || (0, nJ.g)()) {
+               if ("" === RX.architecture || (0, nX.k)()) {
```

#### 532. `bundles/bloxd.io/main.js` (Changed code · before: `L14405` → after: `L14405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14405) · [Before (L14405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14405)

```diff
-                 cJ = xJ.i.test(ZJ),
+                 CX = iX.d.test(RX),
```

#### 533. `bundles/bloxd.io/main.js` (Changed code · before: `L14411-L14416` → after: `L14411-L14416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14411-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14411-L14416) · [Before (L14411-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14411-L14416)

```diff
-                     WJ = null !== (ZJ = nJ[1]) && void 0 !== ZJ ? ZJ : nJ[0];
-                   return null !== (cJ = null === (eJ = /^vulkan [\d.]+ \((.*)\)$/i.exec(WJ)) || void 0 === eJ ? void 0 : eJ[1]) && void 0 !== cJ ? cJ : WJ.replace(/^angle metal renderer:\s*/i, "")
-                 }(ZJ.replace(xJ.i, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
-                 sJ = (0, xJ.p)(eJ),
-                 nJ = `${void 0===sJ?"":`:${sJ}`}${cJ?":similar":""}`;
-               return `${eJ.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-nJ.length)}${nJ}`
+                     AX = null !== (RX = nX[1]) && void 0 !== RX ? RX : nX[0];
+                   return null !== (CX = null === (fX = /^vulkan [\d.]+ \((.*)\)$/i.exec(AX)) || void 0 === fX ? void 0 : fX[1]) && void 0 !== CX ? CX : AX.replace(/^angle metal renderer:\s*/i, "")
+                 }(RX.replace(iX.d, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
+                 aX = (0, iX.k)(fX),
+                 nX = `${void 0===aX?"":`:${aX}`}${CX?":similar":""}`;
+               return `${fX.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-nX.length)}${nX}`
```

#### 534. `bundles/bloxd.io/main.js` (Changed code · before: `L14420` → after: `L14420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14420) · [Before (L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14420)

```diff
-               return `webgpu:${JJ(ZJ.vendor)}:${JJ(ZJ.architecture)}`.slice(0, 64)
+               return `webgpu:${XX(RX.vendor)}:${XX(RX.architecture)}`.slice(0, 64)
```

#### 535. `bundles/bloxd.io/main.js` (Changed code · before: `L14424` → after: `L14424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14424) · [Before (L14424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14424)

```diff
-         }, , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , (XX, RX, CX) => {
```

#### 536. `bundles/bloxd.io/main.js` (Changed code · before: `L14426-L14429` → after: `L14426-L14429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14426-L14429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14426-L14429) · [Before (L14426-L14429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14426-L14429)

```diff
-             d: () => jJ,
-             f: () => wJ,
-             i: () => CJ,
-             l: () => LJ
+             e: () => TX,
+             h: () => jX,
+             l: () => GX,
+             n: () => SX
```

#### 537. `bundles/bloxd.io/main.js` (Changed code · before: `L14431-L14436` → after: `L14431-L14436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14431-L14436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14431-L14436) · [Before (L14431-L14436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14431-L14436)

```diff
-           var eJ = cJ(323),
-             sJ = cJ(332),
-             nJ = cJ(289),
-             WJ = cJ(80),
-             PJ = cJ(304),
-             xJ = cJ(31);
+           var fX = CX(342),
+             aX = CX(347),
+             nX = CX(305),
+             AX = CX(104),
+             oX = CX(326),
+             iX = CX(34);
```

#### 538. `bundles/bloxd.io/main.js` (Changed code · before: `L14438` → after: `L14438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14438) · [Before (L14438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14438)

```diff
-             iJ = new Set(Object.values(eJ.b).flatMap((JJ => JJ.filter((JJ => {
+             cX = new Set(Object.values(fX.e).flatMap((XX => XX.filter((XX => {
```

#### 539. `bundles/bloxd.io/main.js` (Changed code · before: `L14440` → after: `L14440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14440) · [Before (L14440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14440)

```diff
-               return eJ.e.includes(ZJ)
+               return fX.g.includes(RX)
```

#### 540. `bundles/bloxd.io/main.js` (Changed code · before: `L14455` → after: `L14455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14455) · [Before (L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14455)

```diff
-             } = (0, PJ.i)();
+             } = (0, oX.f)();
```

#### 541. `bundles/bloxd.io/main.js` (Changed code · before: `L14457` → after: `L14457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14457) · [Before (L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14457)

```diff
-               return iJ.has((0, eJ.h)(JJ, ZJ, cJ))
+               return cX.has((0, fX.j)(XX, RX, CX))
```

#### 542. `bundles/bloxd.io/main.js` (Changed code · before: `L14472` → after: `L14472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14472) · [Before (L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14472)

```diff
-             return void 0 === gJ && (gJ = CJ() && "msaa_off" === nJ.e.ios_lowmem_msaa_v1), gJ
+             return void 0 === eX && (eX = GX() && "msaa_off" === nX.d.ios_lowmem_msaa_v1), eX
```

#### 543. `bundles/bloxd.io/main.js` (Changed code · before: `L14477` → after: `L14477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14477) · [Before (L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14477)

```diff
-             return !!SJ && (null !== (JJ = qJ()) && void 0 !== JJ ? JJ : IJ() && (null !== (ZJ = pJ) && void 0 !== ZJ ? ZJ : function() {
+             return !!hX && (null !== (XX = QX()) && void 0 !== XX ? XX : uX() && (null !== (RX = bX) && void 0 !== RX ? RX : function() {
```

#### 544. `bundles/bloxd.io/main.js` (Changed code · before: `L14484` → after: `L14484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14484) · [Before (L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14484)

```diff
-             null === qJ() && IJ() && JJ(sJ.j).then((JJ => {
+             null === QX() && uX() && XX(aX.l).then((XX => {
```

#### 545. `bundles/bloxd.io/main.js` (Changed code · before: `L14488` → after: `L14488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14488) · [Before (L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14488)

```diff
-         }, , , (JJ, ZJ, cJ) => {
+         }, , , , , , , , , (XX, RX, CX) => {
```

#### 546. `bundles/bloxd.io/main.js` (Changed code · before: `L14490-L14491` → after: `L14490-L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14490-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14490-L14491) · [Before (L14490-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14490-L14491)

```diff
-             e: () => PJ,
-             f: () => RJ,
+             d: () => oX,
+             g: () => PX,
```

#### 547. `bundles/bloxd.io/main.js` (Changed code · before: `L14493-L14494` → after: `L14493-L14494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14493-L14494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14493-L14494) · [Before (L14493-L14494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14493-L14494)

```diff
-             m: () => xJ,
-             q: () => hJ
+             l: () => iX,
+             m: () => dX
```

#### 548. `bundles/bloxd.io/main.js` (Changed code · before: `L14496-L14498` → after: `L14496-L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14496-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14496-L14498) · [Before (L14496-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14496-L14498)

```diff
-           var eJ = cJ(294),
-             sJ = cJ(31),
-             nJ = cJ(302);
+           var fX = CX(308),
+             aX = CX(34),
+             nX = CX(317);
```

#### 549. `bundles/bloxd.io/main.js` (Changed code · before: `L14502-L14503` → after: `L14502-L14503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14502-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14502-L14503) · [Before (L14502-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14502-L14503)

```diff
-               const cJ = nJ.M[JJ].bucketWeights;
-               return (0, eJ.c)(cJ, ZJ, JJ)
+               const CX = nX.F[XX].bucketWeights;
+               return (0, fX.b)(CX, RX, XX)
```

#### 550. `bundles/bloxd.io/main.js` (Changed code · before: `L14505` → after: `L14505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14505) · [Before (L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14505)

```diff
-               const ZJ = `ab_p_${JJ}`;
+               const RX = `ab_p_${XX}`;
```

#### 551. `bundles/bloxd.io/main.js` (Changed code · before: `L14510` → after: `L14510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14510) · [Before (L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14510)

```diff
-                 console.error(`Failed to parse user percentile for "${JJ}", defaulting to a random percentile:`, eJ)
+                 console.error(`Failed to parse user percentile for "${XX}", defaulting to a random percentile:`, fX)
```

#### 552. `bundles/bloxd.io/main.js` (Changed code · before: `L14517` → after: `L14517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14517) · [Before (L14517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14517)

```diff
-             for (const ZJ in nJ.M) JJ[ZJ] = WJ(ZJ);
+             for (const RX in nX.F) XX[RX] = AX(RX);
```

#### 553. `bundles/bloxd.io/main.js` (Changed code · before: `L14522` → after: `L14522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14522) · [Before (L14522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14522)

```diff
-             const ZJ = nJ.M[JJ].bucketWeights;
+             const RX = nX.F[XX].bucketWeights;
```

#### 554. `bundles/bloxd.io/main.js` (Changed code · before: `L14531` → after: `L14531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14531) · [Before (L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14531)

```diff
-             return `ab_exposed_${JJ}`
+             return `ab_exposed_${XX}`
```

#### 555. `bundles/bloxd.io/main.js` (Changed code · before: `L14546` → after: `L14546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14546) · [Before (L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14546)

```diff
-         }, , , , , (JJ, ZJ, cJ) => {
+         }, , , (XX, RX, CX) => {
```

#### 556. `bundles/bloxd.io/main.js` (Changed code · before: `L14553` → after: `L14553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14553) · [Before (L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14553)

```diff
-             throw new Error(`Failed to determine A/B testing bucket: test key=${cJ} user percentile=${ZJ} bucket weights=${JSON.stringify(JJ)}`)
+             throw new Error(`Failed to determine A/B testing bucket: test key=${CX} user percentile=${RX} bucket weights=${JSON.stringify(XX)}`)
```

#### 557. `bundles/bloxd.io/main.js` (Changed code · before: `L14556` → after: `L14556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14556) · [Before (L14556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14556)

```diff
-             c: () => eJ
+             b: () => fX
```

#### 558. `bundles/bloxd.io/main.js` (Changed code · before: `L14558` → after: `L14558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14558) · [Before (L14558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14558)

```diff
-         }, , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , , , (XX, RX, CX) => {
```

#### 559. `bundles/bloxd.io/main.js` (Changed code · before: `L14564-L14565` → after: `L14564-L14565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14564-L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14564-L14565) · [Before (L14564-L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14564-L14565)

```diff
-             E: () => xJ,
-             H: () => FJ,
+             D: () => aX,
+             F: () => eX,
```

#### 560. `bundles/bloxd.io/main.js` (Changed code · before: `L14573` → after: `L14573-L14574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14573-L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14573-L14574) · [Before (L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14573)

```diff
-             p: () => hJ,
+             q: () => PX,
+             r: () => AX,
```

#### 561. `bundles/bloxd.io/main.js` (Changed code · before: `L14694` → after: `L14694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14694) · [Before (L14694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14694)

```diff
-                 ccuAnalyticsOtherLabels: ["game_name_with_variation", "MF"],
+                 ccuAnalyticsOtherLabels: ["game_name_with_variation", "xL"],
```

#### 562. `bundles/bloxd.io/main.js` (Changed code · before: `L14765` → after: `L14765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14765) · [Before (L14765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14765)

```diff
-                 ccuAnalyticsOtherLabels: ["NF", "dF"]
+                 ccuAnalyticsOtherLabels: ["KL", "FL"]
```

#### 563. `bundles/bloxd.io/main.js` (Changed code · before: `L14785` → after: `L14785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14785) · [Before (L14785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14785)

```diff
-                 ccuAnalyticsOtherLabels: ["NF", "dF"]
+                 ccuAnalyticsOtherLabels: ["KL", "FL"]
```

#### 564. `bundles/bloxd.io/main.js` (Changed code · before: `L14805` → after: `L14805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14805) · [Before (L14805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14805)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["ML"],
```

#### 565. `bundles/bloxd.io/main.js` (Changed code · before: `L14837` → after: `L14837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14837) · [Before (L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14837)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["ML"],
```

#### 566. `bundles/bloxd.io/main.js` (Changed code · before: `L14858` → after: `L14858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14858) · [Before (L14858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14858)

```diff
-                 ccuAnalyticsOtherLabels: ["YF"]
+                 ccuAnalyticsOtherLabels: ["yL"]
```

#### 567. `bundles/bloxd.io/main.js` (Changed code · before: `L14878` → after: `L14878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14878) · [Before (L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14878)

```diff
-                 ccuAnalyticsOtherLabels: ["KF", "site_used"],
+                 ccuAnalyticsOtherLabels: ["mL", "site_used"],
```

#### 568. `bundles/bloxd.io/main.js` (Changed code · before: `L14899` → after: `L14899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14899) · [Before (L14899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14899)

```diff
-                 ccuAnalyticsOtherLabels: ["KF", "site_used"],
+                 ccuAnalyticsOtherLabels: ["mL", "site_used"],
```

#### 569. `bundles/bloxd.io/main.js` (Changed code · before: `L14990` → after: `L14990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L14990) · [Before (L14990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L14990)

```diff
-                 ccuAnalyticsOtherLabels: ["NF", "dF"],
+                 ccuAnalyticsOtherLabels: ["KL", "FL"],
```

#### 570. `bundles/bloxd.io/main.js` (Changed code · before: `L15011` → after: `L15011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15011) · [Before (L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15011)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "GF"],
+                 ccuAnalyticsOtherLabels: ["site_used", "ML"],
```

#### 571. `bundles/bloxd.io/main.js` (Changed code · before: `L15033` → after: `L15033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15033) · [Before (L15033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15033)

```diff
-                 ccuAnalyticsOtherLabels: ["Fi", "ii"],
+                 ccuAnalyticsOtherLabels: ["oc", "Lc"],
```

#### 572. `bundles/bloxd.io/main.js` (Changed code · before: `L15060` → after: `L15060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15060) · [Before (L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15060)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["ML"],
```

#### 573. `bundles/bloxd.io/main.js` (Changed code · before: `L15091` → after: `L15091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15091) · [Before (L15091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15091)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "GF"],
+                 ccuAnalyticsOtherLabels: ["site_used", "ML"],
```

#### 574. `bundles/bloxd.io/main.js` (Changed code · before: `L15113` → after: `L15113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15113) · [Before (L15113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15113)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "GF"],
+                 ccuAnalyticsOtherLabels: ["site_used", "ML"],
```

#### 575. `bundles/bloxd.io/main.js` (Changed code · before: `L15135` → after: `L15135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15135) · [Before (L15135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15135)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "GF"],
+                 ccuAnalyticsOtherLabels: ["site_used", "ML"],
```

#### 576. `bundles/bloxd.io/main.js` (Changed code · before: `L15157` → after: `L15157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15157) · [Before (L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15157)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "GF"],
+                 ccuAnalyticsOtherLabels: ["site_used", "ML"],
```

#### 577. `bundles/bloxd.io/main.js` (Changed code · before: `L15179` → after: `L15179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15179) · [Before (L15179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15179)

```diff
-                 ccuAnalyticsOtherLabels: ["Fi"],
+                 ccuAnalyticsOtherLabels: ["oc"],
```

#### 578. `bundles/bloxd.io/main.js` (Changed code · before: `L15206` → after: `L15206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15206) · [Before (L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15206)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["ML"],
```

#### 579. `bundles/bloxd.io/main.js` (Changed code · before: `L15249` → after: `L15249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15249) · [Before (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15249)

```diff
-                 ccuAnalyticsOtherLabels: ["Fi", "dF"],
+                 ccuAnalyticsOtherLabels: ["oc", "FL"],
```

#### 580. `bundles/bloxd.io/main.js` (Changed code · before: `L15297` → after: `L15297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15297) · [Before (L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15297)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["ML"],
```

#### 581. `bundles/bloxd.io/main.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15319) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15319)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "GF"],
+                 ccuAnalyticsOtherLabels: ["site_used", "ML"],
```

#### 582. `bundles/bloxd.io/main.js` (Changed code · before: `L15430` → after: `L15430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15430) · [Before (L15430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15430)

```diff
-                 ccuAnalyticsOtherLabels: ["Fi"],
+                 ccuAnalyticsOtherLabels: ["oc"],
```

#### 583. `bundles/bloxd.io/main.js` (Changed code · before: `L15510` → after: `L15510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15510) · [Before (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15510)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["ML"],
```

#### 584. `bundles/bloxd.io/main.js` (Changed code · before: `L15537` → after: `L15537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15537) · [Before (L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15537)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["ML"],
```

#### 585. `bundles/bloxd.io/main.js` (Changed code · before: `L15542` → after: `L15542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15542) · [Before (L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15542)

```diff
-         }, , (JJ, ZJ, cJ) => {
+         }, , , , , , , , , (XX, RX, CX) => {
```

#### 586. `bundles/bloxd.io/main.js` (Changed code · before: `L15544-L15546` → after: `L15544-L15546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15544-L15546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15544-L15546) · [Before (L15544-L15546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15544-L15546)

```diff
-             c: () => hJ,
-             e: () => iJ,
-             i: () => WJ
+             b: () => dX,
+             d: () => cX,
+             f: () => AX
```

#### 587. `bundles/bloxd.io/main.js` (Changed code · before: `L15548-L15550` → after: `L15548-L15550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15548-L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15548-L15550) · [Before (L15548-L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15548-L15550)

```diff
-           var eJ = cJ(323),
-             sJ = cJ(80),
-             nJ = cJ(308);
+           var fX = CX(342),
+             aX = CX(104),
+             nX = CX(331);
```

#### 588. `bundles/bloxd.io/main.js` (Changed code · before: `L15554` → after: `L15554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15554) · [Before (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15554)

```diff
-               ...(0, nJ.h)(),
+               ...(0, nX.g)(),
```

#### 589. `bundles/bloxd.io/main.js` (Changed code · before: `L15563` → after: `L15563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15563) · [Before (L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15563)

```diff
-             return Math.min(JJ.screenWidth, JJ.screenHeight) >= xJ ? JJ.hardwareConcurrency >= FJ ? "ipad_m" : "ipad" : PJ.has((0, eJ.h)(JJ.screenWidth, JJ.screenHeight, JJ.devicePixelRatio)) ? "iphone_6gb" : "iphone"
+             return Math.min(XX.screenWidth, XX.screenHeight) >= iX ? XX.hardwareConcurrency >= LX ? "ipad_m" : "ipad" : oX.has((0, fX.j)(XX.screenWidth, XX.screenHeight, XX.devicePixelRatio)) ? "iphone_6gb" : "iphone"
```

#### 590. `bundles/bloxd.io/main.js` (Changed code · before: `L15569` → after: `L15569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15569) · [Before (L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15569)

```diff
-         }, , , , (JJ, ZJ, cJ) => {
+         }, , , , , (XX, RX, CX) => {
```

#### 591. `bundles/bloxd.io/main.js` (Changed code · before: `L15571-L15573` → after: `L15571-L15573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15571-L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15571-L15573) · [Before (L15571-L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15571-L15573)

```diff
-             d: () => vJ,
-             h: () => nJ,
-             k: () => zJ,
+             c: () => BX,
+             g: () => nX,
+             i: () => VX,
```

#### 592. `bundles/bloxd.io/main.js` (Changed code · before: `L15575` → after: `L15575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15575) · [Before (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15575)

```diff
-             o: () => aJ
+             p: () => pX
```

#### 593. `bundles/bloxd.io/main.js` (Changed code · before: `L15577-L15578` → after: `L15577-L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15577-L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15577-L15578) · [Before (L15577-L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15577-L15578)

```diff
-           var eJ = cJ(80),
-             sJ = cJ(317);
+           var fX = CX(104),
+             aX = CX(333);
```

#### 594. `bundles/bloxd.io/main.js` (Changed code · before: `L15595` → after: `L15595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15595) · [Before (L15595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15595)

```diff
-               topLevel: !(0, sJ.f)()
+               topLevel: !(0, aX.d)()
```

#### 595. `bundles/bloxd.io/main.js` (Changed code · before: `L15644` → after: `L15644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15644) · [Before (L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15644)

```diff
-             return "windows" === JJ ? ZJ > 1 - FJ : "macos" !== JJ || (iJ(ZJ, 1) || iJ(ZJ, 2))
+             return "windows" === XX ? RX > 1 - LX : "macos" !== XX || (cX(RX, 1) || cX(RX, 2))
```

#### 596. `bundles/bloxd.io/main.js` (Changed code · before: `L15669` → after: `L15669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15669) · [Before (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15669)

```diff
-             const eJ = "windows" === cJ && JJ.outerWidth < JJ.availWidth ? CJ : 0,
+             const fX = "windows" === CX && XX.outerWidth < XX.availWidth ? GX : 0,
```

#### 597. `bundles/bloxd.io/main.js` (Changed code · before: `L15687` → after: `L15687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15687) · [Before (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15687)

```diff
-             return void 0 === PJ || 0 !== xJ.length && !xJ.includes(PJ) ? null !== (sJ = null !== (nJ = xJ.find((JJ => 1 === JJ || SJ(WJ / JJ)))) && void 0 !== nJ ? nJ : xJ[0]) && void 0 !== sJ ? sJ : 1 : PJ
+             return void 0 === oX || 0 !== iX.length && !iX.includes(oX) ? null !== (aX = null !== (nX = iX.find((XX => 1 === XX || hX(AX / XX)))) && void 0 !== nX ? nX : iX[0]) && void 0 !== aX ? aX : 1 : oX
```

#### 598. `bundles/bloxd.io/main.js` (Changed code · before: `L15741` → after: `L15741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15741) · [Before (L15741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15741)

```diff
-             return Math.min(ZJ.screenWidth, ZJ.screenHeight) * (null !== (JJ = vJ()) && void 0 !== JJ ? JJ : ZJ.devicePixelRatio / pJ(ZJ, WJ(), (0, eJ.getOperatingSystem)(), (0, eJ.isBlink)()))
+             return Math.min(RX.screenWidth, RX.screenHeight) * (null !== (XX = BX()) && void 0 !== XX ? XX : RX.devicePixelRatio / bX(RX, AX(), (0, fX.getOperatingSystem)(), (0, fX.isBlink)()))
```

#### 599. `bundles/bloxd.io/main.js` (Changed code · before: `L15743` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15743) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15743)

```diff
-         }, , , , , , , , , (JJ, ZJ, cJ) => {
+         }, , (XX, RX, CX) => {
```

#### 600. `bundles/bloxd.io/main.js` (Changed code · before: `L15761` → after: `L15761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15761) · [Before (L15761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15761)

```diff
-             f: () => sJ
+             d: () => aX
```

#### 601. `bundles/bloxd.io/main.js` (Changed code · before: `L15763` → after: `L15763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15763) · [Before (L15763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15763)

```diff
-         }, , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , , , (XX, RX, CX) => {
```

#### 602. `bundles/bloxd.io/main.js` (Changed code · before: `L15767` → after: `L15766-L15767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15766-L15767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15766-L15767) · [Before (L15767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15767)

```diff
-             h: () => nJ
+             g: () => aX,
+             j: () => nX
```

#### 603. `bundles/bloxd.io/main.js` (Changed code · before: `L15784` → after: `L15784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15784) · [Before (L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15784)

```diff
-             return `${Math.min(JJ,ZJ)}x${Math.max(JJ,ZJ)}@${cJ}`
+             return `${Math.min(XX,RX)}x${Math.max(XX,RX)}@${CX}`
```

#### 604. `bundles/bloxd.io/main.js` (Changed code · before: `L15786` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15786) · [Before (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15786)

```diff
-         }, , , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , (XX, RX, CX) => {
```

#### 605. `bundles/bloxd.io/main.js` (Changed code · before: `L15790-L15792` → after: `L15789-L15792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15789-L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15789-L15792) · [Before (L15790-L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15790-L15792)

```diff
-             h: () => nJ,
-             j: () => eJ,
-             k: () => PJ
+             f: () => AX,
+             i: () => nX,
+             l: () => fX,
+             p: () => oX
```

#### 606. `bundles/bloxd.io/main.js` (Changed code · before: `L15799` → after: `L15799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15799) · [Before (L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15799)

```diff
-         }, , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , , (XX, RX, CX) => {
```

#### 607. `bundles/bloxd.io/main.js` (Changed code · before: `L15801` → after: `L15801-L15803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15801-L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15801-L15803) · [Before (L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15801)

```diff
-             e: () => FJ,
+             b: () => LX,
+             f: () => QX,
+             g: () => NX,
```

#### 608. `bundles/bloxd.io/main.js` (Changed code · before: `L15803-L15805` → after: `L15805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15805) · [Before (L15803-L15805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15803-L15805)

```diff
-             m: () => tJ,
-             n: () => gJ,
-             p: () => jJ
+             j: () => TX
```

#### 609. `bundles/bloxd.io/main.js` (Changed code · before: `L15807-L15809` → after: `L15807-L15809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15807-L15809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15807-L15809) · [Before (L15807-L15809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15807-L15809)

```diff
-           var eJ = cJ(179),
-             sJ = cJ(80),
-             nJ = cJ(31);
+           var fX = CX(206),
+             aX = CX(104),
+             nX = CX(34);
```

#### 610. `bundles/bloxd.io/main.js` (Changed code · before: `L15814` → after: `L15814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15814) · [Before (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15814)

```diff
-             iJ = `const kept = []\ntry {\n\twhile (kept.length < ${eJ.o}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
+             cX = `const kept = []\ntry {\n\twhile (kept.length < ${fX.q}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
```

#### 611. `bundles/bloxd.io/main.js` (Changed code · before: `L15837` → after: `L15837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15837) · [Before (L15837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15837)

```diff
-                   null === (ZJ = SJ) || void 0 === ZJ || ZJ("number" === typeof JJ.data ? Math.min(JJ.data, eJ.o) : 0)
+                   null === (RX = hX) || void 0 === RX || RX("number" === typeof XX.data ? Math.min(XX.data, fX.q) : 0)
```

#### 612. `bundles/bloxd.io/main.js` (Changed code · before: `L15867` → after: `L15867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15867) · [Before (L15867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15867)

```diff
-         }, , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , (XX, RX, CX) => {
```

#### 613. `bundles/bloxd.io/main.js` (Changed code · before: `L15869` → after: `L15869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15869) · [Before (L15869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15869)

```diff
-             b: () => sJ,
+             c: () => aX,
```

#### 614. `bundles/bloxd.io/main.js` (Changed code · before: `L15872` → after: `L15872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15872) · [Before (L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15872)

```diff
-           var eJ = cJ(31);
+           var fX = CX(34);
```

#### 615. `bundles/bloxd.io/main.js` (Changed code · before: `L15884-L15886` → after: `L15883-L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15883-L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15883-L15884) · [Before (L15884-L15886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15884-L15886)

```diff
-             I: () => HJ,
-             L: () => kJ,
-             O: () => QJ,
+             b: () => ZX,
+             d: () => dX,
```

#### 616. `bundles/bloxd.io/main.js` (Changed code · before: `L15891-L15894` → after: `L15891-L15894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15891-L15894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15891-L15894) · [Before (L15891-L15894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15891-L15894)

```diff
-             q: () => AJ,
-             s: () => zJ,
-             w: () => YJ,
-             z: () => tJ
+             p: () => WX,
+             t: () => yX,
+             u: () => UX,
+             y: () => SX
```

#### 617. `bundles/bloxd.io/main.js` (Changed code · before: `L15896-L15897` → after: `L15896-L15899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15896-L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15896-L15899) · [Before (L15896-L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15896-L15897)

```diff
-           var eJ, sJ = cJ(365),
-             nJ = cJ(375),
+           var fX, aX = CX(381),
+             nX = CX(393),
+             AX = CX(395),
+             oX = CX(104),
```

#### 618. `bundles/bloxd.io/main.js` (Changed code · before: `L15899-L15902` → after: `L15901-L15902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15901-L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15901-L15902) · [Before (L15899-L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15899-L15902)

```diff
-             PJ = cJ(80),
-             xJ = cJ(360),
-             FJ = cJ(31),
-             iJ = cJ(101);
+             LX = CX(34),
+             cX = CX(127);
```

#### 619. `bundles/bloxd.io/main.js` (Changed code · before: `L15908` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15908) · [Before (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15908)

```diff
-             return `${(0,PJ.getBrowserName)()} ${String((0,PJ.getBrowserVersion)()).split(".")[0]}`
+             return `${(0,oX.getBrowserName)()} ${String((0,oX.getBrowserVersion)()).split(".")[0]}`
```

#### 620. `bundles/bloxd.io/main.js` (Changed code · before: `L15912` → after: `L15912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15912) · [Before (L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15912)

```diff
-             let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FJ.k.getItem(sJ.oc);
+             let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LX.k.getItem(aX.vc);
```

#### 621. `bundles/bloxd.io/main.js` (Changed code · before: `L15919` → after: `L15919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15919) · [Before (L15919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15919)

```diff
-                 }, FJ.k.setItem(sJ.oc, ZJ)), Date.now() - ZJ.at < nJ.g) return ZJ
+                 }, LX.k.setItem(aX.vc, RX)), Date.now() - RX.at < nX.e) return RX
```

#### 622. `bundles/bloxd.io/main.js` (Changed code · before: `L15921` → after: `L15921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15921) · [Before (L15921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15921)

```diff
-             return FJ.k.removeItem(sJ.oc), pJ(["hidden", "visible"]), null
+             return LX.k.removeItem(aX.vc), bX(["hidden", "visible"]), null
```

#### 623. `bundles/bloxd.io/main.js` (Changed code · before: `L15926` → after: `L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15926) · [Before (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15926)

```diff
-             const sJ = null !== (cJ = FJ.k.getItem(SJ)) && void 0 !== cJ ? cJ : {};
+             const aX = null !== (CX = LX.k.getItem(hX)) && void 0 !== CX ? CX : {};
```

#### 624. `bundles/bloxd.io/main.js` (Changed code · before: `L15929` → after: `L15929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15929) · [Before (L15929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15929)

```diff
-               [JJ]: (null !== (eJ = sJ[JJ]) && void 0 !== eJ ? eJ : 0) + ZJ
+               [XX]: (null !== (fX = aX[XX]) && void 0 !== fX ? fX : 0) + RX
```

#### 625. `bundles/bloxd.io/main.js` (Changed code · before: `L15935` → after: `L15935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15935) · [Before (L15935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15935)

```diff
-             const cJ = null !== (ZJ = FJ.k.getItem(SJ)) && void 0 !== ZJ ? ZJ : {},
+             const CX = null !== (RX = LX.k.getItem(hX)) && void 0 !== RX ? RX : {},
```

#### 626. `bundles/bloxd.io/main.js` (Changed code · before: `L15943` → after: `L15943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15943) · [Before (L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15943)

```diff
-             return null !== (ZJ = JJ.holdStep) && void 0 !== ZJ ? ZJ : 1
+             return null !== (RX = XX.holdStep) && void 0 !== RX ? RX : 1
```

#### 627. `bundles/bloxd.io/main.js` (Changed code · before: `L15947` → after: `L15947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15947) · [Before (L15947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15947)

```diff
-             return "ios" === (0, PJ.getOperatingSystem)() ? ZJ - JJ.at < nJ.g : ZJ - JJ.at < nJ.i[qJ(JJ) - 1]
+             return "ios" === (0, oX.getOperatingSystem)() ? RX - XX.at < nX.e : RX - XX.at < nX.h[QX(XX) - 1]
```

#### 628. `bundles/bloxd.io/main.js` (Changed code · before: `L15949` → after: `L15949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15949) · [Before (L15949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15949)

```diff
-           const IJ = FJ.k.getItem(sJ.oc),
+           const uX = LX.k.getItem(aX.vc),
```

#### 629. `bundles/bloxd.io/main.js` (Changed code · before: `L15951` → after: `L15951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15951) · [Before (L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15951)

```diff
-             LJ = null === wJ ? "none" : null !== (eJ = wJ.firstPage) && void 0 !== eJ ? eJ : "visible";
+             SX = null === jX ? "none" : null !== (fX = jX.firstPage) && void 0 !== fX ? fX : "visible";
```

#### 630. `bundles/bloxd.io/main.js` (Changed code · before: `L15964` → after: `L15964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15964) · [Before (L15964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15964)

```diff
-             const eJ = FJ.k.setItem(sJ.oc, function(JJ, ZJ, cJ) {
+             const fX = LX.k.setItem(aX.vc, function(XX, RX, CX) {
```

#### 631. `bundles/bloxd.io/main.js` (Changed code · before: `L15968` → after: `L15968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15968) · [Before (L15968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15968)

```diff
-               const FJ = null !== JJ && cJ - JJ.at < WJ.j ? (null !== (eJ = JJ.losses) && void 0 !== eJ ? eJ : 1) + 1 : 1,
+               const LX = null !== XX && CX - XX.at < AX.k ? (null !== (fX = XX.losses) && void 0 !== fX ? fX : 1) + 1 : 1,
```

#### 632. `bundles/bloxd.io/main.js` (Changed code · before: `L15971` → after: `L15971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15971) · [Before (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15971)

```diff
-                 SJ = PJ ? nJ.i.length : hJ ? iJ : Math.min(iJ + 1, nJ.i.length);
+                 hX = oX ? nX.h.length : dX ? cX : Math.min(cX + 1, nX.h.length);
```

#### 633. `bundles/bloxd.io/main.js` (Changed code · before: `L15975` → after: `L15975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L15975) · [Before (L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L15975)

```diff
-                 firstPage: null === JJ ? ZJ : null !== (sJ = JJ.firstPage) && void 0 !== sJ ? sJ : "visible",
+                 firstPage: null === XX ? RX : null !== (aX = XX.firstPage) && void 0 !== aX ? aX : "visible",
```

#### 634. `bundles/bloxd.io/main.js` (Changed code · before: `L16012` → after: `L16012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16012) · [Before (L16012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16012)

```diff
-             return `${JJ.vendor}/${JJ.architecture}`
+             return `${XX.vendor}/${XX.architecture}`
```

#### 635. `bundles/bloxd.io/main.js` (Changed code · before: `L16021` → after: `L16021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16021) · [Before (L16021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16021)

```diff
-             const sJ = HJ.reloaded(ZJ, cJ) && "visible" === AJ((0, xJ.i)());
+             const aX = JX.reloaded(RX, CX) && "visible" === zX((0, iX.j)());
```

#### 636. `bundles/bloxd.io/main.js` (Changed code · before: `L16042` → after: `L16042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16042) · [Before (L16042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16042)

```diff
-             return null === JJ ? null : jJ(JJ, Date.now()) ? JJ : null
+             return null === XX ? null : TX(XX, Date.now()) ? XX : null
```

#### 637. `bundles/bloxd.io/main.js` (Changed code · before: `L16048` → after: `L16048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16048) · [Before (L16048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16048)

```diff
-             return null !== ZJ && ("ios" !== (0, PJ.getOperatingSystem)() || (null !== (JJ = ZJ.losses) && void 0 !== JJ ? JJ : 1) > 1)
+             return null !== RX && ("ios" !== (0, oX.getOperatingSystem)() || (null !== (XX = RX.losses) && void 0 !== XX ? XX : 1) > 1)
```

#### 638. `bundles/bloxd.io/main.js` (Changed code · before: `L16055` → after: `L16055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16055) · [Before (L16055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16055)

```diff
-               return [ZJ, null !== (cJ = JJ[ZJ]) && void 0 !== cJ ? cJ : null]
+               return [RX, null !== (CX = XX[RX]) && void 0 !== CX ? CX : null]
```

#### 639. `bundles/bloxd.io/main.js` (Changed code · before: `L16066` → after: `L16066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16066) · [Before (L16066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16066)

```diff
-               now: FJ.k.getItem(sJ.oc),
+               now: LX.k.getItem(aX.vc),
```

#### 640. `bundles/bloxd.io/main.js` (Changed code · before: `L16072` → after: `L16072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16072) · [Before (L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16072)

```diff
-             d: () => xJ,
+             e: () => iX,
```

#### 641. `bundles/bloxd.io/main.js` (Changed code · before: `L16074-L16075` → after: `L16074-L16075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16074-L16075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16074-L16075) · [Before (L16074-L16075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16074-L16075)

```diff
-             i: () => FJ,
-             j: () => WJ
+             j: () => LX,
+             n: () => AX
```

#### 642. `bundles/bloxd.io/main.js` (Changed code · before: `L16098` → after: `L16098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16098) · [Before (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16098)

```diff
-         }, , , , , (JJ, ZJ, cJ) => {
+         }, , , (XX, RX, CX) => {
```

#### 643. `bundles/bloxd.io/main.js` (Changed code · before: `L16105-L16107` → after: `L16105-L16107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16105-L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16105-L16107) · [Before (L16105-L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16105-L16107)

```diff
-             Eb: () => DJ,
-             Gb: () => sZ,
-             H: () => WJ,
+             F: () => AX,
+             Fb: () => UX,
+             G: () => uX,
```

#### 644. `bundles/bloxd.io/main.js` (Changed code · before: `L16114` → after: `L16114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16114) · [Before (L16114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16114)

```diff
-             P: () => wJ,
+             Pb: () => sX,
```

#### 645. `bundles/bloxd.io/main.js` (Changed code · before: `L16116-L16117` → after: `L16116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16116) · [Before (L16116-L16117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16116-L16117)

```diff
-             R: () => HJ,
-             Sb: () => sJ,
+             Qb: () => NX,
```

#### 646. `bundles/bloxd.io/main.js` (Changed code · before: `L16120-L16121` → after: `L16119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16119) · [Before (L16120-L16121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16120-L16121)

```diff
-             Vb: () => ZZ,
-             Y: () => LJ,
+             W: () => dX,
```

#### 647. `bundles/bloxd.io/main.js` (Changed code · before: `L16123` → after: `L16121-L16122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16121-L16122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16121-L16122) · [Before (L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16123)

```diff
-             b: () => rJ,
+             _: () => SX,
+             ac: () => PX,
```

#### 648. `bundles/bloxd.io/main.js` (Changed code · before: `L16126` → after: `L16125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16125) · [Before (L16126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16126)

```diff
-             db: () => iJ,
+             d: () => HX,
```

#### 649. `bundles/bloxd.io/main.js` (Changed code · before: `L16128` → after: `L16127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16127) · [Before (L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16128)

```diff
-             gb: () => bJ,
+             fb: () => cX,
```

#### 650. `bundles/bloxd.io/main.js` (Changed code · before: `L16130` → after: `L16129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16129) · [Before (L16130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16130)

```diff
-             h: () => OJ,
+             hc: () => MX,
```

#### 651. `bundles/bloxd.io/main.js` (Changed code · before: `L16132-L16133` → after: `L16131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16131) · [Before (L16132-L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16132-L16133)

```diff
-             ic: () => dJ,
-             jb: () => vJ,
+             ib: () => WX,
```

#### 652. `bundles/bloxd.io/main.js` (Changed code · before: `L16135-L16143` → after: `L16133-L16143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16133-L16143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16133-L16143) · [Before (L16135-L16143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16135-L16143)

```diff
-             m: () => lJ,
-             nb: () => pJ,
-             nc: () => XJ,
-             o: () => zJ,
-             ob: () => JZ,
-             oc: () => oJ,
-             r: () => YJ,
-             sb: () => gJ,
-             ub: () => MJ,
+             k: () => qX,
+             lc: () => fR,
+             mb: () => BX,
+             n: () => lX,
+             p: () => VX,
+             pb: () => bX,
+             pc: () => yX,
+             rc: () => tX,
+             s: () => mX,
+             tb: () => XR,
+             tc: () => gX,
```

#### 653. `bundles/bloxd.io/main.js` (Changed code · before: `L16146` → after: `L16146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16146) · [Before (L16146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16146)

```diff
-             xb: () => VJ,
+             vc: () => rX,
```

#### 654. `bundles/bloxd.io/main.js` (Changed code · before: `L16148` → after: `L16148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16148) · [Before (L16148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16148)

```diff
-             z: () => nZ
+             zb: () => kX
```

#### 655. `bundles/bloxd.io/main.js` (Changed code · before: `L16150` → after: `L16150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16150) · [Before (L16150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16150)

```diff
-           var eJ = cJ(369);
+           var fX = CX(387);
```

#### 656. `bundles/bloxd.io/main.js` (Changed code · before: `L16243` → after: `L16243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16243) · [Before (L16243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16243)

```diff
-             return ZJ.endsWith("games") ? ZJ : `${ZJ} Games`
+             return RX.endsWith("games") ? RX : `${RX} Games`
```

#### 657. `bundles/bloxd.io/main.js` (Changed code · before: `L16285` → after: `L16285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16285) · [Before (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16285)

```diff
-             return null !== (ZJ = AJ[JJ]) && void 0 !== ZJ ? ZJ : JJ
+             return null !== (RX = zX[XX]) && void 0 !== RX ? RX : XX
```

#### 658. `bundles/bloxd.io/main.js` (Changed code · before: `L16319` → after: `L16319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16319) · [Before (L16319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16319)

```diff
-             return (0, eJ.d)(null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.color) && void 0 !== ZJ ? ZJ : null === JJ || void 0 === JJ ? void 0 : JJ.colour)
+             return (0, fX.e)(null !== (RX = null === XX || void 0 === XX ? void 0 : XX.color) && void 0 !== RX ? RX : null === XX || void 0 === XX ? void 0 : XX.colour)
```

#### 659. `bundles/bloxd.io/main.js` (Changed code · before: `L16343` → after: `L16343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16343) · [Before (L16343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16343)

```diff
-               return [eJ, `${eJ}s`, `${eJ}es`].some((JJ => nJ.endsWith(JJ))) ? "" : cJ + eJ
+               return [fX, `${fX}s`, `${fX}es`].some((XX => nX.endsWith(XX))) ? "" : CX + fX
```

#### 660. `bundles/bloxd.io/main.js` (Changed code · before: `L16460` → after: `L16460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16460) · [Before (L16460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16460)

```diff
-         }, , , , (JJ, ZJ, cJ) => {
+         }, , , , , , (XX, RX, CX) => {
```

#### 661. `bundles/bloxd.io/main.js` (Changed code · before: `L16462-L16463` → after: `L16462-L16463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16462-L16463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16462-L16463) · [Before (L16462-L16463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16462-L16463)

```diff
-             b: () => nJ,
-             d: () => WJ
+             c: () => nX,
+             e: () => AX
```

#### 662. `bundles/bloxd.io/main.js` (Changed code · before: `L16473` → after: `L16473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16473) · [Before (L16473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16473)

```diff
-             return nJ(JJ) ? JJ : void 0
+             return nX(XX) ? XX : void 0
```

#### 663. `bundles/bloxd.io/main.js` (Changed code · before: `L16477-L16478` → after: `L16477-L16479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16477-L16479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16477-L16479) · [Before (L16477-L16478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16477-L16478)

```diff
-             d: () => WJ,
-             g: () => xJ,
+             c: () => AX,
+             e: () => iX,
+             h: () => LX,
```

#### 664. `bundles/bloxd.io/main.js` (Changed code · before: `L16481-L16482` → after: `L16482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16482) · [Before (L16481-L16482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16481-L16482)

```diff
-             p: () => iJ,
-             q: () => PJ
+             m: () => oX
```

#### 665. `bundles/bloxd.io/main.js` (Changed code · before: `L16484-L16485` → after: `L16484-L16485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16484-L16485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16484-L16485) · [Before (L16484-L16485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16484-L16485)

```diff
-           var eJ = cJ(163),
-             sJ = cJ(378);
+           var fX = CX(197),
+             aX = CX(395);
```

#### 666. `bundles/bloxd.io/main.js` (Changed code · before: `L16493-L16495` → after: `L16493-L16495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16493-L16495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16493-L16495) · [Before (L16493-L16495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16493-L16495)

```diff
-           const xJ = 28 * sJ.j,
-             FJ = [sJ.j, 7 * sJ.j, xJ];
-           eJ.w.filter((JJ => "not_ios" !== JJ && "_unloaded" !== JJ));
+           const iX = 28 * aX.k,
+             LX = [aX.k, 7 * aX.k, iX];
+           fX.p.filter((XX => "not_ios" !== XX && "_unloaded" !== XX));
```

#### 667. `bundles/bloxd.io/main.js` (Changed code · before: `L16502` → after: `L16502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16502) · [Before (L16502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16502)

```diff
-             return `${JJ} ${ZJ}`
+             return `${XX} ${RX}`
```

#### 668. `bundles/bloxd.io/main.js` (Changed code · before: `L16504` → after: `L16504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16504) · [Before (L16504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16504)

```diff
-         }, , , (JJ, ZJ, cJ) => {
+         }, , (XX, RX, CX) => {
```

#### 669. `bundles/bloxd.io/main.js` (Changed code · before: `L16506-L16507` → after: `L16506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16506) · [Before (L16506-L16507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16506-L16507)

```diff
-             $b: () => Wc,
-             $c: () => dJ,
+             $: () => NC,
```

#### 670. `bundles/bloxd.io/main.js` (Changed code · before: `L16509` → after: `L16508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16508) · [Before (L16509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16509)

```diff
-             Ac: () => yZ,
+             B: () => vX,
```

#### 671. `bundles/bloxd.io/main.js` (Changed code · before: `L16511-L16514` → after: `L16510-L16511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16510-L16511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16510-L16511) · [Before (L16511-L16514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16511-L16514)

```diff
-             C: () => qJ,
-             Cc: () => xZ,
-             Cd: () => EZ,
-             D: () => jJ,
+             Bd: () => mX,
+             Ce: () => oR,
```

#### 672. `bundles/bloxd.io/main.js` (Changed code · before: `L16516-L16518` → after: `L16513-L16514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16513-L16514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16513-L16514) · [Before (L16516-L16518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16516-L16518)

```diff
-             De: () => VJ,
-             Ed: () => gJ,
-             Ee: () => rJ,
+             Dc: () => DR,
+             Ec: () => iR,
```

#### 673. `bundles/bloxd.io/main.js` (Changed code · before: `L16520` → after: `L16516-L16518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16516-L16518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16516-L16518) · [Before (L16520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16520)

```diff
-             Gc: () => bZ,
+             Fd: () => QR,
+             G: () => TX,
+             Ge: () => PX,
```

#### 674. `bundles/bloxd.io/main.js` (Changed code · before: `L16527` → after: `L16523-L16524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16523-L16524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16523-L16524) · [Before (L16527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16527)

```diff
-             J: () => BJ,
+             Jc: () => cR,
+             Jd: () => GC,
```

#### 675. `bundles/bloxd.io/main.js` (Changed code · before: `L16529-L16535` → after: `L16526-L16531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16526-L16531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16526-L16531) · [Before (L16529-L16535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16529-L16535)

```diff
-             Kc: () => HZ,
-             Ke: () => AJ,
-             L: () => mZ,
-             Lb: () => hc,
-             M: () => fZ,
-             Mc: () => pZ,
-             Md: () => DJ,
+             Kb: () => eC,
+             Kd: () => aR,
+             Le: () => tX,
+             Me: () => eR,
+             N: () => wX,
+             Nb: () => CR,
```

#### 676. `bundles/bloxd.io/main.js` (Changed code · before: `L16537-L16539` → after: `L16533-L16534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16533-L16534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16533-L16534) · [Before (L16537-L16539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16537-L16539)

```diff
-             O: () => tc,
-             Oc: () => zJ,
-             Od: () => lJ,
+             Nd: () => AR,
+             Ne: () => LR,
```

#### 677. `bundles/bloxd.io/main.js` (Changed code · before: `L16541-L16548` → after: `L16536-L16543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16536-L16543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16536-L16543) · [Before (L16541-L16548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16541-L16548)

```diff
-             Pb: () => vZ,
-             Pd: () => GJ,
-             Qd: () => OJ,
-             S: () => tJ,
-             Sb: () => kZ,
-             Sc: () => LZ,
-             Se: () => bJ,
-             Tb: () => QZ,
+             Q: () => RR,
+             Qc: () => JR,
+             Rb: () => hC,
+             Rd: () => ZR,
+             Re: () => bX,
+             T: () => sR,
+             Ub: () => dC,
+             Uc: () => bR,
```

#### 678. `bundles/bloxd.io/main.js` (Changed code · before: `L16550-L16551` → after: `L16545-L16546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16545-L16546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16545-L16546) · [Before (L16550-L16551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16550-L16551)

```diff
-             Vb: () => zZ,
-             W: () => UZ,
+             Ue: () => UX,
+             Ve: () => HX,
```

#### 679. `bundles/bloxd.io/main.js` (Changed code · before: `L16554` → after: `L16549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16549) · [Before (L16554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16554)

```diff
-             We: () => vJ,
+             Wd: () => rX,
```

#### 680. `bundles/bloxd.io/main.js` (Changed code · before: `L16556-L16557` → after: `L16551-L16552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16551-L16552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16551-L16552) · [Before (L16556-L16557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16556-L16557)

```diff
-             Xd: () => SZ,
-             Z: () => Jc,
+             Yd: () => DX,
+             Zb: () => xR,
```

#### 681. `bundles/bloxd.io/main.js` (Changed code · before: `L16560` → after: `L16555-L16556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16555-L16556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16555-L16556) · [Before (L16560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16560)

```diff
-             _b: () => xc,
+             ac: () => MR,
+             ad: () => SR,
```

#### 682. `bundles/bloxd.io/main.js` (Changed code · before: `L16566` → after: `L16562-L16563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16562-L16563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16562-L16563) · [Before (L16566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16566)

```diff
-             dd: () => AZ,
+             de: () => FX,
+             df: () => uX,
```

#### 683. `bundles/bloxd.io/main.js` (Changed code · before: `L16568` → after: `L16565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16565) · [Before (L16568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16568)

```diff
-             f: () => Fc,
+             ed: () => pX,
```

#### 684. `bundles/bloxd.io/main.js` (Changed code · before: `L16572` → after: `L16569-L16570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16569-L16570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16569-L16570) · [Before (L16572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16572)

```diff
-             ge: () => MJ,
+             h: () => LC,
+             hb: () => gR,
```

#### 685. `bundles/bloxd.io/main.js` (Changed code · before: `L16574-L16575` → after: `L16572-L16575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16572-L16575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16572-L16575) · [Before (L16574-L16575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16574-L16575)

```diff
-             ib: () => CJ,
-             j: () => nc,
+             hf: () => WX,
+             ic: () => AC,
+             jb: () => XC,
+             jc: () => oC,
```

#### 686. `bundles/bloxd.io/main.js` (Changed code · before: `L16583-L16584` → after: `L16585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16585) · [Before (L16583-L16584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16583-L16584)

```diff
-             ne: () => EJ,
-             ob: () => ec,
+             nf: () => jX,
```

#### 687. `bundles/bloxd.io/main.js` (Changed code · before: `L16587` → after: `L16589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16589) · [Before (L16587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16587)

```diff
-             pd: () => qZ,
+             qb: () => KR,
```

#### 688. `bundles/bloxd.io/main.js` (Changed code · before: `L16590-L16591` → after: `L16594-L16595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16594-L16595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16594-L16595) · [Before (L16590-L16591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16590-L16591)

```diff
-             re: () => TJ,
-             sb: () => cc,
+             se: () => YR,
+             tb: () => GX,
```

#### 689. `bundles/bloxd.io/main.js` (Changed code · before: `L16596-L16604` → after: `L16598-L16604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16598-L16604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16598-L16604) · [Before (L16596-L16604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16596-L16604)

```diff
-             ud: () => Cc,
-             ue: () => gZ,
-             vd: () => sZ,
-             ve: () => FZ,
-             x: () => QJ,
-             xb: () => TZ,
-             y: () => uJ,
-             yc: () => DZ,
-             ye: () => jc,
+             v: () => PC,
+             vb: () => qR,
+             wc: () => JX,
+             we: () => HR,
+             xd: () => sX,
+             yb: () => fC,
+             z: () => MX,
```

#### 690. `bundles/bloxd.io/main.js` (Changed code · before: `L16606` → after: `L16606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16606) · [Before (L16606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16606)

```diff
-             zd: () => WZ,
+             zc: () => IR,
```

#### 691. `bundles/bloxd.io/main.js` (Changed code · before: `L16609-L16610` → after: `L16609-L16610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16609-L16610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16609-L16610) · [Before (L16609-L16610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16609-L16610)

```diff
-           var eJ = cJ(384),
-             sJ = cJ(387),
+           var fX = CX(399),
+             aX = CX(408),
```

#### 692. `bundles/bloxd.io/main.js` (Changed code · before: `L16612-L16618` → after: `L16612-L16618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16612-L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16612-L16618) · [Before (L16612-L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16612-L16618)

```diff
-             WJ = cJ(620),
-             PJ = cJ(624),
-             xJ = cJ(640),
-             FJ = cJ(631),
-             iJ = cJ(150),
-             hJ = cJ(636),
-             SJ = cJ(365);
+             AX = CX(658),
+             oX = CX(660),
+             iX = CX(685),
+             LX = CX(663),
+             cX = CX(177),
+             dX = CX(671),
+             hX = CX(381);
```

#### 693. `bundles/bloxd.io/main.js` (Changed code · before: `L16644` → after: `L16644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16644) · [Before (L16644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16644)

```diff
-             return cJ > 0 ? `${cJ}:${gJ(eJ)}:${gJ(sJ)}` : `${eJ}:${gJ(sJ)}`
+             return CX > 0 ? `${CX}:${eX(fX)}:${eX(aX)}` : `${fX}:${eX(aX)}`
```

#### 694. `bundles/bloxd.io/main.js` (Changed code · before: `L16689` → after: `L16689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16689) · [Before (L16689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16689)

```diff
-             return null !== (cJ = wJ(ZJ)) && void 0 !== cJ ? cJ : `item:${IJ(JJ)}`
+             return null !== (CX = jX(RX)) && void 0 !== CX ? CX : `item:${uX(XX)}`
```

#### 695. `bundles/bloxd.io/main.js` (Changed code · before: `L16716` → after: `L16716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16716) · [Before (L16716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16716)

```diff
-             vJ = ["Torch", ...aJ.map((JJ => `${JJ} Torch`))];
+             BX = ["Torch", ...pX.map((XX => `${XX} Torch`))];
```

#### 696. `bundles/bloxd.io/main.js` (Changed code · before: `L16720` → after: `L16720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16720) · [Before (L16720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16720)

```diff
-             return "rock" === JJ.heldToolType ? JJ.harvestLevel > (null !== (ZJ = JJ.heldToolLevel) && void 0 !== ZJ ? ZJ : 0) : "rock" === JJ.blockHarvestType && 0 !== JJ.blockHarvestLevel
+             return "rock" === XX.heldToolType ? XX.harvestLevel > (null !== (RX = XX.heldToolLevel) && void 0 !== RX ? RX : 0) : "rock" === XX.blockHarvestType && 0 !== XX.blockHarvestLevel
```

#### 697. `bundles/bloxd.io/main.js` (Changed code · before: `L16723` → after: `L16723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16723) · [Before (L16723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16723)

```diff
-             VJ = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...eJ.m.map((JJ => `${JJ} Spade`))],
+             UX = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...fX.j.map((XX => `${XX} Spade`))],
```

#### 698. `bundles/bloxd.io/main.js` (Changed code · before: `L16756` → after: `L16756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16756) · [Before (L16756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16756)

```diff
-             FZ = new PJ.c({
+             LR = new oX.e({
```

#### 699. `bundles/bloxd.io/main.js` (Changed code · before: `L16769` → after: `L16769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16769) · [Before (L16769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16769)

```diff
-             return JJ === ZJ ? 0 !== JJ || 0 !== ZJ || 1 / JJ === 1 / ZJ : JJ !== JJ && ZJ !== ZJ
+             return XX === RX ? 0 !== XX || 0 !== RX || 1 / XX === 1 / RX : XX !== XX && RX !== RX
```

#### 700. `bundles/bloxd.io/main.js` (Changed code · before: `L16796` → after: `L16796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16796) · [Before (L16796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16796)

```diff
-             return Number.isInteger(ZJ) && ZJ >= 0 && ZJ < 1e16 ? ZJ : null
+             return Number.isInteger(RX) && RX >= 0 && RX < 1e16 ? RX : null
```

#### 701. `bundles/bloxd.io/main.js` (Changed code · before: `L16820` → after: `L16820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16820) · [Before (L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16820)

```diff
-               content: null !== JJ && void 0 !== JJ ? JJ : "",
+               content: null !== XX && void 0 !== XX ? XX : "",
```

#### 702. `bundles/bloxd.io/main.js` (Changed code · before: `L16849` → after: `L16849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16849) · [Before (L16849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16849)

```diff
-             return `${JJ} Spawn Orb`
+             return `${XX} Spawn Orb`
```

#### 703. `bundles/bloxd.io/main.js` (Changed code · before: `L16853` → after: `L16853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16853) · [Before (L16853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16853)

```diff
-             return `${JJ} Spawner Block`
+             return `${XX} Spawner Block`
```

#### 704. `bundles/bloxd.io/main.js` (Changed code · before: `L16857` → after: `L16857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16857) · [Before (L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16857)

```diff
-             return `Caught Mob ${JJ.replaceAll(" ","_")} ${qJ(ZJ)}`
+             return `Caught Mob ${XX.replaceAll(" ","_")} ${QX(RX)}`
```

#### 705. `bundles/bloxd.io/main.js` (Changed code · before: `L16871` → after: `L16871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16871) · [Before (L16871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16871)

```diff
-             return dZ[JJ] ? dZ[JJ] : `${JJ} Painting`
+             return yR[XX] ? yR[XX] : `${XX} Painting`
```

#### 706. `bundles/bloxd.io/main.js` (Changed code · before: `L16893` → after: `L16893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16893) · [Before (L16893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16893)

```diff
-             return cJ % 24 === 0 ? eJ : new Intl.ListFormat(JJ).format([eJ, lZ(JJ, "hour", cJ % 24)])
+             return CX % 24 === 0 ? fX : new Intl.ListFormat(XX).format([fX, lR(XX, "hour", CX % 24)])
```

#### 707. `bundles/bloxd.io/main.js` (Changed code · before: `L16905` → after: `L16905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16905) · [Before (L16905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16905)

```diff
-             if (!FJ.m.includes(ZJ)) return !1;
+             if (!LX.p.includes(RX)) return !1;
```

#### 708. `bundles/bloxd.io/main.js` (Changed code · before: `L16909` → after: `L16909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16909) · [Before (L16909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16909)

```diff
-             } = FJ.h[ZJ];
+             } = LX.i[RX];
```

#### 709. `bundles/bloxd.io/main.js` (Changed code · before: `L16929` → after: `L16929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16929) · [Before (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16929)

```diff
-             return ZJ in FJ.x && (ZJ === FJ.d || (0, WJ.e)(JJ))
+             return RX in LX.x && (RX === LX.b || (0, AX.e)(XX))
```

#### 710. `bundles/bloxd.io/main.js` (Changed code · before: `L16943` → after: `L16943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16943) · [Before (L16943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16943)

```diff
-               return JJ > 0 && JJ < ZJ ? JJ : (JJ % ZJ + ZJ) % ZJ
+               return XX > 0 && XX < RX ? XX : (XX % RX + RX) % RX
```

#### 711. `bundles/bloxd.io/main.js` (Changed code · before: `L16955` → after: `L16955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L16955) · [Before (L16955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L16955)

```diff
-               eJ.min = JJ, eJ.max = "excludeMax" === cJ ? ZJ : ZJ + 1;
+               fX.min = XX, fX.max = "excludeMax" === CX ? RX : RX + 1;
```

#### 712. `bundles/bloxd.io/main.js` (Changed code · before: `L17024` → after: `L17024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17024) · [Before (L17024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17024)

```diff
-           iJ.f.CHAT_MSG, iJ.f.CHAT_MSG, iJ.f.PLAYER_JOIN, iJ.f.PLAYER_REPORT, iJ.f.PLAYER_NAME_CHANGE, iJ.f.ADMIN_ACTIVITY, iJ.f.MODERATION, iJ.f.LOBBY_INFO, iJ.f.TRIBE_NAME, iJ.f.TRIBE_INFO, iJ.f.FACTION_NAME, iJ.f.FACTION_INFO, iJ.f.NAME_TAG, iJ.f.BOOK, iJ.f.BOARD, iJ.f.MULTI_L … [truncated]
+           cX.j.CHAT_MSG, cX.j.CHAT_MSG, cX.j.PLAYER_JOIN, cX.j.PLAYER_REPORT, cX.j.PLAYER_NAME_CHANGE, cX.j.ADMIN_ACTIVITY, cX.j.MODERATION, cX.j.LOBBY_INFO, cX.j.TRIBE_NAME, cX.j.TRIBE_INFO, cX.j.FACTION_NAME, cX.j.FACTION_INFO, cX.j.NAME_TAG, cX.j.BOOK, cX.j.BOARD, cX.j.MULTI_L … [truncated]
```

#### 713. `bundles/bloxd.io/main.js` (Changed code · before: `L17105` → after: `L17105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17105) · [Before (L17105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17105)

```diff
-             return mZ[`${IJ(JJ)}Team`]
+             return sR[`${uX(XX)}Team`]
```

#### 714. `bundles/bloxd.io/main.js` (Changed code · before: `L17113` → after: `L17113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17113) · [Before (L17113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17113)

```diff
-             return null !== (ZJ = oZ[JJ]) && void 0 !== ZJ ? ZJ : JJ
+             return null !== (RX = rR[XX]) && void 0 !== RX ? RX : XX
```

#### 715. `bundles/bloxd.io/main.js` (Changed code · before: `L17139` → after: `L17139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17139) · [Before (L17139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17139)

```diff
-             return void 0 === ZJ ? JJ : `${JJ}_${ZJ}`
+             return void 0 === RX ? XX : `${XX}_${RX}`
```

#### 716. `bundles/bloxd.io/main.js` (Changed code · before: `L17154` → after: `L17154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17154) · [Before (L17154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17154)

```diff
-             return null !== (cJ = null === JJ || void 0 === JJ || null === (eJ = JJ.attributes) || void 0 === eJ || null === (sJ = eJ.customAttributes) || void 0 === sJ || null === (nJ = sJ.enchantments) || void 0 === nJ ? void 0 : nJ[ZJ]) && void 0 !== cJ ? cJ : null
+             return null !== (CX = null === XX || void 0 === XX || null === (fX = XX.attributes) || void 0 === fX || null === (aX = fX.customAttributes) || void 0 === aX || null === (nX = aX.enchantments) || void 0 === nX ? void 0 : nX[RX]) && void 0 !== CX ? CX : null
```

#### 717. `bundles/bloxd.io/main.js` (Changed code · before: `L17167` → after: `L17167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17167) · [Before (L17167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17167)

```diff
-             return xJ.p - hJ.e.length + hJ.e.indexOf(JJ)
+             return iX.r - dX.e.length + dX.e.indexOf(XX)
```

#### 718. `bundles/bloxd.io/main.js` (Changed code · before: `L17176-L17177` → after: `L17176-L17177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17176-L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17176-L17177) · [Before (L17176-L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17176-L17177)

```diff
-             const cJ = null !== JJ && void 0 !== JJ ? JJ : 450;
-             return !ZJ || ZJ <= 0 ? cJ : cJ / 2 ** (ZJ / 5)
+             const CX = null !== XX && void 0 !== XX ? XX : 450;
+             return !RX || RX <= 0 ? CX : CX / 2 ** (RX / 5)
```

#### 719. `bundles/bloxd.io/main.js` (Changed code · before: `L17238` → after: `L17238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17238) · [Before (L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17238)

```diff
-             }] : (0, SJ.xb)(JJ) ? [JJ] : [{
+             }] : (0, hX.Fb)(XX) ? [XX] : [{
```

#### 720. `bundles/bloxd.io/main.js` (Changed code · before: `L17250` → after: `L17250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17250) · [Before (L17250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17250)

```diff
-             } = null !== ZJ && void 0 !== ZJ ? ZJ : {};
+             } = null !== RX && void 0 !== RX ? RX : {};
```

#### 721. `bundles/bloxd.io/main.js` (Changed code · before: `L17259` → after: `L17259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17259) · [Before (L17259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17259)

```diff
-             } = null !== JJ && void 0 !== JJ ? JJ : {};
+             } = null !== XX && void 0 !== XX ? XX : {};
```

#### 722. `bundles/bloxd.io/main.js` (Changed code · before: `L17297` → after: `L17297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17297) · [Before (L17297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17297)

```diff
-         }, , , , , , (JJ, ZJ, cJ) => {
+         }, , , , (XX, RX, CX) => {
```

#### 723. `bundles/bloxd.io/main.js` (Changed code · before: `L17299` → after: `L17299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17299) · [Before (L17299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17299)

```diff
-             b: () => xJ,
+             c: () => iX,
```

#### 724. `bundles/bloxd.io/main.js` (Changed code · before: `L17302-L17304` → after: `L17303-L17304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17303-L17304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17303-L17304) · [Before (L17302-L17304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17302-L17304)

```diff
-             l: () => sJ,
-             m: () => eJ,
-             o: () => PJ
+             j: () => fX,
+             l: () => oX
```

#### 725. `bundles/bloxd.io/main.js` (Changed code · before: `L17308` → after: `L17308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17308) · [Before (L17308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17308)

```diff
-             nJ = eJ.map((JJ => `${JJ} Boomerang`)),
+             nX = fX.map((XX => `${XX} Boomerang`)),
```

#### 726. `bundles/bloxd.io/main.js` (Changed code · before: `L17312-L17313` → after: `L17312-L17313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17312-L17313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17312-L17313) · [Before (L17312-L17313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17312-L17313)

```diff
-         }, , , (JJ, ZJ, cJ) => {
-           var eJ = cJ(396);
+         }, , , , , , , , , (XX, RX, CX) => {
+           var fX = CX(414);
```

#### 727. `bundles/bloxd.io/main.js` (Changed code · before: `L17315` → after: `L17315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17315) · [Before (L17315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17315)

```diff
-             EPSILON: cJ(404),
+             EPSILON: CX(423),
```

#### 728. `bundles/bloxd.io/main.js` (Changed code · before: `L17318-L17360` → after: `L17318-L17360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17318-L17360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17318-L17360) · [Before (L17318-L17360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17318-L17360)

```diff
-             clone: cJ(408),
-             angle: cJ(415),
-             fi: cJ(419),
-             copy: cJ(435),
-             set: cJ(441),
-             equals: cJ(444),
-             exactEquals: cJ(446),
-             add: cJ(448),
-             subtract: cJ(450),
-             sub: cJ(459),
-             multiply: cJ(466),
-             mul: cJ(475),
-             divide: cJ(481),
-             div: cJ(485),
-             min: cJ(493),
-             max: cJ(499),
- ... (27 more removed lines; see GitHub link above)
+             clone: CX(430),
+             angle: CX(438),
+             fi: CX(443),
+             copy: CX(457),
+             set: CX(466),
+             equals: CX(469),
+             exactEquals: CX(475),
+             add: CX(482),
+             subtract: CX(490),
+             sub: CX(494),
+             multiply: CX(501),
+             mul: CX(506),
+             divide: CX(510),
+             div: CX(513),
+             min: CX(516),
+             max: CX(525),
+ ... (27 more added lines; see GitHub link above)
```

#### 729. `bundles/bloxd.io/main.js` (Changed code · before: `L17362` → after: `L17362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17362) · [Before (L17362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17362)

```diff
-         }, , , , , , , , , JJ => {
+         }, , , , , , XX => {
```

#### 730. `bundles/bloxd.io/main.js` (Changed code · before: `L17367` → after: `L17367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17367) · [Before (L17367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17367)

```diff
-         }, , , , , , , , JJ => {
+         }, , , , , , , , , XX => {
```

#### 731. `bundles/bloxd.io/main.js` (Changed code · before: `L17369` → after: `L17369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17369) · [Before (L17369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17369)

```diff
-         }, , , , JJ => {
+         }, , , , , , , XX => {
```

#### 732. `bundles/bloxd.io/main.js` (Changed code · before: `L17374` → after: `L17374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17374) · [Before (L17374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17374)

```diff
-         }, , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , , (XX, RX, CX) => {
```

#### 733. `bundles/bloxd.io/main.js` (Changed code · before: `L17382-L17385` → after: `L17382-L17385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17382-L17385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17382-L17385) · [Before (L17382-L17385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17382-L17385)

```diff
-           var eJ = cJ(419),
-             sJ = cJ(421),
-             nJ = cJ(427)
-         }, , , , JJ => {
+           var fX = CX(443),
+             aX = CX(446),
+             nX = CX(448)
+         }, , , , , XX => {
```

#### 734. `bundles/bloxd.io/main.js` (Changed code · before: `L17390` → after: `L17390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17390) · [Before (L17390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17390)

```diff
-         }, , JJ => {
+         }, , , XX => {
```

#### 735. `bundles/bloxd.io/main.js` (Changed code · before: `L17399` → after: `L17399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17399) · [Before (L17399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17399)

```diff
-         }, , , , , , JJ => {
+         }, , XX => {
```

#### 736. `bundles/bloxd.io/main.js` (Changed code · before: `L17403` → after: `L17403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17403) · [Before (L17403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17403)

```diff
-         }, , , , , , , , JJ => {
+         }, , , , , , , , , XX => {
```

#### 737. `bundles/bloxd.io/main.js` (Changed code · before: `L17407` → after: `L17407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17407) · [Before (L17407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17407)

```diff
-         }, , , , , , JJ => {
+         }, , , , , , , , , XX => {
```

#### 738. `bundles/bloxd.io/main.js` (Changed code · before: `L17421-L17422` → after: `L17421-L17422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17421-L17422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17421-L17422) · [Before (L17421-L17422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17421-L17422)

```diff
-           var eJ = cJ(404)
-         }, , JJ => {
+           var fX = CX(423)
+         }, , , , , , XX => {
```

#### 739. `bundles/bloxd.io/main.js` (Changed code · before: `L17426` → after: `L17426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17426) · [Before (L17426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17426)

```diff
-         }, , JJ => {
+         }, , , , , , , XX => {
```

#### 740. `bundles/bloxd.io/main.js` (Changed code · before: `L17430` → after: `L17430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17430) · [Before (L17430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17430)

```diff
-         }, , JJ => {
+         }, , , , , , , , XX => {
```

#### 741. `bundles/bloxd.io/main.js` (Changed code · before: `L17434-L17435` → after: `L17434-L17435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17434-L17435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17434-L17435) · [Before (L17434-L17435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17434-L17435)

```diff
-         }, , , , , , , , , (JJ, ZJ, cJ) => {
-           JJ.exports = cJ(450)
+         }, , , , (XX, RX, CX) => {
+           XX.exports = CX(490)
```

#### 742. `bundles/bloxd.io/main.js` (Changed code · before: `L17440-L17442` → after: `L17440-L17442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17440-L17442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17440-L17442) · [Before (L17440-L17442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17440-L17442)

```diff
-         }, , , , , , , , , (JJ, ZJ, cJ) => {
-           JJ.exports = cJ(466)
-         }, , , , , , JJ => {
+         }, , , , , (XX, RX, CX) => {
+           XX.exports = CX(501)
+         }, , , , XX => {
```

#### 743. `bundles/bloxd.io/main.js` (Changed code · before: `L17446-L17448` → after: `L17446-L17448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17446-L17448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17446-L17448) · [Before (L17446-L17448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17446-L17448)

```diff
-         }, , , , (JJ, ZJ, cJ) => {
-           JJ.exports = cJ(481)
-         }, , , , , , , , JJ => {
+         }, , , (XX, RX, CX) => {
+           XX.exports = CX(510)
+         }, , , XX => {
```

#### 744. `bundles/bloxd.io/main.js` (Changed code · before: `L17452` → after: `L17452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17452) · [Before (L17452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17452)

```diff
-         }, , , , , , JJ => {
+         }, , , , , , , , , XX => {
```

#### 745. `bundles/bloxd.io/main.js` (Changed code · before: `L17456` → after: `L17456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17456) · [Before (L17456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17456)

```diff
-         }, , JJ => {
+         }, , , , , , XX => {
```

#### 746. `bundles/bloxd.io/main.js` (Changed code · before: `L17460` → after: `L17460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17460) · [Before (L17460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17460)

```diff
-         }, , , JJ => {
+         }, , , , , , , XX => {
```

#### 747. `bundles/bloxd.io/main.js` (Changed code · before: `L17468` → after: `L17468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17468) · [Before (L17468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17468)

```diff
-         }, , , , , , JJ => {
+         }, , , XX => {
```

#### 748. `bundles/bloxd.io/main.js` (Changed code · before: `L17472` → after: `L17472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17472) · [Before (L17472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17472)

```diff
-         }, , , JJ => {
+         }, , , , , , , XX => {
```

#### 749. `bundles/bloxd.io/main.js` (Changed code · before: `L17476` → after: `L17476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17476) · [Before (L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17476)

```diff
-         }, , , , JJ => {
+         }, , XX => {
```

#### 750. `bundles/bloxd.io/main.js` (Changed code · before: `L17483-L17485` → after: `L17483-L17485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17483-L17485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17483-L17485) · [Before (L17483-L17485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17483-L17485)

```diff
-         }, , , , (JJ, ZJ, cJ) => {
-           JJ.exports = cJ(522)
-         }, , , , , , JJ => {
+         }, , , (XX, RX, CX) => {
+           XX.exports = CX(555)
+         }, , , , , , , , XX => {
```

#### 751. `bundles/bloxd.io/main.js` (Changed code · before: `L17492-L17494` → after: `L17492-L17494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17492-L17494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17492-L17494) · [Before (L17492-L17494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17492-L17494)

```diff
-         }, , , , , , , , , (JJ, ZJ, cJ) => {
-           JJ.exports = cJ(532)
-         }, , , , , , , , JJ => {
+         }, , , , , , , , (XX, RX, CX) => {
+           XX.exports = CX(566)
+         }, , XX => {
```

#### 752. `bundles/bloxd.io/main.js` (Changed code · before: `L17501-L17503` → after: `L17501-L17503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17501-L17503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17501-L17503) · [Before (L17501-L17503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17501-L17503)

```diff
-         }, , , (JJ, ZJ, cJ) => {
-           JJ.exports = cJ(549)
-         }, , , , , , , JJ => {
+         }, , , , , , , , , (XX, RX, CX) => {
+           XX.exports = CX(576)
+         }, , XX => {
```

#### 753. `bundles/bloxd.io/main.js` (Changed code · before: `L17510-L17512` → after: `L17510-L17512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17510-L17512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17510-L17512) · [Before (L17510-L17512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17510-L17512)

```diff
-         }, , , , , , , (JJ, ZJ, cJ) => {
-           JJ.exports = cJ(559)
-         }, , , JJ => {
+         }, , , , , , , , , (XX, RX, CX) => {
+           XX.exports = CX(587)
+         }, , , , , XX => {
```

#### 754. `bundles/bloxd.io/main.js` (Changed code · before: `L17520` → after: `L17520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17520) · [Before (L17520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17520)

```diff
-         }, , , , , JJ => {
+         }, , , , , , , XX => {
```

#### 755. `bundles/bloxd.io/main.js` (Changed code · before: `L17537` → after: `L17537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17537) · [Before (L17537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17537)

```diff
-         }, , , , , JJ => {
+         }, , , , , , , , XX => {
```

#### 756. `bundles/bloxd.io/main.js` (Changed code · before: `L17553` → after: `L17553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17553) · [Before (L17553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17553)

```diff
-         }, , , JJ => {
+         }, , XX => {
```

#### 757. `bundles/bloxd.io/main.js` (Changed code · before: `L17560` → after: `L17560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17560) · [Before (L17560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17560)

```diff
-         }, , JJ => {
+         }, , , , , , , , , XX => {
```

#### 758. `bundles/bloxd.io/main.js` (Changed code · before: `L17575` → after: `L17575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17575) · [Before (L17575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17575)

```diff
-         }, , , , , , , , , JJ => {
+         }, , , , , , XX => {
```

#### 759. `bundles/bloxd.io/main.js` (Changed code · before: `L17585` → after: `L17585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17585) · [Before (L17585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17585)

```diff
-         }, , , , , , , JJ => {
+         }, , , , , , , , , XX => {
```

#### 760. `bundles/bloxd.io/main.js` (Changed code · before: `L17595` → after: `L17595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17595) · [Before (L17595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17595)

```diff
-         }, , JJ => {
+         }, , , , , XX => {
```

#### 761. `bundles/bloxd.io/main.js` (Changed code · before: `L17605` → after: `L17605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17605) · [Before (L17605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17605)

```diff
-         }, , , , , , , (JJ, ZJ, cJ) => {
+         }, , (XX, RX, CX) => {
```

#### 762. `bundles/bloxd.io/main.js` (Changed code · before: `L17614-L17615` → after: `L17614-L17615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17614-L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17614-L17615) · [Before (L17614-L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17614-L17615)

```diff
-           var eJ = cJ(396)()
-         }, , , , , (JJ, ZJ, cJ) => {
+           var fX = CX(414)()
+         }, , , (XX, RX, CX) => {
```

#### 763. `bundles/bloxd.io/main.js` (Changed code · before: `L17619-L17621` → after: `L17619-L17621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17619-L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17619-L17621) · [Before (L17619-L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17619-L17621)

```diff
-             h: () => PJ,
-             k: () => xJ,
-             m: () => eJ,
+             j: () => oX,
+             n: () => iX,
+             p: () => fX,
```

#### 764. `bundles/bloxd.io/main.js` (Changed code · before: `L17623` → after: `L17623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17623) · [Before (L17623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17623)

```diff
-             u: () => sJ
+             r: () => aX
```

#### 765. `bundles/bloxd.io/main.js` (Changed code · before: `L17653` → after: `L17653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17653) · [Before (L17653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17653)

```diff
-         }, , , , (JJ, ZJ, cJ) => {
+         }, , (XX, RX, CX) => {
```

#### 766. `bundles/bloxd.io/main.js` (Changed code · before: `L17655` → after: `L17655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17655) · [Before (L17655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17655)

```diff
-             c: () => eJ
+             e: () => fX
```

#### 767. `bundles/bloxd.io/main.js` (Changed code · before: `L17663-L17664` → after: `L17663-L17664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17663-L17664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17663-L17664) · [Before (L17663-L17664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17663-L17664)

```diff
-                 if (void 0 !== cJ[JJ]) throw new Error(`Duplicate value found in bi-directional table: ${String(JJ)}`);
-                 cJ[JJ] = "string" === ZJ ? eJ : Number(eJ)
+                 if (void 0 !== CX[XX]) throw new Error(`Duplicate value found in bi-directional table: ${String(XX)}`);
+                 CX[XX] = "string" === RX ? fX : Number(fX)
```

#### 768. `bundles/bloxd.io/main.js` (Changed code · before: `L17675` → after: `L17675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17675) · [Before (L17675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17675)

```diff
-         }, , , , , , , (JJ, ZJ, cJ) => {
+         }, , , (XX, RX, CX) => {
```

#### 769. `bundles/bloxd.io/main.js` (Changed code · before: `L17677-L17679` → after: `L17677-L17680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17677-L17680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17677-L17680) · [Before (L17677-L17679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17677-L17679)

```diff
-             d: () => RJ,
-             f: () => FJ,
-             h: () => hJ,
+             A: () => fX,
+             b: () => PX,
+             e: () => LX,
+             i: () => dX,
```

#### 770. `bundles/bloxd.io/main.js` (Changed code · before: `L17681-L17685` → after: `L17682-L17685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17682-L17685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17682-L17685) · [Before (L17681-L17685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17681-L17685)

```diff
-             m: () => iJ,
-             q: () => nJ,
-             t: () => PJ,
-             x: () => CJ,
-             z: () => eJ
+             p: () => cX,
+             r: () => nX,
+             v: () => oX,
+             x: () => GX
```

#### 771. `bundles/bloxd.io/main.js` (Changed code · before: `L17856` → after: `L17856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17856) · [Before (L17856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17856)

```diff
-         }, , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , , (XX, RX, CX) => {
```

#### 772. `bundles/bloxd.io/main.js` (Changed code · before: `L17859-L17860` → after: `L17859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17859) · [Before (L17859-L17860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17859-L17860)

```diff
-             f: () => PJ,
-             g: () => iJ,
+             h: () => oX,
```

#### 773. `bundles/bloxd.io/main.js` (Changed code · before: `L17863` → after: `L17862-L17863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17862-L17863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17862-L17863) · [Before (L17863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17863)

```diff
-             m: () => WJ
+             o: () => nX,
+             r: () => AX
```

#### 774. `bundles/bloxd.io/main.js` (Changed code · before: `L17865-L17866` → after: `L17865-L17866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17865-L17866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17865-L17866) · [Before (L17865-L17866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17865-L17866)

```diff
-           var eJ = cJ(384),
-             sJ = cJ(638);
+           var fX = CX(399),
+             aX = CX(677);
```

#### 775. `bundles/bloxd.io/main.js` (Changed code · before: `L17870` → after: `L17870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17870) · [Before (L17870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17870)

```diff
-             PJ = ["Wood", "Iron", "Gold", "Diamond", "Fur", "Military", ...eJ.m, ...eJ.e, ...eJ.o, ...eJ.b],
+             oX = ["Wood", "Iron", "Gold", "Diamond", "Fur", "Military", ...fX.j, ...fX.e, ...fX.l, ...fX.c],
```

#### 776. `bundles/bloxd.io/main.js` (Changed code · before: `L17872` → after: `L17872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17872) · [Before (L17872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17872)

```diff
-             FJ = ["Player", ...sJ.o],
+             LX = ["Player", ...aX.n],
```

#### 777. `bundles/bloxd.io/main.js` (Changed code · before: `L17874` → after: `L17874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17874) · [Before (L17874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17874)

```diff
-         }, , (JJ, ZJ, cJ) => {
+         }, , , , , , (XX, RX, CX) => {
```

#### 778. `bundles/bloxd.io/main.js` (Changed code · before: `L17876-L17877` → after: `L17876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17876) · [Before (L17876-L17877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17876-L17877)

```diff
-             A: () => hJ,
-             c: () => tJ,
+             b: () => NX,
```

#### 779. `bundles/bloxd.io/main.js` (Changed code · before: `L17880` → after: `L17880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17880) · [Before (L17880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17880)

```diff
-             m: () => gJ,
+             n: () => LX,
```

#### 780. `bundles/bloxd.io/main.js` (Changed code · before: `L17883-L17885` → after: `L17884-L17885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17884-L17885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17884-L17885) · [Before (L17883-L17885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17883-L17885)

```diff
-             t: () => CJ,
-             x: () => xJ,
-             y: () => sJ
+             w: () => aX,
+             x: () => dX
```

#### 781. `bundles/bloxd.io/main.js` (Changed code · before: `L17973` → after: `L17973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17973) · [Before (L17973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17973)

```diff
-             if (0 === ZJ.size) throw new Error(`No visible variations for mob type: ${JJ}.`);
+             if (0 === RX.size) throw new Error(`No visible variations for mob type: ${XX}.`);
```

#### 782. `bundles/bloxd.io/main.js` (Changed code · before: `L17976` → after: `L17976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17976) · [Before (L17976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17976)

```diff
-         }, , (JJ, ZJ, cJ) => {
+         }, , , , , , , , (XX, RX, CX) => {
```

#### 783. `bundles/bloxd.io/main.js` (Changed code · before: `L17980` → after: `L17979-L17980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17979-L17980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17979-L17980) · [Before (L17980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17980)

```diff
-             C: () => jJ,
+             D: () => jX,
+             E: () => iX,
```

#### 784. `bundles/bloxd.io/main.js` (Changed code · before: `L17982-L17985` → after: `L17982-L17986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17982-L17986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17982-L17986) · [Before (L17982-L17985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17982-L17985)

```diff
-             G: () => xJ,
-             J: () => LJ,
-             K: () => gJ,
-             M: () => AJ,
+             H: () => eX,
+             L: () => zX,
+             N: () => hX,
+             O: () => NX,
+             P: () => GX,
```

#### 785. `bundles/bloxd.io/main.js` (Changed code · before: `L17988-L17992` → after: `L17989-L17990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17989-L17990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17989-L17990) · [Before (L17988-L17992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17988-L17992)

```diff
-             Y: () => CJ,
-             _: () => pJ,
-             f: () => IJ,
-             i: () => sJ,
-             l: () => nJ,
+             d: () => uX,
+             k: () => aX,
```

#### 786. `bundles/bloxd.io/main.js` (Changed code · before: `L17995-L17998` → after: `L17993-L17998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17993-L17998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L17993-L17998) · [Before (L17995-L17998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L17995-L17998)

```diff
-             w: () => RJ
-           });
-           var eJ = cJ(646);
-           const sJ = 36,
+             r: () => AX,
+             x: () => PX,
+             z: () => LX
+           });
+           var fX = CX(691);
+           const aX = 36,
```

#### 787. `bundles/bloxd.io/main.js` (Changed code · before: `L18032` → after: `L18032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18032) · [Before (L18032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18032)

```diff
-             return `${SJ(JJ[0])}|${SJ(JJ[1])}|${SJ(JJ[2])}`
+             return `${hX(XX[0])}|${hX(XX[1])}|${hX(XX[2])}`
```

#### 788. `bundles/bloxd.io/main.js` (Changed code · before: `L18045` → after: `L18045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18045) · [Before (L18045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18045)

```diff
-             return JJ === IJ ? IJ : JJ
+             return XX === uX ? uX : XX
```

#### 789. `bundles/bloxd.io/main.js` (Changed code · before: `L18047` → after: `L18047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18047) · [Before (L18047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18047)

```diff
-           const LJ = eJ.d * Number(atob("NQ==")) + Number(atob("MTM="));
+           const SX = fX.c * Number(atob("NQ==")) + Number(atob("MTM="));
```

#### 790. `bundles/bloxd.io/main.js` (Changed code · before: `L18057` → after: `L18057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18057) · [Before (L18057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18057)

```diff
-             d: () => eJ
+             c: () => fX
```

#### 791. `bundles/bloxd.io/main.js` (Changed code · before: `L18060` → after: `L18060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18060) · [Before (L18060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18060)

```diff
-         }, , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , , , (XX, RX, CX) => {
```

#### 792. `bundles/bloxd.io/main.js` (Changed code · before: `L18063` → after: `L18063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18063) · [Before (L18063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18063)

```diff
-             f: () => hJ
+             g: () => dX
```

#### 793. `bundles/bloxd.io/main.js` (Changed code · before: `L18065-L18071` → after: `L18065-L18071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18065-L18071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18065-L18071) · [Before (L18065-L18071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18065-L18071)

```diff
-           var eJ = cJ(202),
-             sJ = cJ(375),
-             nJ = cJ(365),
-             WJ = cJ(304),
-             PJ = cJ(31),
-             xJ = cJ(351),
-             FJ = cJ(659);
+           var fX = CX(219),
+             aX = CX(393),
+             nX = CX(381),
+             AX = CX(326),
+             oX = CX(34),
+             iX = CX(369),
+             LX = CX(704);
```

#### 794. `bundles/bloxd.io/main.js` (Changed code · before: `L18074` → after: `L18074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18074) · [Before (L18074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18074)

```diff
-             const JJ = (0, WJ.c)();
+             const XX = (0, AX.b)();
```

#### 795. `bundles/bloxd.io/main.js` (Changed code · before: `L18081` → after: `L18081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18081) · [Before (L18081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18081)

```diff
-             const ZJ = (0, xJ.z)();
+             const RX = (0, iX.o)();
```

#### 796. `bundles/bloxd.io/main.js` (Changed code · before: `L18098-L18099` → after: `L18098-L18099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18098-L18099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18098-L18099) · [Before (L18098-L18099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18098-L18099)

```diff
-             const cJ = (0, eJ.b)(JJ, (0, sJ.l)(ZJ, (0, xJ.k)())),
-               WJ = (0, xJ.z)();
+             const CX = (0, fX.d)(XX, (0, aX.i)(RX, (0, iX.e)())),
+               AX = (0, iX.o)();
```

#### 797. `bundles/bloxd.io/main.js` (Changed code · before: `L18105` → after: `L18105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18105) · [Before (L18105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18105)

```diff
-             }), PJ.k.setItem(nJ.oc, cJ), !0)
+             }), oX.k.setItem(nX.vc, CX), !0)
```

#### 798. `bundles/bloxd.io/main.js` (Changed code · before: `L18107` → after: `L18107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18107) · [Before (L18107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18107)

```diff
-         }, , , , , , (JJ, ZJ, cJ) => {
+         }, , , , (XX, RX, CX) => {
```

#### 799. `bundles/bloxd.io/main.js` (Changed code · before: `L18110` → after: `L18110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18110) · [Before (L18110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18110)

```diff
-             c: () => FJ,
+             e: () => LX,
```

#### 800. `bundles/bloxd.io/main.js` (Changed code · before: `L18112` → after: `L18112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18112) · [Before (L18112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18112)

```diff
-             h: () => SJ
+             g: () => hX
```

#### 801. `bundles/bloxd.io/main.js` (Changed code · before: `L18114-L18117` → after: `L18114-L18117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18114-L18117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18114-L18117) · [Before (L18114-L18117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18114-L18117)

```diff
-           var eJ = cJ(365),
-             sJ = cJ(375),
-             nJ = cJ(31),
-             WJ = cJ(351);
+           var fX = CX(381),
+             aX = CX(393),
+             nX = CX(34),
+             AX = CX(369);
```

#### 802. `bundles/bloxd.io/main.js` (Changed code · before: `L18128` → after: `L18128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18128) · [Before (L18128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18128)

```diff
-               browser: (0, WJ.k)(),
+               browser: (0, AX.e)(),
```

#### 803. `bundles/bloxd.io/main.js` (Changed code · before: `L18145` → after: `L18145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18145) · [Before (L18145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18145)

```diff
-             const JJ = (0, WJ.z)(),
+             const XX = (0, AX.o)(),
```

#### 804. `bundles/bloxd.io/main.js` (Changed code · before: `L18147` → after: `L18147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18147) · [Before (L18147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18147)

```diff
-             null !== ZJ && nJ.k.setItem(eJ.oc, {
+             null !== RX && nX.k.setItem(fX.vc, {
```

#### 805. `bundles/bloxd.io/main.js` (Changed code · before: `L18156-L18157` → after: `L18156-L18157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18156-L18157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18156-L18157) · [Before (L18156-L18157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18156-L18157)

```diff
-               if ("object" !== typeof JJ || ZJ.browser !== (0, WJ.k)() || "number" !== typeof ZJ.at) return null;
-               return Date.now() - ZJ.at < sJ.g ? ZJ : null
+               if ("object" !== typeof XX || RX.browser !== (0, AX.e)() || "number" !== typeof RX.at) return null;
+               return Date.now() - RX.at < aX.e ? RX : null
```

#### 806. `bundles/bloxd.io/main.js` (Changed code · before: `L18163` → after: `L18163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18163) · [Before (L18163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18163)

```diff
-               xx: !1
+               ii: !1
```

#### 807. `bundles/bloxd.io/main.js` (Changed code · before: `L18170` → after: `L18170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18170) · [Before (L18170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18170)

```diff
-               xx: !0
+               ii: !0
```

#### 808. `bundles/bloxd.io/main.js` (Changed code · before: `L18173` → after: `L18173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18173) · [Before (L18173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18173)

```diff
-         }, , , , , , , , (JJ, ZJ, cJ) => {
+         }, , (XX, RX, CX) => {
```

#### 809. `bundles/bloxd.io/main.js` (Changed code · before: `L18175` → after: `L18175-L18177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18175-L18177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18175-L18177) · [Before (L18175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18175)

```diff
-             e: () => QJ,
+             b: () => MX,
+             d: () => uX,
+             g: () => SX,
```

#### 810. `bundles/bloxd.io/main.js` (Changed code · before: `L18177-L18178` → after: `L18179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18179) · [Before (L18177-L18178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18177-L18178)

```diff
-             j: () => LJ,
-             n: () => aJ,
+             l: () => BX,
```

#### 811. `bundles/bloxd.io/main.js` (Changed code · before: `L18180-L18181` → after: `L18181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18181) · [Before (L18180-L18181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18180-L18181)

```diff
-             s: () => zJ,
-             u: () => jJ
+             q: () => TX
```

#### 812. `bundles/bloxd.io/main.js` (Changed code · before: `L18183-L18186` → after: `L18183-L18186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18183-L18186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18183-L18186) · [Before (L18183-L18186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18183-L18186)

```diff
-           var eJ = cJ(365),
-             sJ = cJ(302),
-             nJ = cJ(676),
-             WJ = cJ(87),
+           var fX = CX(381),
+             aX = CX(317),
+             nX = CX(710),
+             AX = CX(112),
```

#### 813. `bundles/bloxd.io/main.js` (Changed code · before: `L18188-L18195` → after: `L18188-L18195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18188-L18195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18188-L18195) · [Before (L18188-L18195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18188-L18195)

```diff
-             xJ = cJ(722),
-             FJ = cJ(289),
-             iJ = cJ(80),
-             hJ = cJ(727),
-             SJ = cJ(304),
-             RJ = cJ(31),
-             CJ = cJ(101),
-             tJ = cJ(733);
+             iX = CX(768),
+             LX = CX(305),
+             cX = CX(104),
+             dX = CX(772),
+             hX = CX(326),
+             PX = CX(34),
+             GX = CX(127),
+             NX = CX(777);
```

#### 814. `bundles/bloxd.io/main.js` (Changed code · before: `L18201-L18205` → after: `L18201-L18205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18201-L18205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18201-L18205) · [Before (L18201-L18205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18201-L18205)

```diff
-           const qJ = !tJ.d && pJ(FJ.e.webgl_holdback_v1, gJ) && !(nJ.E && !0 === RJ.k.getItem(CJ.z)),
-             jJ = eJ.jc && !qJ,
-             IJ = eJ.jc && !jJ,
-             wJ = FJ.e.intel_gen9_lite_v1,
-             LJ = pJ(wJ, gJ) || !nJ.E && pJ(wJ, gJ, "wasm_webgpu_default");
+           const QX = !NX.d && bX(LX.d.webgl_holdback_v1, eX) && !(nX.I && !0 === PX.k.getItem(GX.B)),
+             TX = fX.rc && !QX,
+             uX = fX.rc && !TX,
+             jX = LX.d.intel_gen9_lite_v1,
+             SX = bX(jX, eX) || !nX.I && bX(jX, eX, "wasm_webgpu_default");
```

#### 815. `bundles/bloxd.io/main.js` (Changed code · before: `L18236` → after: `L18236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18236) · [Before (L18236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18236)

```diff
-               const WJ = null !== (eJ = null !== (sJ = (0, hJ.c)(JJ)) && void 0 !== sJ ? sJ : null === (nJ = /\bVersion\/(\d+)/.exec(JJ)) || void 0 === nJ ? void 0 : nJ[1]) && void 0 !== eJ ? eJ : null,
+               const AX = null !== (fX = null !== (aX = (0, dX.b)(XX)) && void 0 !== aX ? aX : null === (nX = /\bVersion\/(\d+)/.exec(XX)) || void 0 === nX ? void 0 : nX[1]) && void 0 !== fX ? fX : null,
```

#### 816. `bundles/bloxd.io/main.js` (Changed code · before: `L18238-L18239` → after: `L18238-L18239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18238-L18239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18238-L18239) · [Before (L18238-L18239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18238-L18239)

```diff
-               return null !== PJ && PJ >= EJ ? PJ : 27
-             }(navigator.userAgent, (0, SJ.c)(), JJ)
+               return null !== oX && oX >= ZX ? oX : 27
+             }(navigator.userAgent, (0, hX.b)(), XX)
```

#### 817. `bundles/bloxd.io/main.js` (Changed code · before: `L18243-L18244` → after: `L18243-L18244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18243-L18244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18243-L18244) · [Before (L18243-L18244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18243-L18244)

```diff
-             const ZJ = FJ.e.safari26_lite_v1;
-             return pJ(ZJ, gJ) || !sJ.A.includes(JJ) && pJ(ZJ, gJ, "iphone_lite_default") || !gJ && sJ.E.includes(JJ)
+             const RX = LX.d.safari26_lite_v1;
+             return bX(RX, eX) || !aX.s.includes(XX) && bX(RX, eX, "iphone_lite_default") || !eX && aX.w.includes(XX)
```

#### 818. `bundles/bloxd.io/main.js` (Changed code · before: `L18248` → after: `L18248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18248) · [Before (L18248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18248)

```diff
-             return sJ.H.includes(JJ) && pJ(FJ.e.safari27_lite_v1, gJ)
+             return aX.A.includes(XX) && bX(LX.d.safari27_lite_v1, eX)
```

#### 819. `bundles/bloxd.io/main.js` (Changed code · before: `L18253` → after: `L18253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18253) · [Before (L18253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18253)

```diff
-             return "string" === typeof ZJ && (pJ(FJ.e.gpu_class_webgl_v1, gJ, ZJ) || !gJ && HJ())
+             return "string" === typeof RX && (bX(LX.d.gpu_class_webgl_v1, eX, RX) || !eX && JX())
```

#### 820. `bundles/bloxd.io/main.js` (Changed code · before: `L18255` → after: `L18255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18255) · [Before (L18255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18255)

```diff
-         }, , , , , , , , , (JJ, ZJ, cJ) => {
+         }, , , , (XX, RX, CX) => {
```

#### 821. `bundles/bloxd.io/main.js` (Changed code · before: `L18257-L18258` → after: `L18257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18257) · [Before (L18257-L18258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18257-L18258)

```diff
-             c: () => SJ,
-             e: () => IJ,
+             b: () => hX,
```

#### 822. `bundles/bloxd.io/main.js` (Changed code · before: `L18261-L18264` → after: `L18260-L18263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18260-L18263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18260-L18263) · [Before (L18261-L18264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18261-L18264)

```diff
-             j: () => hJ,
-             l: () => wJ,
-             n: () => QJ,
-             r: () => GJ,
+             k: () => zX,
+             m: () => dX,
+             o: () => jX,
+             q: () => MX,
```

#### 823. `bundles/bloxd.io/main.js` (Changed code · before: `L18266` → after: `L18265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18265) · [Before (L18266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18266)

```diff
-             y: () => kJ,
+             x: () => UX,
```

#### 824. `bundles/bloxd.io/main.js` (Changed code · before: `L18269` → after: `L18268-L18269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18268-L18269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18268-L18269) · [Before (L18269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18269)

```diff
-             E: () => dJ
+             E: () => kX,
+             I: () => yX
```

#### 825. `bundles/bloxd.io/main.js` (Changed code · before: `L18271-L18275` → after: `L18271-L18275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18271-L18275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18271-L18275) · [Before (L18271-L18275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18271-L18275)

```diff
-           var eJ = cJ(680),
-             sJ = cJ(701),
-             nJ = cJ(119),
-             WJ = cJ(704),
-             PJ = cJ(80);
+           var fX = CX(713),
+             aX = CX(740),
+             nX = CX(148),
+             AX = CX(748),
+             oX = CX(104);
```

#### 826. `bundles/bloxd.io/main.js` (Changed code · before: `L18307` → after: `L18307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18307) · [Before (L18307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18307)

```diff
-             return "wasm" === ZJ || "js" === ZJ ? ZJ : null
+             return "wasm" === RX || "js" === RX ? RX : null
```

#### 827. `bundles/bloxd.io/main.js` (Changed code · before: `L18314` → after: `L18314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18314) · [Before (L18314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18314)

```diff
-               outsideShare: !ZJ && JJ.bucket >= (cJ = JJ.share, wJ(cJ) ? cJ : FJ)
+               outsideShare: !RX && XX.bucket >= (CX = XX.share, jX(CX) ? CX : LX)
```

#### 828. `bundles/bloxd.io/main.js` (Changed code · before: `L18373-L18374` → after: `L18373-L18374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18373-L18374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18373-L18374) · [Before (L18373-L18374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18373-L18374)

```diff
-             const cJ = Number((0, sJ.j)(JJ, CJ) || NaN);
-             return wJ(cJ) ? cJ : ZJ
+             const CX = Number((0, aX.k)(XX, GX) || NaN);
+             return jX(CX) ? CX : RX
```

#### 829. `bundles/bloxd.io/main.js` (Changed code · before: `L18386` → after: `L18386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18386) · [Before (L18386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18386)

```diff
-               const ZJ = (0, sJ.h)(),
+               const RX = (0, aX.g)(),
```

#### 830. `bundles/bloxd.io/main.js` (Changed code · before: `L18389` → after: `L18389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18389) · [Before (L18389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18389)

```diff
-                   const cJ = Number(null !== (ZJ = (0, sJ.j)(JJ, RJ)) && void 0 !== ZJ ? ZJ : NaN);
+                   const CX = Number(null !== (RX = (0, aX.k)(XX, PX)) && void 0 !== RX ? RX : NaN);
```

#### 831. `bundles/bloxd.io/main.js` (Changed code · before: `L18403` → after: `L18403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18403) · [Before (L18403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18403)

```diff
-                 SJ = (0, eJ.P)("wasm").filter((JJ => !0 !== JJ.unconfirmed)).length,
+                 hX = (0, fX.U)("wasm").filter((XX => !0 !== XX.unconfirmed)).length,
```

#### 832. `bundles/bloxd.io/main.js` (Changed code · before: `L18417` → after: `L18417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18417) · [Before (L18417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18417)

```diff
-                   killsDeclined: qJ || null !== FJ && "kills" === (0, sJ.i)(tJ, ZJ),
+                   killsDeclined: QX || null !== LX && "kills" === (0, aX.h)(NX, RX),
```

#### 833. `bundles/bloxd.io/main.js` (Changed code · before: `L18421` → after: `L18421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18421) · [Before (L18421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18421)

```diff
-                   rule: (0, WJ.j)()
+                   rule: (0, AX.g)()
```

#### 834. `bundles/bloxd.io/main.js` (Changed code · before: `L18423` → after: `L18423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18423) · [Before (L18423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18423)

```diff
-               if (qJ && (0, sJ.g)(tJ, "kills", ZJ), pJ && SJ >= 2 && "wasm" === (null === (JJ = jJ.rule) || void 0 === JJ ? void 0 : JJ.client)) {
+               if (QX && (0, aX.f)(NX, "kills", RX), bX && hX >= 2 && "wasm" === (null === (XX = TX.rule) || void 0 === XX ? void 0 : XX.client)) {
```

#### 835. `bundles/bloxd.io/main.js` (Changed code · before: `L18428` → after: `L18428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18428) · [Before (L18428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18428)

```diff
-                 "wasm" === JJ.client && "rule" === JJ.reason && (0, WJ.v)("pageKill")
+                 "wasm" === XX.client && "rule" === XX.reason && (0, AX.o)("pageKill")
```

#### 836. `bundles/bloxd.io/main.js` (Changed code · before: `L18437` → after: `L18437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18437) · [Before (L18437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18437)

```diff
-             vJ = "undefined" !== typeof window && "reload" === (0, eJ.y)(),
+             BX = "undefined" !== typeof window && "reload" === (0, fX.u)(),
```

#### 837. `bundles/bloxd.io/main.js` (Changed code · before: `L18443-L18444` → after: `L18443-L18444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18443-L18444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18443-L18444) · [Before (L18443-L18444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18443-L18444)

```diff
-             if (aJ || (0, sJ.p)(JJ, gJ, ZJ, jJ) || vJ && (0, sJ.p)((0, sJ.h)(), pJ, ZJ, qJ)) return !1;
-             if (!(0, sJ.l)(gJ, ZJ, jJ)) return !1;
+             if (pX || (0, aX.p)(XX, eX, RX, TX) || BX && (0, aX.p)((0, aX.g)(), bX, RX, QX)) return !1;
+             if (!(0, aX.o)(eX, RX, TX)) return !1;
```

#### 838. `bundles/bloxd.io/main.js` (Changed code · before: `L18447` → after: `L18447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18447) · [Before (L18447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18447)

```diff
-               null === (cJ = (0, sJ.h)()) || void 0 === cJ || cJ.setItem(pJ, String(ZJ))
+               null === (CX = (0, aX.g)()) || void 0 === CX || CX.setItem(bX, String(RX))
```

#### 839. `bundles/bloxd.io/main.js` (Changed code · before: `L18457` → after: `L18457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18457) · [Before (L18457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18457)

```diff
-             "wasm" === VJ.client && "rule" === VJ.reason && (0, WJ.v)("decline")
+             "wasm" === UX.client && "rule" === UX.reason && (0, AX.o)("decline")
```

#### 840. `bundles/bloxd.io/main.js` (Changed code · before: `L18459` → after: `L18459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18459) · [Before (L18459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18459)

```diff
-         }, , , , (JJ, ZJ, cJ) => {
+         }, , , (XX, RX, CX) => {
```

#### 841. `bundles/bloxd.io/main.js` (Changed code · before: `L18463-L18470` → after: `L18463-L18467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18463-L18467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18463-L18467) · [Before (L18463-L18470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18463-L18470)

```diff
-             C: () => RZ,
-             E: () => WZ,
-             H: () => jJ,
-             J: () => FZ,
-             N: () => sZ,
-             P: () => lJ,
-             R: () => uJ,
-             T: () => tZ,
+             F: () => AR,
+             I: () => TX,
+             M: () => LR,
+             Q: () => aR,
+             U: () => lX,
```

#### 842. `bundles/bloxd.io/main.js` (Changed code · before: `L18472-L18473` → after: `L18469-L18470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18469-L18470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18469-L18470) · [Before (L18472-L18473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18472-L18473)

```diff
-             Y: () => kJ,
-             cb: () => dJ,
+             c: () => NX,
+             db: () => gX,
```

#### 843. `bundles/bloxd.io/main.js` (Changed code · before: `L18475-L18477` → after: `L18472-L18474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18472-L18474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18472-L18474) · [Before (L18475-L18477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18475-L18477)

```diff
-             fb: () => TJ,
-             g: () => OJ,
-             ib: () => UJ,
+             h: () => DX,
+             hb: () => xX,
+             jb: () => FX,
```

#### 844. `bundles/bloxd.io/main.js` (Changed code · before: `L18481` → after: `L18477-L18479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18477-L18479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18477-L18479) · [Before (L18481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18481)

```diff
-             n: () => BJ,
+             o: () => IX,
+             q: () => dR,
+             qb: () => tX,
```

#### 845. `bundles/bloxd.io/main.js` (Changed code · before: `L18484-L18485` → after: `L18484-L18485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18484-L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18484-L18485) · [Before (L18484-L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18484-L18485)

```diff
-             x: () => YJ,
-             y: () => rJ
+             wb: () => OX,
+             x: () => nR
```

#### 846. `bundles/bloxd.io/main.js` (Changed code · before: `L18487-L18493` → after: `L18487-L18493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18487-L18493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18487-L18493) · [Before (L18487-L18493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18487-L18493)

```diff
-           var eJ = cJ(378),
-             sJ = cJ(646),
-             nJ = cJ(685),
-             WJ = cJ(119),
-             PJ = cJ(31),
-             xJ = cJ(689),
-             FJ = cJ(699);
+           var fX = CX(395),
+             aX = CX(691),
+             nX = CX(720),
+             AX = CX(148),
+             oX = CX(34),
+             iX = CX(723),
+             LX = CX(733);
```

#### 847. `bundles/bloxd.io/main.js` (Changed code · before: `L18596` → after: `L18596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18596) · [Before (L18596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18596)

```diff
-                 zJ = "reload" === rJ() ? ZJ : {
+                 VX = "reload" === HX() ? RX : {
```

#### 848. `bundles/bloxd.io/main.js` (Changed code · before: `L18641` → after: `L18641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18641) · [Before (L18641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18641)

```diff
-                 } = null !== (JJ = null === cJ || void 0 === cJ ? void 0 : cJ.snapshot) && void 0 !== JJ ? JJ : {};
+                 } = null !== (XX = null === CX || void 0 === CX ? void 0 : CX.snapshot) && void 0 !== XX ? XX : {};
```

#### 849. `bundles/bloxd.io/main.js` (Changed code · before: `L18644` → after: `L18644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18644) · [Before (L18644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18644)

```diff
-                 texturePack: "string" === typeof eJ ? eJ : null
+                 texturePack: "string" === typeof fX ? fX : null
```

#### 850. `bundles/bloxd.io/main.js` (Changed code · before: `L18680` → after: `L18680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18680) · [Before (L18680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18680)

```diff
-             }(JJ) ? JJ : null
+             }(XX) ? XX : null
```

#### 851. `bundles/bloxd.io/main.js` (Changed code · before: `L18688` → after: `L18688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18688) · [Before (L18688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18688)

```diff
-             return null === JJ || "string" === typeof JJ && (0, eJ.Sc)(JJ)
+             return null === XX || "string" === typeof XX && (0, fX.ad)(XX)
```

#### 852. `bundles/bloxd.io/main.js` (Changed code · before: `L18693` → after: `L18693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18693) · [Before (L18693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18693)

```diff
-             return eZ(JJ) ? JJ : null
+             return fR(XX) ? XX : null
```

#### 853. `bundles/bloxd.io/main.js` (Changed code · before: `L18703` → after: `L18703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18703) · [Before (L18703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18703)

```diff
-             return Array.isArray(JJ) ? JJ : []
+             return Array.isArray(XX) ? XX : []
```

#### 854. `bundles/bloxd.io/main.js` (Changed code · before: `L18746-L18747` → after: `L18746-L18747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18746-L18747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18746-L18747) · [Before (L18746-L18747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18746-L18747)

```diff
-                 release: String(sJ.d),
-                 build: (0, FJ.d)()
+                 release: String(aX.c),
+                 build: (0, LX.f)()
```

#### 855. `bundles/bloxd.io/main.js` (Changed code · before: `L18752` → after: `L18752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18752) · [Before (L18752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18752)

```diff
-                 JJ.hiddenAt = cJ.visible ? null : null !== (eJ = JJ.hiddenAt) && void 0 !== eJ ? eJ : cJ.beatAt;
+                 XX.hiddenAt = CX.visible ? null : null !== (fX = XX.hiddenAt) && void 0 !== fX ? fX : CX.beatAt;
```

#### 856. `bundles/bloxd.io/main.js` (Changed code · before: `L18808-L18811` → after: `L18808-L18811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18808-L18811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18808-L18811) · [Before (L18808-L18811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18808-L18811)

```diff
-               deviceMemory: null !== (JJ = navigator.deviceMemory) && void 0 !== JJ ? JJ : null,
-               cores: null !== (ZJ = navigator.hardwareConcurrency) && void 0 !== ZJ ? ZJ : null,
-               jsHeapMiB: cJ ? tZ(cJ.Qq) : null,
-               jsHeapLimitMiB: cJ ? tZ(cJ.lq) : null
+               deviceMemory: null !== (XX = navigator.deviceMemory) && void 0 !== XX ? XX : null,
+               cores: null !== (RX = navigator.hardwareConcurrency) && void 0 !== RX ? RX : null,
+               jsHeapMiB: CX ? NR(CX.nS) : null,
+               jsHeapLimitMiB: CX ? NR(CX.bS) : null
```

#### 857. `bundles/bloxd.io/main.js` (Changed code · before: `L18832` → after: `L18832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/main.js#L18832) · [Before (L18832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/main.js#L18832)

```diff
-         }, , , , , (JJ, ZJ, cJ) => {
+         }, , , , , , , (XX, RX, CX) => {
```
