# Changed — Bundle Modifications Report (Part 072 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `72 / 119` (**393** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (451 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a)

#### 447. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7934` → after: `L7872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR7872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7872) · [Before (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7934)

```diff
-     var Kx = Hx(12047);
+     var dT = NT(12068);
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7949` → after: `L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR7887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7887) · [Before (L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7949)

```diff
-         const Tx = null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : "",
+         const VT = null !== (wT = null === (NT = dT.i[TT]) || void 0 === NT ? void 0 : NT.name) && void 0 !== wT ? wT : "",
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7951-L7952` → after: `L7889-L7890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L7889-L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7889-L7890) · [Before (L7951-L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7951-L7952)

```diff
-           hx = null !== (Bx = this.averages[Tx]) && void 0 !== Bx ? Bx : this.averages[px],
-           Px = null !== (ox = null !== (fx = null === hx || void 0 === hx ? void 0 : hx[0]) && void 0 !== fx ? fx : rx[px]) && void 0 !== ox ? ox : 0 === (null === hx || void 0 === hx ? void 0 : hx.length) ? null : vx;
+           mT = null !== (xT = this.averages[VT]) && void 0 !== xT ? xT : this.averages[hT],
+           WT = null !== (YT = null !== (GT = null === mT || void 0 === mT ? void 0 : mT[0]) && void 0 !== GT ? GT : yT[hT]) && void 0 !== YT ? YT : 0 === (null === mT || void 0 === mT ? void 0 : mT.length) ? null : rT;
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7957` → after: `L7895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR7895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7895) · [Before (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7957)

```diff
-         for (let Ex = 1; Ex < 65536; Ex++) void 0 !== Kx.h[Ex] && null !== this.get(Ex) && (xx[Ex] = 1);
+         for (let wT = 1; wT < 65536; wT++) void 0 !== dT.i[wT] && null !== this.get(wT) && (TT[wT] = 1);
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7964` → after: `L7902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR7902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L7902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7902) · [Before (L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7964)

```diff
-           }(Kx, rx === Bx ? Kx : rx, vx === Bx ? Kx : vx),
+           }(dT, yT === xT ? dT : yT, rT === xT ? dT : rT),
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f7674cc5ab0478f29eb6b7140200fab7be849791eca2b2b4dd166949b40eeea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f7674cc5ab0478f29eb6b7140200fab7be849791eca2b2b4dd166949b40eeeaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f7674cc5ab0478f29eb6b7140200fab7be849791eca2b2b4dd166949b40eeea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L4)

```diff
-   64613: (xx, Ex, Hx) => {
+   64592: (TT, wT, NT) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L4-L147` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L4) · [Before (L4-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L4-L147)

```diff
-   40687: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Yx,
-       g: () => dx,
-       h: () => Px,
-       i: () => ux,
-       l: () => hx,
-       n: () => Gx,
-       p: () => Sx
-     });
-     var Kx = Hx(37471),
-       rx = Hx(4058),
-       vx = Hx(4066),
-       Bx = Hx(11376),
-       ox = Hx(1766),
-       fx = Hx(40256),
- ... (128 more removed lines; see GitHub link above)
+   64599: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L154` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L11) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L154)

```diff
-         shopTab: "Basic Blocks"
+         shopTab: "Lucky Blocks"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L161-L163` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L18-L20) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L161-L163)

```diff
-     var rx = Hx(76),
-       vx = Hx(64172),
-       Bx = Hx(468);
+     var yT = NT(78),
+       rT = NT(64126),
+       xT = NT(433);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L167` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L24) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L167)

```diff
-       return `${"Basic"===Ex?"":`${Ex} `}${"Simple"===xx?"":`${xx} `}Lucky Block`
+       return `${"Basic"===wT?"":`${wT} `}${"Simple"===TT?"":`${TT} `}Lucky Block`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L180` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L37) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L180)

```diff
-       Px = [...["Red", "Blue", "Green", "Yellow"].map((xx => `${(0,Bx.R)(xx)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", px, ...hx];
+       WT = [...["Red", "Blue", "Green", "Yellow"].map((TT => `${(0,xT.S)(TT)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", hT, ...mT];
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L185` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L42) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L185)

```diff
-     var jx = Hx(735);
+     var FT = NT(727);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L201-L203` → after: `L58-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L58-L60) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L201-L203)

```diff
-       length: jx.m - jx.j
-     }, ((xx, Ex) => jx.j + Ex)), ...Array.from({
-       length: jx.j
+       length: FT.i - FT.h
+     }, ((TT, wT) => FT.h + wT)), ...Array.from({
+       length: FT.h
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L213` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L70) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L213)

```diff
-         (null === Kx || void 0 === Kx ? void 0 : Kx.name) === xx && (null !== (Ex = Kx.amount) && void 0 !== Ex ? Ex : 1) <= 1 && Gx(xx) && this.pending.set(Hx, xx)
+         (null === dT || void 0 === dT ? void 0 : dT.name) === TT && (null !== (wT = dT.amount) && void 0 !== wT ? wT : 1) <= 1 && DT(TT) && this.pending.set(NT, TT)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L216` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L73) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L216)

```diff
-         Ex < jx.j && null === this.inventory.itemAt(Ex) && Gx(xx) && this.refill(Ex, xx)
+         wT < FT.h && null === this.inventory.itemAt(wT) && DT(TT) && this.refill(wT, TT)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L229` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L86) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L229)

```diff
-             if (!ox || Bx < jx.j && Ex !== Hx) continue;
+             if (!YT || xT < FT.h && wT !== NT) continue;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L242-L244` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L99-L101) · [Before (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L242-L244)

```diff
-     var ux = Hx(4058),
-       ax = Hx(89),
-       Rx = Hx(1311),
+     var MT = NT(64133),
+       uT = NT(93),
+       fT = NT(1318),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L260-L268` → after: `L117-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L117-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L117-L125) · [Before (L260-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L260-L268)

```diff
-     var wx = Hx(452),
-       Dx = Hx(4028),
-       Fx = Hx(25),
-       Xx = Hx(4921),
-       qx = Hx(2557),
-       gx = Hx(40687),
-       Vx = Hx(1700);
-     var Ix = Hx(4631),
-       lx = Hx(1482);
+     var gT = NT(425),
+       eT = NT(4081),
+       LT = NT(26),
+       ET = NT(5002),
+       iT = NT(2628),
+       cT = NT(40474),
+       KT = NT(1763);
+     var jT = NT(4536),
+       PT = NT(1513);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L270-L272` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L127-L129) · [Before (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L270-L272)

```diff
-       Basic: Bx.A.whiteUiText,
-       Rare: Bx.A.goldUiText,
-       Super: Bx.A.cyanUiText
+       Basic: xT.y.whiteUiText,
+       Rare: xT.y.goldUiText,
+       Super: xT.y.cyanUiText
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L293` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L150) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L293)

```diff
-       } = (0, Fx.j)(["openEverythingMenuName"]), cx = (0, Xx.b)(), [Tx, px] = (0, rx.useState)(vx), [hx, Px] = (0, rx.useState)(null), [Zx, jx] = (0, rx.useState)(0), [Yx, Sx] = (0, rx.useState)([]), dx = (0, rx.useRef)(vx), Gx = (0, rx.useRef)(!1), ux = (0, rx.useRef)(null), Rx  … [truncated]
+       } = (0, LT.i)(["openEverythingMenuName"]), oT = (0, ET.c)(), [VT, hT] = (0, yT.useState)(rT), [mT, WT] = (0, yT.useState)(null), [BT, FT] = (0, yT.useState)(0), [RT, ST] = (0, yT.useState)([]), AT = (0, yT.useRef)(rT), DT = (0, yT.useRef)(!1), MT = (0, yT.useRef)(null), fT  … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L297` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L154) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L297)

```diff
-         const Ex = cx || Yx.length > 0 || (0, Ix.b)() ? 0 : (Hx = vx - xx, Kx = !Gx.current, Hx <= 0 || !Kx && Hx < 40 ? 0 : Math.min(4, Math.ceil(Hx / 30)));
+         const wT = oT || RT.length > 0 || (0, jT.c)() ? 0 : (NT = rT - TT, dT = !DT.current, NT <= 0 || !dT && NT < 40 ? 0 : Math.min(4, Math.ceil(NT / 30)));
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L317` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L174) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L317)

```diff
-           const Hx = Bx.e.clamp((Ex - ox) / 600, 0, 1);
+           const NT = xT.d.clamp((wT - YT) / 600, 0, 1);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L326` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L183) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L326)

```diff
-           const Hx = null !== (Ex = ox.find((Ex => xx < Qx(Ex)))) && void 0 !== Ex ? Ex : "Super";
+           const NT = null !== (wT = YT.find((wT => TT < lT(wT)))) && void 0 !== wT ? wT : "Super";
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L329` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L186) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L329)

```diff
-             progress: Bx.e.clamp(xx / Qx(Hx), 0, 1)
+             progress: xT.d.clamp(TT / lT(NT), 0, 1)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L346` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L203) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L346)

```diff
-                 transform: `scaleX(${bx.progress})`
+                 transform: `scaleX(${UT.progress})`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L351` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L208) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L351)

```diff
-                 animationDelay: `${null!==(Ex=null===hx||void 0===hx?void 0:hx.delayMs)&&void 0!==Ex?Ex:0}ms`
+                 animationDelay: `${null!==(wT=null===mT||void 0===mT?void 0:mT.delayMs)&&void 0!==wT?wT:0}ms`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L357` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L214) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L357)

```diff
-                 animationDelay: `${null!==(Kx=null===hx||void 0===hx?void 0:hx.delayMs)&&void 0!==Kx?Kx:0}ms`
+                 animationDelay: `${null!==(dT=null===mT||void 0===mT?void 0:mT.delayMs)&&void 0!==dT?dT:0}ms`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L359` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L216) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L359)

```diff
-               children: (0, lx.jsx)(qx.e, {
+               children: (0, PT.jsx)(iT.b, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L363` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L220) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L363)

```diff
-             }, null !== (Hx = null === hx || void 0 === hx ? void 0 : hx.id) && void 0 !== Hx ? Hx : 0), (0, lx.jsx)("span", {
+             }, null !== (NT = null === mT || void 0 === mT ? void 0 : mT.id) && void 0 !== NT ? NT : 0), (0, PT.jsx)("span", {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L366` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L223) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L366)

```diff
-             }), Dx && (0, lx.jsx)(Vx.c, {
+             }), eT && (0, PT.jsx)(KT.d, {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L396` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L253) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L396)

```diff
-           transform: `translate(${Bx}px, ${ox}px) scale(0.3)`,
+           transform: `translate(${xT}px, ${YT}px) scale(0.3)`,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L399` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L256) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L399)

```diff
-           transform: `translate(${fx}px, ${cx}px) scale(1.3)`,
+           transform: `translate(${GT}px, ${oT}px) scale(1.3)`,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L403` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L260) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L403)

```diff
-           transform: `translate(${rx.left}px, ${rx.top}px) scale(0.8)`,
+           transform: `translate(${yT.left}px, ${yT.top}px) scale(0.8)`,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L417` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L274) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L417)

```diff
-         children: (0, lx.jsx)(qx.e, {
+         children: (0, PT.jsx)(iT.b, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L423` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L280) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L423)

```diff
-     var ex = Hx(30);
+     var nT = NT(32);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L435` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L292) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L435)

```diff
-       return null !== (Ex = Lx[xx.split(" ")[0]]) && void 0 !== Ex ? Ex : "#e07bff"
+       return null !== (wT = JT[TT.split(" ")[0]]) && void 0 !== wT ? wT : "#e07bff"
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L458` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L315) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L458)

```diff
-         this.ap()
+         this.Xh()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L473` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L330) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L473)

```diff
-         Hx && this.ap()
+         NT && this.Xh()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L479-L483` → after: `L336-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L336-L340) · [Before (L479-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L479-L483)

```diff
-         }, ex.l.ap(mx, this.view)
-       }
-     }
-     var ix = Hx(1766),
-       zx = Hx(64541);
+         }, nT.h.Xh(vT, this.view)
+       }
+     }
+     var ZT = NT(1826),
+       IT = NT(64511);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L492` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L349) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L492)

```diff
-         Kx(null !== (xx = null === (Hx = (0, zx.d)(Ex.slot)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect()) && void 0 !== xx ? xx : null)
+         dT(null !== (TT = null === (NT = (0, IT.d)(wT.slot)) || void 0 === NT ? void 0 : NT.getBoundingClientRect()) && void 0 !== TT ? TT : null)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L518` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L375) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L518)

```diff
-           const Bx = null !== (rx = null !== (vx = document.querySelector(".BottomMiddleElements")) && void 0 !== vx ? vx : document.querySelector(".InGameUi")) && void 0 !== rx ? rx : document.body;
+           const xT = null !== (yT = null !== (rT = document.querySelector(".BottomMiddleElements")) && void 0 !== rT ? rT : document.querySelector(".InGameUi")) && void 0 !== yT ? yT : document.body;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L547-L550` → after: `L404-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L404-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L404-L413) · [Before (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L547-L550)

```diff
-           localPlayerId: fx
-         } = Bx,
-         cx = null;
-       const Tx = new dx({
+         localPlayerId: GT
+       } = xT;
+       const oT = new MT.b({
+           wallet: !1,
+           mapImageDir: "luckyBedwars",
+           boardTitleKey: "mode_lucky",
+           noTierLossKey: "gearKeptItemsLost",
+           matchEvents: !0
+         }),
+         VT = new AT({
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L563` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L426) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L563)

```diff
-           placeAgainstBeds: (0, vx.e)()
+           placeAgainstBeds: (0, rT.d)()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L566` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L429) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L566)

```diff
-           ox = xx, cx = (0, ux.O)((0, rx.createElement)(rx.Fragment, null, (0, rx.createElement)(kx), (0, rx.createElement)(sx, {
+           YT = TT, oT.open(YT, (0, yT.createElement)(yT.Fragment, null, (0, yT.createElement)(sT), (0, yT.createElement)(HT, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L571-L575` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L434-L437) · [Before (L571-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L571-L575)

```diff
-           var xx;
-           null === (xx = cx) || void 0 === xx || xx()
-         },
-         zp: () => {
-           Tx.zp(), px.zp()
+           oT.close()
+         },
+         wm: () => {
+           VT.wm(), hT.wm()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L578` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L440) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L578)

```diff
-           "luckyGearUpgrade" === xx && px.Lp(Ex)
+           "luckyGearUpgrade" !== TT ? oT.Qh(TT, wT) : hT.Qh(wT)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L595-L620` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80cR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7b47dfa7523b63ed5a6e46cb9470244e4d265caf6ca912f7a8e689bae4f7e80c) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L457-L459) · [Before (L595-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L595-L620)

```diff
-   64172: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => ox
-     });
-     var Kx = Hx(468),
-       rx = Hx(40937),
-       vx = Hx(42675);
-     const Bx = ["Leaf Bed", "_Leaf Bed Head", ...Kx.Uc.flatMap((xx => [`${xx} Bed`, `_${xx} Bed Head`, `${xx} Strongbed`, `_${xx} Strongbed Head`]))];
- 
-     function ox() {
-       let xx;
-       return {
-         onCreate(Ex) {
-           xx = Ex
-         },
-         altVetoBlocks: Bx,
- ... (10 more removed lines; see GitHub link above)
+   64511: (TT, wT, NT) => {
+     function dT(TT) {
+       return document.querySelector(`.HotBar [data-inven-idx="${TT}"]`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c34b5bb8ea210b3200e9f8a58f940133b77af347367b700f57f091f572ddfacb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c34b5bb8ea210b3200e9f8a58f940133b77af347367b700f57f091f572ddfacbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c34b5bb8ea210b3200e9f8a58f940133b77af347367b700f57f091f572ddfacb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js#L4)

```diff
-   64623: (xx, Ex, Hx) => {
+   64605: (TT, wT, NT) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-164f5499516c06a2a58624d4d55132749302c9f9a02ccd7288c65689293571b1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-164f5499516c06a2a58624d4d55132749302c9f9a02ccd7288c65689293571b1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-164f5499516c06a2a58624d4d55132749302c9f9a02ccd7288c65689293571b1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L4)

```diff
-   64632: (xx, Ex, Hx) => {
+   64614: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-164f5499516c06a2a58624d4d55132749302c9f9a02ccd7288c65689293571b1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-164f5499516c06a2a58624d4d55132749302c9f9a02ccd7288c65689293571b1) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L8)

```diff
-     var Kx = Hx(30);
+     var dT = NT(32);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-164f5499516c06a2a58624d4d55132749302c9f9a02ccd7288c65689293571b1R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-164f5499516c06a2a58624d4d55132749302c9f9a02ccd7288c65689293571b1) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L16)

```diff
-           Ex || "Workbench" !== rx.getMetaInfo(ox).rootName || Kx.l.ap("toggleMenu", "inventory|Workbench")
+           wT || "Workbench" !== yT.getMetaInfo(YT).rootName || dT.h.Xh("toggleMenu", "inventory|Workbench")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L4)

```diff
-   37679: (xx, Ex, Hx) => {
+   37589: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L8` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L8)

```diff
-       f: () => Sx,
+       e: () => ST,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L10-L11` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L13) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L10-L11)

```diff
-       h: () => Yx,
-       j: () => fx,
+       i: () => RT,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L13-L15` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L15-L16) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L13-L15)

```diff
-       o: () => Tx,
-       q: () => px,
-       t: () => Gx,
+       n: () => oT,
+       r: () => VT,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L17-L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L18) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L17-L18)

```diff
-       v: () => ax,
-       z: () => hx
+       w: () => DT
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L20-L24` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L20-L24) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L20-L24)

```diff
-     var Kx = Hx(76),
-       rx = Hx(4629),
-       vx = Hx(4149),
-       Bx = Hx(30),
-       ox = Hx(6116);
+     var dT = NT(78),
+       yT = NT(4720),
+       rT = NT(4203),
+       xT = NT(32),
+       YT = NT(6174);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L31)

```diff
-       const [Ex] = (0, rx.d)(), [Hx, vx] = (0, Kx.useState)(!1);
+       const [wT] = (0, yT.e)(), [NT, rT] = (0, dT.useState)(!1);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L34-L35)

```diff
-         const Ex = document.querySelector(`.${cx}`),
-           Hx = document.querySelector(`.${Tx}`),
+         const wT = document.querySelector(`.${oT}`),
+           NT = document.querySelector(`.${VT}`),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L51)

```diff
-     const Px = `.InGameUi .${cx}`,
+     const WT = `.InGameUi .${oT}`,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L53-L54)

```diff
-       jx = `.InGameUi .${Tx}`,
-       Yx = `${jx} .${ox.d}`,
+       FT = `.InGameUi .${VT}`,
+       RT = `${FT} .${YT.c}`,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L71)

```diff
-         return xx.getBoundingClientRect().bottom > Ex.top && 0 !== (null === (Hx = xx.closest(`.${ox.h}-exit`)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().height) && tx(xx, Ex)
+         return TT.getBoundingClientRect().bottom > wT.top && 0 !== (null === (NT = TT.closest(`.${YT.h}-exit`)) || void 0 === NT ? void 0 : NT.getBoundingClientRect().height) && kT(TT, wT)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L76)

```diff
-       return Array.from(xx.querySelectorAll(`:scope > .${ox.h} .NotificationToast`))
+       return Array.from(TT.querySelectorAll(`:scope > .${YT.h} .NotificationToast`))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L105)

```diff
-           cx((Kx => Kx.top === xx && Kx.bottom === Ex && Kx.belowToasts === Hx ? Kx : {
+           oT((dT => dT.top === TT && dT.bottom === wT && dT.belowToasts === NT ? dT : {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L114)

```diff
-           const rx = null !== (Hx = null === Ex || void 0 === Ex || null === (Kx = Ex.offsetParent) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().top) && void 0 !== Hx ? Hx : 0;
+           const yT = null !== (NT = null === wT || void 0 === wT || null === (dT = wT.offsetParent) || void 0 === dT ? void 0 : dT.getBoundingClientRect().top) && void 0 !== NT ? NT : 0;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L127)

```diff
-                 Bx = null === (Ex = hx) || void 0 === Ex ? void 0 : Ex.closest(`.${px}`);
+                 xT = null === (wT = mT) || void 0 === wT ? void 0 : wT.closest(`.${hT}`);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L141)

```diff
-           Sx(ax(Math.max(null !== (Ex = null === Rx || void 0 === Rx ? void 0 : Rx.getBoundingClientRect().bottom) && void 0 !== Ex ? Ex : 0, ...dx.map((xx => xx.getBoundingClientRect().bottom)))), Bx, Tx)
+           ST(uT(Math.max(null !== (wT = null === fT || void 0 === fT ? void 0 : fT.getBoundingClientRect().bottom) && void 0 !== wT ? wT : 0, ...AT.map((TT => TT.getBoundingClientRect().bottom)))), xT, VT)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L146)

```diff
-         const Ax = (0, Bx.p)(vx.h, Rx);
+         const XT = (0, xT.i)(rT.f, fT);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L156)

```diff
-   64141: (xx, Ex, Hx) => {
+   64100: (TT, wT, NT) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L159)

```diff
-       f: () => Bx,
+       g: () => xT,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L161-L162` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L161) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L161-L162)

```diff
-       l: () => cx,
-       m: () => px,
+       j: () => oT,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L164` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L163-L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L164)

```diff
-       o: () => Tx
+       r: () => mT,
+       t: () => VT
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L255)

```diff
-   64638: (xx, Ex, Hx) => {
+   64617: (TT, wT, NT) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L259-L261` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L259-L261) · [Before (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L259-L261)

```diff
-     var Kx = Hx(76),
-       rx = Hx(4058),
-       vx = Hx(64643);
+     var dT = NT(78),
+       yT = NT(4103),
+       rT = NT(64622);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L270)

```diff
-         this.api = xx, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new vx.l(xx)
+         this.api = TT, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new rT.o(TT)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L279)

```diff
-           Hx = new vx.j,
+           NT = new rT.l,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L285)

```diff
-         const rx = `${ox.indexOf(Ex)}|${Kx.join(",")}`;
+         const yT = `${YT.indexOf(wT)}|${dT.join(",")}`;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L292-L293` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L292-L293) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L292-L293)

```diff
-     var cx = Hx(30),
-       Tx = Hx(64284);
+     var oT = NT(32),
+       VT = NT(64257);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L305)

```diff
-         null === this.holdTimeout ? (this.card = xx, cx.l.ap(px, xx, !0), "task" === xx[0] && xx[4] && (this.holdTimeout = setTimeout((() => {
+         null === this.holdTimeout ? (this.card = TT, oT.h.Xh(hT, TT, !0), "task" === TT[0] && TT[4] && (this.holdTimeout = setTimeout((() => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L315)

```diff
-         cx.l.ap(hx, xx, !0)
+         oT.h.Xh(mT, TT, !0)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L318)

```diff
-         cx.l.ap(Px, xx, !0)
+         oT.h.Xh(WT, TT, !0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L329)

```diff
-         (0, Tx.d)(Ex, !rx), rx && (0, Tx.b)(Ex, Math.round(100 * Kx.x) / 100, Math.round(100 * Kx.y) / 100)
+         (0, VT.e)(wT, !yT), yT && (0, VT.d)(wT, Math.round(100 * dT.x) / 100, Math.round(100 * dT.y) / 100)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L332-L335` → after: `L332-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L332-L335) · [Before (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L332-L335)

```diff
-     var jx = Hx(2557),
-       Yx = Hx(1766),
-       Sx = Hx(1391),
-       dx = Hx(1482);
+     var FT = NT(2628),
+       RT = NT(1826),
+       ST = NT(1414),
+       AT = NT(1513);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L340)

```diff
-       return (0, Yx.g)(hx, (() => {
+       return (0, RT.i)(mT, (() => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L348)

```diff
-       })), (0, Yx.g)(Px, (xx => {
+       })), (0, RT.i)(WT, (TT => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L359) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L359)

```diff
-               "--ob-pop-drift": `${xx.driftRem}rem`
+               "--ob-pop-drift": `${TT.driftRem}rem`
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L403)

```diff
-       } = (0, Sx.J)(), [vx, Bx, ox, fx] = Ex, cx = Object.hasOwn(ax, vx) ? rx(ax[vx]) : vx, Tx = (0, Kx.useRef)(Hx);
+       } = (0, ST.G)(), [rT, xT, YT, GT] = wT, oT = Object.hasOwn(uT, rT) ? yT(uT[rT]) : rT, VT = (0, dT.useRef)(NT);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L442)

```diff
-               children: (0, dx.jsx)(jx.e, {
+               children: (0, AT.jsx)(FT.b, {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L451)

```diff
-               children: (0, dx.jsx)(jx.e, {
+               children: (0, AT.jsx)(FT.b, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L460)

```diff
-     var tx = Hx(1311),
+     var kT = NT(1318),
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L462)

```diff
-       bx = Hx(37679);
+       UT = NT(37589);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L540) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L540)

```diff
-       } = (0, Sx.J)(), [px, hx] = (0, Kx.useState)(null), Px = (0, bx.z)(px);
+       } = (0, ST.G)(), [hT, mT] = (0, dT.useState)(null), WT = (0, UT.E)(hT);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L559)

```diff
-             children: [(0, dx.jsx)(jx.e, {
+             children: [(0, AT.jsx)(FT.b, {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L614)

```diff
-               transform: `scaleX(${Kx>0?vx/Kx:0})`
+               transform: `scaleX(${dT>0?rT/dT:0})`
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L669` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L669) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L669)

```diff
-           Bx = xx, Tx = new fx(Bx), px = (0, rx.O)((0, Kx.createElement)(Kx.Fragment, null, (0, Kx.createElement)(nx, {
+           xT = TT, VT = new GT(xT), hT = (0, yT.W)((0, dT.createElement)(dT.Fragment, null, (0, dT.createElement)(bT, {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L682)

```diff
-             null === (Hx = Tx) || void 0 === Hx || Hx.Lp(Ex)
+             null === (NT = VT) || void 0 === NT || NT.Qh(wT)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L689` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L689) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L689)

```diff
-         zp: () => {
+         wm: () => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L710)

```diff
-   64643: (xx, Ex, Hx) => {
+   64622: (TT, wT, NT) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L713-L716` → after: `L714-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L714-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L714-L716) · [Before (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L713-L716)

```diff
-       g: () => fx,
-       i: () => Bx,
-       j: () => cx,
-       l: () => Tx
+       h: () => xT,
+       l: () => oT,
+       o: () => VT
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L718-L719` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L718-L719) · [Before (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L718-L719)

```diff
-     var Kx = Hx(64645),
-       rx = Hx(64141);
+     var dT = NT(64625),
+       yT = NT(64100);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L737)

```diff
-         let Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Kx.d;
+         let xT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : dT.b;
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L786) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L786)

```diff
-           (0, rx.l)(xx, Ex, Kx, Hx.size + .01, .12)
+           (0, yT.j)(TT, wT, dT, NT.size + .01, .12)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L812) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L812)

```diff
-         (0, rx.f)(xx, Ex, fx, cx, Bx)
+         (0, yT.g)(TT, wT, GT, oT, xT)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L827` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L827) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L827)

```diff
-   64284: (xx, Ex, Hx) => {
+   64257: (TT, wT, NT) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L829-L830` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L829-L830) · [Before (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L829-L830)

```diff
-       b: () => Bx,
-       d: () => vx
+       d: () => xT,
+       e: () => rT
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L850)

```diff
-       Kx.x === Ex && Kx.y === Hx || (Kx.x = Ex, Kx.y = Hx, xx.style.translate = `${Ex}vw ${Hx}vh`)
+       dT.x === wT && dT.y === NT || (dT.x = wT, dT.y = NT, TT.style.translate = `${wT}vw ${NT}vh`)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L853) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L853)

```diff
-   64645: (xx, Ex, Hx) => {
+   64625: (TT, wT, NT) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L855-L856) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L855-L856)

```diff
-       d: () => Bx,
-       g: () => px
+       b: () => xT,
+       e: () => hT
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L858-L860` → after: `L858-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L858-L860) · [Before (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L858-L860)

```diff
-     var Kx = Hx(12047),
-       rx = Hx(12082),
-       vx = Hx(12101);
+     var dT = NT(12068),
+       yT = NT(12083),
+       rT = NT(12105);
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L862` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L862) · [Before (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L862)

```diff
-       ox = (0, rx.d)([
+       YT = (0, yT.c)([
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L865` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L865) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L865)

```diff
-       fx = (0, rx.d)([
+       GT = (0, yT.c)([
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L868` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L868) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L868)

```diff
-       cx = (0, rx.d)([
+       oT = (0, yT.c)([
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L871) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L871)

```diff
-       Tx = [0, 1, 2, 3].map((xx => (0, rx.d)((0, rx.l)([
+       VT = [0, 1, 2, 3].map((TT => (0, yT.c)((0, yT.l)([
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L877` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L877) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L877)

```diff
-         sj: Ex,
+         xR: wT,
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L881-L882` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2fe198b97e46d8af06b04e21adcbcd5852aa5948dfe8a2d5e8bc279e0afae863) · [After (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L881-L882) · [Before (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L881-L882)

```diff
-       } = Kx.h[xx];
-       return void 0 !== Ex ? Ex : "CentreCross" === Hx ? ox : null !== rx && void 0 !== rx && rx.startsWith("torch") ? px.halfblockPlacement === vx.e.side ? Tx[px.rot - 1] : px.halfblockPlacement === vx.e.top ? cx : fx : Bx
+       } = dT.i[TT];
+       return void 0 !== wT ? wT : "CentreCross" === NT ? YT : null !== yT && void 0 !== yT && yT.startsWith("torch") ? hT.halfblockPlacement === rT.c.side ? VT[hT.rot - 1] : hT.halfblockPlacement === rT.c.top ? oT : GT : xT
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (238 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4)

```diff
-   37310: (xx, Ex, Hx) => {
+   37178: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L6)

```diff
-       c: () => Ax,
+       b: () => XT,
+       e: () => fT,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L8-L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L8-L9)

```diff
-       j: () => tx,
-       l: () => Zx
+       i: () => BT
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L11)

```diff
-     var Kx = Hx(1311),
+     var dT = NT(1318),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L13-L21` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L13-L21) · [Before (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L13-L21)

```diff
-       vx = Hx(76),
-       Bx = Hx(89),
-       ox = Hx(1676),
-       fx = Hx(1772),
-       cx = Hx(1670),
-       Tx = Hx(1497),
-       px = Hx(1391),
-       hx = Hx(37319),
-       Px = Hx(1482);
+       rT = NT(78),
+       xT = NT(93),
+       YT = NT(1741),
+       GT = NT(1828),
+       oT = NT(1734),
+       VT = NT(1520),
+       hT = NT(1414),
+       mT = NT(37185),
+       WT = NT(1513);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L24-L26` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L24-L26) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L24-L26)

```diff
-       const [Ex, Hx] = (0, vx.useState)((() => (0, hx.l)(xx)));
-       return (0, vx.useEffect)((() => (Hx((0, hx.l)(xx)), (0, hx.D)((() => {
-         Hx((0, hx.l)(xx))
+       const [wT, NT] = (0, rT.useState)((() => (0, mT.m)(TT)));
+       return (0, rT.useEffect)((() => (NT((0, mT.m)(TT)), (0, mT.F)((() => {
+         NT((0, mT.m)(TT))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L47)

```diff
-       return !Hx.slice(Kx + 1).some((Ex => (0, hx.r)(xx, Ex)))
+       return !NT.slice(dT + 1).some((wT => (0, mT.w)(TT, wT)))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L57)

```diff
-       const fx = Ex && (0, hx.q)(rx, vx),
+       const GT = wT && (0, mT.s)(yT, rT),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L59)

```diff
-         px = Bx ? Kx : Hx;
+         hT = xT ? dT : NT;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L62)

```diff
-         null === ox || void 0 === ox || ox(), (0, hx.p)(rx, vx)
+         null === YT || void 0 === YT || YT(), (0, mT.r)(yT, rT)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L64-L65)

```diff
-         (0, hx.j)(rx)
-       }), (0, Tx.t)("popup", null !== px && void 0 !== px ? px : Hx, Px, Ex && null !== px, null, fx ? void 0 : "controller:menusSkipTutorial")
+         (0, mT.k)(yT)
+       }), (0, VT.m)("popup", null !== hT && void 0 !== hT ? hT : NT, WT, wT && null !== hT, null, GT ? void 0 : "controller:menusSkipTutorial")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L78)

```diff
-       } = (0, px.J)(), ox = Sx(Ex, Hx);
+       } = (0, hT.G)(), YT = ST(wT, NT);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L85)

```diff
-           children: [(0, hx.q)(Ex, Hx) && (0, Px.jsx)(fx.i, {
+           children: [(0, mT.s)(wT, NT) && (0, WT.jsx)(GT.j, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L88)

```diff
-               null === vx || void 0 === vx || vx(), (0, hx.p)(Ex, Hx)
+               null === rT || void 0 === rT || rT(), (0, mT.r)(wT, NT)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L94)

```diff
-               (0, hx.e)(Hx)
+               (0, mT.f)(NT)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L98)

```diff
-           }), !ox && (0, Px.jsx)(fx.i, {
+           }), !YT && (0, WT.jsx)(GT.j, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L101)

```diff
-               (0, hx.j)(Ex)
+               (0, mT.k)(wT)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L232)

```diff
-       }), (0, cx.l)())
+       }), (0, oT.i)())
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L273)

```diff
-       }), (0, cx.l)()) : null
+       }), (0, oT.i)()) : null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L276)

```diff
-   64643: (xx, Ex, Hx) => {
+   64622: (TT, wT, NT) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L279-L282` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L280-L282) · [Before (L279-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L279-L282)

```diff
-       g: () => fx,
-       i: () => Bx,
-       j: () => cx,
-       l: () => Tx
+       h: () => xT,
+       l: () => oT,
+       o: () => VT
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L284-L285` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L284-L285) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L284-L285)

```diff
-     var Kx = Hx(64645),
-       rx = Hx(64141);
+     var dT = NT(64625),
+       yT = NT(64100);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L303)

```diff
-         let Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Kx.d;
+         let xT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : dT.b;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L352)

```diff
-           (0, rx.l)(xx, Ex, Kx, Hx.size + .01, .12)
+           (0, yT.j)(TT, wT, dT, NT.size + .01, .12)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L378)

```diff
-         (0, rx.f)(xx, Ex, fx, cx, Bx)
+         (0, yT.g)(TT, wT, GT, oT, xT)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L393)

```diff
-   64647: (xx, Ex, Hx) => {
+   64628: (TT, wT, NT) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L399-L405` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L399-L405) · [Before (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L399-L405)

```diff
-     var vx = Hx(76),
-       Bx = Hx(4058),
-       ox = Hx(25),
-       fx = Hx(1766),
-       cx = Hx(2407),
-       Tx = Hx(1391),
-       px = Hx(1311),
+     var rT = NT(78),
+       xT = NT(4103),
+       YT = NT(26),
+       GT = NT(1826),
+       oT = NT(2466),
+       VT = NT(1414),
+       hT = NT(1318),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L407-L414` → after: `L407-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L407-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L407-L414) · [Before (L407-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L407-L414)

```diff
-       Px = Hx(1987),
-       Zx = Hx(41114),
-       jx = Hx(40687),
-       Yx = Hx(1700),
-       Sx = Hx(2557),
-       dx = Hx(2398),
-       Gx = Hx(5873),
-       ux = Hx(2185);
+       WT = NT(2026),
+       BT = NT(40890),
+       FT = NT(40474),
+       RT = NT(1763),
+       ST = NT(2628),
+       AT = NT(2454),
+       DT = NT(5940),
+       MT = NT(2230);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L423)

```diff
-     var tx = Hx(30);
+     var kT = NT(32);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L513)

```diff
-       return null !== (Ex = wx.get(xx)) && void 0 !== Ex ? Ex : null
+       return null !== (wT = gT.get(TT)) && void 0 !== wT ? wT : null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L577)

```diff
-           this.placement.stop(), this.Dp(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
+           this.placement.stop(), this.Kh(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L579)

```diff
-           this.placement.start(xx), (0, Bx.n)()
+           this.placement.start(TT), (0, xT.m)()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L591)

```diff
-         this.pages = Xx(Ex, Hx), tx.l.ap(qx, this.pages, !0)
+         this.pages = ET(wT, NT), kT.h.Xh(iT, this.pages, !0)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L595)

```diff
-         this.openRequested = Ex, this.zp()
+         this.openRequested = wT, this.wm()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L599)

```diff
-         null === xx || ox.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Px.r)() || (0, ux.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = xx, (0, Bx.D)()))
+         null === TT || YT.b.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, WT.u)() || (0, MT.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = TT, (0, xT.F)()))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L608)

```diff
-     var Vx = Hx(1482);
+     var KT = NT(1513);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L618)

```diff
-         } = (0, ox.j)(["isTouchScreen"]),
+         } = (0, YT.i)(["isTouchScreen"]),
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L621)

```diff
-         } = (0, Tx.J)(),
+         } = (0, VT.G)(),
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L624-L625` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L624-L625) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L624-L625)

```diff
-       return (0, vx.useEffect)((() => px ? (0, Zx.c)(Ix) : void 0), [px]), (0, Gx.c)((xx => px && xx.code === Ix && !xx.repeat && !(0, ux.isTypingInInput)()), (xx => {
-         (0, Px.R)(xx, !0, Bx.D)
+       return (0, rT.useEffect)((() => hT ? (0, BT.c)(jT) : void 0), [hT]), (0, DT.e)((TT => hT && TT.code === jT && !TT.repeat && !(0, MT.isTypingInInput)()), (TT => {
+         (0, WT.Y)(TT, !0, xT.F)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L636)

```diff
-             onClick: Bx.D,
+             onClick: xT.F,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L639) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L639)

```diff
-               children: (0, Vx.jsx)(Sx.e, {
+               children: (0, KT.jsx)(ST.b, {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L643)

```diff
-             }), rx("plotsGame:journalButton"), !Kx && (0, Vx.jsx)(dx.c, {
+             }), yT("plotsGame:journalButton"), !dT && (0, KT.jsx)(AT.b, {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L646)

```diff
-             }), "openJournal" === cx.hint && (0, Vx.jsx)(Yx.c, {
+             }), "openJournal" === oT.hint && (0, KT.jsx)(RT.d, {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L654)

```diff
-     var yx = Hx(12047);
+     var qT = NT(12068);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L685) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L685)

```diff
-         return `r${xx}|m${Number(Ex)}`
+         return `r${TT}|m${Number(wT)}`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L719) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L719)

```diff
-         const [, Px, Zx] = null !== (rx = Jx.exec(px)) && void 0 !== rx ? rx : [];
+         const [, WT, BT] = null !== (yT = pT.exec(hT)) && void 0 !== yT ? yT : [];
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L722) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L722)

```diff
-           hx = null !== (jx = null === (Yx = vx[`${Tx}|meta|${[Mx.split("").filter(((xx,Ex)=>Px.split("").some((xx=>{const Hx=Mx.indexOf(xx);return((Kx?3-Hx:Hx)+Bx)%4===Ex})))).join(""),Zx].filter(Boolean).join("|")}`]) || void 0 === Yx ? void 0 : Yx.id) && void 0 !== jx ? jx : o … [truncated]
+           mT = null !== (FT = null === (RT = rT[`${VT}|meta|${[aT.split("").filter(((TT,wT)=>WT.split("").some((TT=>{const NT=aT.indexOf(TT);return((dT?3-NT:NT)+xT)%4===wT})))).join(""),BT].filter(Boolean).join("|")}`]) || void 0 === RT ? void 0 : RT.id) && void 0 !== FT ? FT : Y … [truncated]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L725)

```diff
-           var Sx, dx;
+           var ST, AT, DT;
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L727-L728` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L727-L728) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L727-L728)

```diff
-           let Ex = px.replace(`rot${cx}`, `rot${xx}`);
-           Kx && fx.stairsCorner && (Ex = Ex.replace(/(Left|Right)$/, (xx => "Left" === xx ? "Right" : "Left"))), Kx && "Chest" === Tx && (Ex = Ex.replace(/\|(left|right)$/, ((xx, Ex) => "left" === Ex ? "|right" : "|left")));
+           let wT = hT.replace(`rot${oT}`, `rot${TT}`);
+           dT && GT.stairsCorner && (wT = wT.replace(/(Left|Right)$/, (TT => "Left" === TT ? "Right" : "Left"))), dT && "Chest" === VT && (wT = wT.replace(/\|(left|right)$/, ((TT, wT) => "left" === wT ? "|right" : "|left"))), dT && "door" === (null === (ST = rT[VT]) || void 0 ===  … [truncated]
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L732` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L732) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L732)

```diff
-             Ex = `${rx[1]}|${xx.join("")}`
+             wT = `${yT[1]}|${TT.join("")}`
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L734-L735` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L734-L735) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L734-L735)

```diff
-           const Bx = `${Tx}|${Ex}`;
-           if (hx = null !== (Sx = null === (dx = vx[Bx]) || void 0 === dx ? void 0 : dx.id) && void 0 !== Sx ? Sx : null, null === hx) {
+           const xT = `${VT}|${wT}`;
+           if (mT = null !== (AT = null === (DT = rT[xT]) || void 0 === DT ? void 0 : DT.id) && void 0 !== AT ? AT : null, null === mT) {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L749-L750` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L749-L750) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L749-L750)

```diff
-       const vx = rx ? Ex : xx;
-       return null === Kx ? vx : Kx - vx
+       const rT = yT ? wT : TT;
+       return null === dT ? rT : dT - rT
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L758-L759` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L758-L759) · [Before (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L758-L759)

```diff
-       const vx = rx ? xx : Ex;
-       return null === Kx ? vx : Kx - vx
+       const rT = yT ? TT : wT;
+       return null === dT ? rT : dT - rT
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L826)

```diff
-       const Hx = `${xx}|${Ex}`;
+       const NT = `${TT}|${wT}`;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L850)

```diff
-               throw new Error(`Invalid rotation: ${xx}`)
+               throw new Error(`Invalid rotation: ${TT}`)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L857` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L857) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L857)

```diff
-         }(Ex, fx, cx), px = mx.for(yx.h), hx = vx.map((xx => (0, yx.e)(px.turnBlockId((0, yx.l)(xx), Ex, !1)))), Px = [];
+         }(wT, GT, oT), hT = vT.for(qT.i), mT = rT.map((TT => (0, qT.f)(hT.turnBlockId((0, qT.j)(TT), wT, !1)))), WT = [];
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L891) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L891)

```diff
-             Kx[Ex[1]] = (null !== (Hx = Kx[Ex[1]]) && void 0 !== Hx ? Hx : 0) + 1
+             dT[wT[1]] = (null !== (NT = dT[wT[1]]) && void 0 !== NT ? NT : 0) + 1
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L912` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L912) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L912)

```diff
-         this.shown = xx, this.topOpen = 0, null === xx && this.ap(null)
+         this.shown = TT, this.topOpen = 0, null === TT && this.Xh(null)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L916) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L916)

```diff
-         null !== Kx && (xx >= Ex && (this.topOpen = Hx), this.ap(sx(Kx.id, Ex - Kx.y, xx >= Ex ? Hx : this.topOpen + Hx)))
+         null !== dT && (TT >= wT && (this.topOpen = NT), this.Xh(HT(dT.id, wT - dT.y, TT >= wT ? NT : this.topOpen + NT)))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L920` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L920) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L920)

```diff
-         (null === xx || void 0 === xx ? void 0 : xx.id) === (null === Ex || void 0 === Ex ? void 0 : Ex.id) && (null === xx || void 0 === xx ? void 0 : xx.filled) === (null === Ex || void 0 === Ex ? void 0 : Ex.filled) && (null === xx || void 0 === xx ? void 0 : xx.total) === (nu … [truncated]
+         (null === TT || void 0 === TT ? void 0 : TT.id) === (null === wT || void 0 === wT ? void 0 : wT.id) && (null === TT || void 0 === TT ? void 0 : TT.filled) === (null === wT || void 0 === wT ? void 0 : wT.filled) && (null === TT || void 0 === TT ? void 0 : TT.total) === (nu … [truncated]
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L934` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L934) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L934)

```diff
-         this.plot = xx, tx.l.ap(EE, xx, !0)
+         this.plot = TT, kT.h.Xh(ww, TT, !0)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L940` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L940) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L940)

```diff
-         this.guide = xx, tx.l.ap(HE, xx, !0)
+         this.guide = TT, kT.h.Xh(Nw, TT, !0)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L943) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L943)

```diff
-         tx.l.ap(KE, void 0, !0)
+         kT.h.Xh(dw, void 0, !0)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L946-L949` → after: `L946-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L946-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L946-L949) · [Before (L946-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L946-L949)

```diff
-     var vE = Hx(1497),
-       BE = Hx(64578),
-       oE = Hx(37310),
-       fE = Hx(1803);
+     var rw = NT(1520),
+       xw = NT(64559),
+       Yw = NT(37178),
+       Gw = NT(1852);
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L958` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L958) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L958)

```diff
-       } = (0, Tx.J)();
+       } = (0, VT.G)();
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L962) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L962)

```diff
-         ...(0, fE.f)(Ex, "pointerup"),
+         ...(0, Gw.h)(wT, "pointerup"),
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L976-L977` → after: `L976-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L976-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L976-L977) · [Before (L976-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L976-L977)

```diff
-       } = (0, Tx.J)(), ox = (0, vx.useRef)(Ex);
-       return ox.current = Ex, (0, vE.t)("popup", ox, null === Kx ? null : Kx.onSkip, null !== Kx, null, "controller:menusSkipTutorial"), (0, Vx.jsxs)(oE.f, {
+       } = (0, VT.G)(), YT = (0, rT.useRef)(wT);
+       return YT.current = wT, (0, rw.m)("popup", YT, null === dT ? null : dT.onSkip, null !== dT, null, "controller:menusSkipTutorial"), (0, KT.jsxs)(Yw.e, {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1018) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1018)

```diff
-           children: (0, Vx.jsx)(Yx.c, {
+           children: (0, KT.jsx)(RT.d, {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1048` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1048) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1048)

```diff
-               transform: `scaleX(${Kx/Hx})`
+               transform: `scaleX(${dT/NT})`
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1065` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1065) · [Before (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1065)

```diff
-       } = (0, Tx.J)(), {
+       } = (0, VT.G)(), {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1067` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1067) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1067)

```diff
-       } = (0, ox.j)(["isTouchScreen"]), vx = Ex.filled < 5;
+       } = (0, YT.i)(["isTouchScreen"]), rT = wT.filled < 5;
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1074` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1074) · [Before (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1074)

```diff
-             children: (0, Vx.jsx)(Yx.c, {
+             children: (0, KT.jsx)(RT.d, {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1097` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1097) · [Before (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1097)

```diff
-       const Ex = cx.v["alt-fire"][0];
+       const wT = oT.z["alt-fire"][0];
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1099` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1099) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1099)

```diff
-         key: (0, cx.l)(Ex)
+         key: (0, oT.n)(wT)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1106` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1106) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1106)

```diff
-         children: (0, Vx.jsx)(Yx.c, {
+         children: (0, KT.jsx)(RT.d, {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1112-L1121` → after: `L1112-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1112-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1112-L1121) · [Before (L1112-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1112-L1121)

```diff
-     var YE = Hx(1513),
-       SE = Hx(4921),
-       dE = Hx(44395),
-       GE = Hx(43483),
-       uE = Hx(43255),
-       aE = Hx(40932),
-       RE = Hx(12090),
-       tE = Hx(12104),
-       AE = Hx(468),
-       bE = Hx(43160);
+     var Rw = NT(1538),
+       Sw = NT(5002),
+       Aw = NT(44061),
+       Dw = NT(43208),
+       Mw = NT(43016),
+       uw = NT(40726),
+       fw = NT(12091),
+       kw = NT(12108),
+       Xw = NT(433),
+       Uw = NT(42927);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1142` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1142) · [Before (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1142)

```diff
-       nE = [...aE.b.blockRemoveActionRoots, ...uE.d, ...RE.h, "Board", "Code Block", "Custom Lobby Block"],
+       bw = [...uw.e.blockRemoveActionRoots, ...Mw.c, ...fw.l, "Board", "Code Block", "Custom Lobby Block"],
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1149` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1149) · [Before (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1149)

```diff
-           Ex = Math.max(...xx.map((xx => yx.h[xx].id))) + 1,
+           wT = Math.max(...TT.map((TT => qT.i[TT].id))) + 1,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1169` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1169) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1169)

```diff
-           } = yx.h[hx];
+           } = qT.i[mT];
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1175` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1175) · [Before (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1175)

```diff
-             Kx[xx] = cx(`${Ex.rootName}|rot${Hx?Ex.rot%4+1:Ex.rot}|${Ex.halfblockPlacement}|${Zx.replace("Right","Left")}`)
+             dT[TT] = oT(`${wT.rootName}|rot${NT?wT.rot%4+1:wT.rot}|${wT.halfblockPlacement}|${BT.replace("Right","Left")}`)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1177` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1177) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1177)

```diff
-           rx[xx] = Px ? 1 : 0, vx[xx] = fx || null !== Ex.open || hx in bE.e || Tx.has(Ex.rootName) || void 0 !== (0, uE.e)(Ex.rootName) ? 1 : 0;
+           yT[TT] = WT ? 1 : 0, rT[TT] = GT || null !== wT.open || mT in Uw.b || VT.has(wT.rootName) || void 0 !== (0, Mw.e)(wT.rootName) ? 1 : 0;
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1181` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1181) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1181)

```diff
-           Bx[xx] = null !== Ex.open || uE.d.includes(jx) || jx.includes("Bookshelf") || jx.includes("Mailbox") ? 1 : 0, ox[xx] = null !== (px = (0, GE.f)(xx)) && void 0 !== px ? px : jx
+           xT[TT] = null !== wT.open || Mw.c.includes(FT) || FT.includes("Bookshelf") || FT.includes("Mailbox") ? 1 : 0, YT[TT] = null !== (hT = (0, Dw.e)(TT)) && void 0 !== hT ? hT : FT
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1195` → after: `L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1195) · [Before (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1195)

```diff
-       return Object.keys(yx.h).filter((xx => yx.h[xx].name === xx))
+       return Object.keys(qT.i).filter((TT => qT.i[TT].name === TT))
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1200) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1200)

```diff
-       const Hx = yx.h[xx],
+       const NT = qT.i[TT],
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1205-L1207` → after: `L1205-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1205-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1205-L1207) · [Before (L1205-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1205-L1207)

```diff
-         [, ...vx] = (null !== (Ex = Hx.rootMetaDesc) && void 0 !== Ex ? Ex : xx).split("|"),
-         Bx = vx.filter((xx => !("meta" === xx || wE.test(xx) || (0, tE.v)(Hx) && /^[nesw]+$/.test(xx) || "single" === xx && !0 === yx.h[Kx].connectedTexture || RE.h.includes(Kx) && /^[lrud]+$/.test(xx) || AE.y.includes(Kx) && /^(left|right)$/.test(xx))));
-       return [Kx, ...Bx].map((xx => "fenceGate" === Hx.model && xx === `rot${rx}` ? "rot" + ((rx - 1) % 2 + 1) : xx)).join("|")
+         [, ...rT] = (null !== (wT = NT.rootMetaDesc) && void 0 !== wT ? wT : TT).split("|"),
+         xT = rT.filter((TT => !("meta" === TT || gw.test(TT) || (0, kw.F)(NT) && /^[nesw]+$/.test(TT) || "single" === TT && !0 === qT.i[dT].connectedTexture || fw.l.includes(dT) && /^[lrud]+$/.test(TT) || Xw.x.includes(dT) && /^(left|right)$/.test(TT))));
+       return [dT, ...xT].map((TT => "fenceGate" === NT.model && TT === `rot${yT}` ? "rot" + ((yT - 1) % 2 + 1) : TT)).join("|")
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1227` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1227) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1227)

```diff
-       return QE.get(yx.h[xx].meta.rootName)
+       return lw.get(qT.i[TT].meta.rootName)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1229-L1230` → after: `L1229-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1229-L1230) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1229-L1230)

```diff
-     var yE = Hx(64645),
-       UE = Hx(873);
+     var zw = NT(64625),
+       sw = NT(884);
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1236` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1236) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1236)

```diff
-         const Ex = UE.f.lp;
+         const wT = sw.e.ph;
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1263` → after: `L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1263) · [Before (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1263)

```diff
-     var ME = Hx(64643);
+     var pw = NT(64622);
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1288` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1288) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1288)

```diff
-         Ex.set(Bx, (null !== (Hx = Ex.get(Bx)) && void 0 !== Hx ? Hx : 0) + 1)
+         wT.set(xT, (null !== (NT = wT.get(xT)) && void 0 !== NT ? NT : 0) + 1)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1330` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1330) · [Before (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1330)

```diff
-           const Bx = null !== (Ex = null === (Hx = this.placing) || void 0 === Hx ? void 0 : Hx.rotation) && void 0 !== Ex ? Ex : 0,
+           const xT = null !== (wT = null === (NT = this.placing) || void 0 === NT ? void 0 : NT.rotation) && void 0 !== wT ? wT : 0,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1334` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1334) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1334)

```diff
-             fx = this.api.kG(this.localPlayerId),
+             GT = this.api.XM(this.localPlayerId),
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1360` → after: `L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1360) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1360)

```diff
-             }(this.api, ox, fx, this.camera.forward)) && void 0 !== vx ? vx : this.cornerOnTarget(ox)) && void 0 !== Kx ? Kx : [Math.floor(fx[0]) + 2, Math.floor(fx[2])];
+             }(this.api, YT, GT, this.camera.forward)) && void 0 !== rT ? rT : this.cornerOnTarget(YT)) && void 0 !== dT ? dT : [Math.floor(GT[0]) + 2, Math.floor(GT[2])];
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1415` → after: `L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1415) · [Before (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1415)

```diff
-           xx.waiting || (xx.blocked ? this.ap({
+           TT.waiting || (TT.blocked ? this.Xh({
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1443` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1443) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1443)

```diff
-         }, this.chunkWatch = new kE(xx), this.meshes = new ME.l(xx)
+         }, this.chunkWatch = new aw(TT), this.meshes = new pw.o(TT)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1450` → after: `L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1450) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1450)

```diff
-         null !== xx && (null !== xx.sent && !xx.sent.timedOut && performance.now() - xx.sent.atMs > dE.c ? (xx.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(xx) || this.chunkWatch.changed() || this.view.settled !== zE(xx, this.view.blocked)) && this.update())
+         null !== TT && (null !== TT.sent && !TT.sent.timedOut && performance.now() - TT.sent.atMs > Aw.e ? (TT.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(TT) || this.chunkWatch.changed() || this.view.settled !== tw(TT, this.view.blocked)) && this.update())
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1483` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1483) · [Before (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1483)

```diff
-         const [Ex, Hx, Kx] = this.api.kG(this.localPlayerId);
+         const [wT, NT, dT] = this.api.XM(this.localPlayerId);
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1524` → after: `L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1524) · [Before (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1524)

```diff
-         this.placing = null, this.meshes.dispose(), this.ap(null)
+         this.placing = null, this.meshes.dispose(), this.Xh(null)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1532` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1532) · [Before (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1532)

```diff
-         } = this.placing, rx = new ME.j, vx = [];
+         } = this.placing, yT = new pw.l, rT = [];
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1545` → after: `L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1545) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1545)

```diff
-           Bx ||= fx, ox += Tx ? 1 : 0, fx || Tx ? rx.add(xx, Ex, Kx, ME.g, ME.d) : rx.add(xx, Ex, Kx, lE(hx), WE, (0, yE.g)(hx))
+           xT ||= GT, YT += VT ? 1 : 0, GT || VT ? yT.add(TT, wT, dT, pw.d, pw.b) : yT.add(TT, wT, dT, qw(mT), Zw, (0, zw.e)(mT))
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1551` → after: `L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1551) · [Before (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1551)

```diff
-         (null === fx || void 0 === fx ? void 0 : fx.id) === xx && fx.blocked === Bx && fx.toClear === ox && fx.waiting === cx && fx.refusals === Kx && fx.settled === Tx || this.ap({
+         (null === GT || void 0 === GT ? void 0 : GT.id) === TT && GT.blocked === xT && GT.toClear === YT && GT.waiting === oT && GT.refusals === dT && GT.settled === VT || this.Xh({
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1561` → after: `L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1561) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1561)

```diff
-         this.view = xx, tx.l.ap(OE, xx, !0)
+         this.view = TT, kT.h.Xh(Cw, TT, !0)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1579` → after: `L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1579) · [Before (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1579)

```diff
-     var CE = Hx(6404);
+     var Hw = NT(6485);
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1685` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1685) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1685)

```diff
-       return (0, YE.n)().some((xx => xx !== YE.b && xx !== xH))
+       return (0, Rw.j)().some((TT => TT !== Rw.c && TT !== wN))
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1699` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1699) · [Before (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1699)

```diff
-       } = (0, Tx.J)(), {
+       } = (0, VT.G)(), {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1701` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1701) · [Before (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1701)

```diff
-       } = (0, ox.j)(["isTouchScreen"]), Px = (0, fx.j)(HE, Ex.getGuide()), Zx = (0, fx.j)(EE, Ex.getPlot()), jx = (0, fx.j)(Nx, Kx.get()), Yx = function(xx) {
+       } = (0, YT.i)(["isTouchScreen"]), WT = (0, GT.j)(Nw, wT.getGuide()), BT = (0, GT.j)(ww, wT.getPlot()), FT = (0, GT.j)(tT, dT.get()), RT = function(TT) {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1706` → after: `L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1706) · [Before (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1706)

```diff
-         } = (0, ox.j)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), rx = (0, SE.b)(), [Bx, cx] = (0, vx.useState)(rH);
+         } = (0, YT.i)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), yT = (0, Sw.c)(), [xT, oT] = (0, rT.useState)(rN);
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1712-L1713` → after: `L1712-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1712-L1713) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1712-L1713)

```diff
-           const Ex = (0, YE.j)(xx),
-             Hx = (0, YE.i)(xx);
+           const wT = (0, Rw.h)(TT),
+             NT = (0, Rw.g)(TT);
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1730` → after: `L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1730) · [Before (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1730)

```diff
-         return (0, fx.g)(KE, (() => {
+         return (0, GT.i)(dw, (() => {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1763` → after: `L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1763) · [Before (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1763)

```diff
-             key: (0, cx.l)(Ix)
+             key: (0, oT.n)(jT)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1772` → after: `L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1772) · [Before (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1772)

```diff
-           target: hx ? Qx : Ax,
+           target: mT ? lT : XT,
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1785-L1786` → after: `L1785-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1785-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1785-L1786) · [Before (L1785-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1785-L1786)

```diff
-     var oH = Hx(64284),
-       fH = Hx(64291);
+     var GN = NT(64257),
+       oN = NT(64260);
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1799` → after: `L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1799) · [Before (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1799)

```diff
-         if (null === Hx) return void(0, oH.d)(Ex, !0);
+         if (null === NT) return void(0, GN.e)(wT, !0);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1801` → after: `L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1801) · [Before (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1801)

```diff
-         null !== Kx && (0, oH.b)(Ex, Math.round(100 * Kx.x) / 100, Math.round(100 * Kx.y) / 100)
+         null !== dT && (0, GN.d)(wT, Math.round(100 * dT.x) / 100, Math.round(100 * dT.y) / 100)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1804-L1806` → after: `L1804-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1804-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1804-L1806) · [Before (L1804-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1804-L1806)

```diff
-     var TH = Hx(1772),
-       pH = Hx(6412),
-       hH = Hx(1124);
+     var hN = NT(1828),
+       mN = NT(6490),
+       WN = NT(1134);
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1836` → after: `L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1836) · [Before (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1836)

```diff
-       } = (0, Tx.J)();
+       } = (0, VT.G)();
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1913` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1913) · [Before (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1913)

```diff
-       } = (0, Tx.J)();
+       } = (0, VT.G)();
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1922` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1922) · [Before (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1922)

```diff
-           children: (0, Vx.jsx)(Yx.c, {
+           children: (0, KT.jsx)(RT.d, {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1928` → after: `L1928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1928) · [Before (L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1928)

```diff
-     var dH = Hx(5239);
+     var DN = NT(5338);
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1944` → after: `L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1944) · [Before (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1944)

```diff
-       } = (0, Tx.J)(), {
+       } = (0, VT.G)(), {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1974` → after: `L1974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1974) · [Before (L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1974)

```diff
-             children: (0, Vx.jsx)(Yx.c, {
+             children: (0, KT.jsx)(RT.d, {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1992` → after: `L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1992) · [Before (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1992)

```diff
-             }), (0, Vx.jsx)(TH.i, {
+             }), (0, KT.jsx)(hN.j, {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2015` → after: `L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2015) · [Before (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2015)

```diff
-       return (0, dH.e)(ox, Kx), (0, Vx.jsxs)("div", {
+       return (0, DN.d)(YT, dT), (0, KT.jsxs)("div", {
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2028) · [Before (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2028)

```diff
-     var RH = Hx(2391);
+     var kN = NT(2443);
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2031` → after: `L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2031) · [Before (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2031)

```diff
-       return Math.cos((0, RH.l)(xx))
+       return Math.cos((0, kN.n)(TT))
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2035` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2035) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2035)

```diff
-       return (0, RH.w)(Math.acos(AE.e.clamp(xx, -1, 1)))
+       return (0, kN.D)(Math.acos(Xw.d.clamp(TT, -1, 1)))
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2040` → after: `L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2040) · [Before (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2040)

```diff
-         Bx = (0, RH.w)(rx / (Hx * Math.abs(Math.sin((0, RH.l)(xx))))),
+         xT = (0, kN.D)(yT / (NT * Math.abs(Math.sin((0, kN.n)(TT))))),
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2042) · [Before (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2042)

```diff
-         fx = Bx > 0 ? 3 * vx / Bx : 1 / 0;
+         GT = xT > 0 ? 3 * rT / xT : 1 / 0;
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2061` → after: `L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2061) · [Before (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2061)

```diff
-     var nH = Hx(4631);
+     var gN = NT(4536);
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2068` → after: `L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2068) · [Before (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2068)

```diff
-       xx.style.transform = `rotateY(${-Ex}deg)`, xx.classList.add("Turning")
+       TT.style.transform = `rotateY(${-wT}deg)`, TT.classList.add("Turning")
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2077` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2077) · [Before (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2077)

```diff
-         return null === xx ? px : (ox.current = null, xx.animation.cancel(), (Ex = fx.current[xx.direction]).style.transform = "", Ex.classList.remove("Turning"), null === xx.next ? px : (rx(xx.next), xx.next));
+         return null === TT ? hT : (YT.current = null, TT.animation.cancel(), (wT = GT.current[TT.direction]).style.transform = "", wT.classList.remove("Turning"), null === TT.next ? hT : (yT(TT.next), TT.next));
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2082` → after: `L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2082) · [Before (L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2082)

```diff
-           Bx = Ex === ("Forward" === xx) ? Tx : 0;
+           xT = wT === ("Forward" === TT) ? VT : 0;
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2085` → after: `L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2085) · [Before (L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2085)

```diff
-           transform: `rotateY(${-vx}deg)`
+           transform: `rotateY(${-rT}deg)`
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2087` → after: `L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2087) · [Before (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2087)

```diff
-           transform: `rotateY(${-Bx}deg)`
+           transform: `rotateY(${-xT}deg)`
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2089` → after: `L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2089) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2089)

```diff
-           duration: (0, nH.b)() ? 0 : bH(vx, Bx, rx.offsetWidth, Tx, Bx > vx ? -Hx : Hx),
+           duration: (0, gN.c)() ? 0 : lN(rT, xT, yT.offsetWidth, VT, xT > rT ? -NT : NT),
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2095) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2095)

```diff
-           next: Ex ? Kx + ("Forward" === xx ? cx : -cx) : null
+           next: wT ? dT + ("Forward" === TT ? oT : -oT) : null
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2103` → after: `L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2103) · [Before (L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2103)

```diff
-         ("Forward" === Ex ? Hx + cx < xx : Hx > 0) && jx(Ex, !0, 0, Hx)
+         ("Forward" === wT ? NT + oT < TT : NT > 0) && FT(wT, !0, 0, NT)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2119` → after: `L2119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2119) · [Before (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2119)

```diff
-             return (xx < 0 ? Hx : Kx) ? AE.e.clampAbs(xx, Ex) : Math.sign(xx) * Ex * (1 - 1 / (.55 * Math.abs(xx) / Ex + 1))
+             return (TT < 0 ? NT : dT) ? Xw.d.clampAbs(TT, wT) : Math.sign(TT) * wT * (1 - 1 / (.55 * Math.abs(TT) / wT + 1))
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2132` → after: `L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2132) · [Before (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2132)

```diff
-             return ("Forward" === vx ? Kx : rx) ? vx : null
+             return ("Forward" === rT ? dT : yT) ? rT : null
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2149` → after: `L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2149) · [Before (L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2149)

```diff
-                 return (xx < 0 ? Hx : Kx) ? xx : Math.sign(xx) * Ex * (1 / (1 - Math.min(Math.abs(xx) / Ex, .99)) - 1) / .55
+                 return (TT < 0 ? NT : dT) ? TT : Math.sign(TT) * wT * (1 / (1 - Math.min(Math.abs(TT) / wT, .99)) - 1) / .55
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2161` → after: `L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2161) · [Before (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2161)

```diff
-               direction: null !== (Ex = null === rx || void 0 === rx ? void 0 : rx.direction) && void 0 !== Ex ? Ex : null,
+               direction: null !== (wT = null === yT || void 0 === yT ? void 0 : yT.direction) && void 0 !== wT ? wT : null,
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2174` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2174) · [Before (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2174)

```diff
-               return AE.e.clamp(AH(rx / Hx), 0, Kx)
+               return Xw.d.clamp(UN(yT / NT), 0, dT)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2209` → after: `L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2209) · [Before (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2209)

```diff
-       } = (0, Tx.J)(), ox = (0, fx.j)(qx, Ex.getPages()), cx = (0, fx.j)(HE, Hx.getGuide()), px = ox.find((xx => xx.active)), Px = (Zx = cx, jx = void 0 === px ? null : px.id, "active" === Zx[0] && null === jx);
+       } = (0, VT.G)(), YT = (0, GT.j)(iT, wT.getPages()), oT = (0, GT.j)(Nw, NT.getGuide()), hT = YT.find((TT => TT.active)), WT = (BT = oT, FT = void 0 === hT ? null : hT.id, "active" === BT[0] && null === FT);
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2211` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2211) · [Before (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2211)

```diff
-       const Yx = (0, hH.o)(XH),
+       const RT = (0, WN.p)(iN),
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2222` → after: `L2222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2222) · [Before (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2222)

```diff
-           return -1 !== Ex ? Ex : Math.max(0, xx.findIndex((xx => "open" === xx.state)))
+           return -1 !== wT ? wT : Math.max(0, TT.findIndex((TT => "open" === TT.state)))
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2226` → after: `L2226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2226) · [Before (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2226)

```diff
-       }), [Ex]), (0, Gx.c)((xx => !Px && ("ArrowLeft" === xx.code || "ArrowRight" === xx.code) && !(0, ux.isTypingInInput)()), (xx => {
+       }), [wT]), (0, DT.e)((TT => !WT && ("ArrowLeft" === TT.code || "ArrowRight" === TT.code) && !(0, MT.isTypingInInput)()), (TT => {
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2237-L2238` → after: `L2237-L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2237-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2237-L2238) · [Before (L2237-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2237-L2238)

```diff
-       return (0, Vx.jsx)(pH.b, {
-         close: Bx.r,
+       return (0, KT.jsx)(mN.e, {
+         close: xT.n,
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2251` → after: `L2251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2251) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2251)

```diff
-             onClick: Bx.r
+             onClick: xT.n
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2297` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2297) · [Before (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2297)

```diff
-       } = Ex, cx = [Ex.dir[0] / vx, Ex.dir[1] / vx, Ex.dir[2] / vx], Tx = null === fx ? ox : Math.min(ox, function(xx, Ex, Hx) {
+       } = wT, oT = [wT.dir[0] / rT, wT.dir[1] / rT, wT.dir[2] / rT], VT = null === GT ? YT : Math.min(YT, function(TT, wT, NT) {
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2307` → after: `L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2307) · [Before (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2307)

```diff
-           vx = rx(Zx) ? ox : Tx;
+           rT = yT(BT) ? YT : VT;
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2332` → after: `L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2332) · [Before (L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2332)

```diff
-       return Kx <= rx ? Kx : 1 / 0
+       return dT <= yT ? dT : 1 / 0
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2334-L2336` → after: `L2334-L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2334-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2334-L2336) · [Before (L2334-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2334-L2336)

```diff
-     var IH = Hx(40909),
-       lH = Hx(43457),
-       yH = Hx(64141);
+     var PN = NT(40702),
+       qN = NT(43190),
+       zN = NT(64100);
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2343` → after: `L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2343) · [Before (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2343)

```diff
-         if (!(0, IH.i)(xx, this.shown))
+         if (!(0, PN.e)(TT, this.shown))
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2352-L2353` → after: `L2352-L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2352-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2352-L2353) · [Before (L2352-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2352-L2353)

```diff
-           const Ex = [lH.f, lH.f, lH.f, 0, 0, 0];
-           this.meshes = [this.build([Ex], lH.j, xx), this.build((0, lH.c)(), lH.o, xx)]
+           const wT = [qN.h, qN.h, qN.h, 0, 0, 0];
+           this.meshes = [this.build([wT], qN.k, TT), this.build((0, qN.e)(), qN.n, TT)]
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2357` → after: `L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2357) · [Before (L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2357)

```diff
-         for (const Ex of null !== (xx = this.meshes) && void 0 !== xx ? xx : []) {
+         for (const wT of null !== (TT = this.meshes) && void 0 !== TT ? TT : []) {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2364` → after: `L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2364) · [Before (L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2364)

```diff
-         return (0, yH.n)(this.api, xx, {
+         return (0, zN.r)(this.api, TT, {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2373-L2374` → after: `L2373-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2373-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2373-L2374) · [Before (L2373-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2373-L2374)

```diff
-       const Hx = UE.f.BP / 2;
-       return xx[0] < Ex[0] + Hx && xx[0] + 1 > Ex[0] - Hx && xx[1] < Ex[1] + UE.f.oP && xx[1] + 1 > Ex[1] && xx[2] < Ex[2] + Hx && xx[2] + 1 > Ex[2] - Hx
+       const NT = sw.e.WW / 2;
+       return TT[0] < wT[0] + NT && TT[0] + 1 > wT[0] - NT && TT[1] < wT[1] + sw.e.FW && TT[1] + 1 > wT[1] && TT[2] < wT[2] + NT && TT[2] + 1 > wT[2] - NT
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2395` → after: `L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2395) · [Before (L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2395)

```diff
-         return this.playerCells.splice(0, 1 / 0, ...mH(Ex)), this.next = this.pickFrom(null === xx ? [Ex[0], Ex[1] + 1, Ex[2]] : (0, IH.e)(xx), (() => !1)), this.next
+         return this.playerCells.splice(0, 1 / 0, ...JN(wT)), this.next = this.pickFrom(null === TT ? [wT[0], wT[1] + 1, wT[2]] : (0, PN.c)(TT), (() => !1)), this.next
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2399` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2399) · [Before (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2399)

```diff
-           Kx = [Hx[0], Hx[1] + UE.f.oP * UE.f.playerEyeToHeightRatio, Hx[2]],
+           dT = [NT[0], NT[1] + sw.e.FW * sw.e.playerEyeToHeightRatio, NT[2]],
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2428-L2429` → after: `L2428-L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2428-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2428-L2429) · [Before (L2428-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2428-L2429)

```diff
-       const rx = UE.f.BP / 2;
-       return [Math.floor(Ex), Math.floor(Hx), Math.floor(Kx), Math.floor(Ex - rx), Math.floor(Ex + rx), Math.floor(Hx + UE.f.oP), Math.floor(Kx - rx), Math.floor(Kx + rx)]
+       const yT = sw.e.WW / 2;
+       return [Math.floor(wT), Math.floor(NT), Math.floor(dT), Math.floor(wT - yT), Math.floor(wT + yT), Math.floor(NT + sw.e.FW), Math.floor(dT - yT), Math.floor(dT + yT)]
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2449` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2449) · [Before (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2449)

```diff
-         null !== xx && ox.push([Bx, (0, IH.e)(xx)]), this.tap = {
+         null !== TT && YT.push([xT, (0, PN.c)(TT)]), this.tap = {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2463-L2464` → after: `L2463-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2463-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2463-L2464) · [Before (L2463-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2463-L2464)

```diff
-         const Kx = (0, IH.e)(xx);
-         return (0, IH.i)(Hx.next, xx) || Hx.lines.some((xx => {
+         const dT = (0, PN.c)(TT);
+         return (0, PN.e)(NT.next, TT) || NT.lines.some((TT => {
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2488` → after: `L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2488) · [Before (L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2488)

```diff
-         const Hx = this.pickNext((0, IH.e)(Ex.from), (xx => (0, IH.i)(xx, Ex.from)));
+         const NT = this.pickNext((0, PN.c)(wT.from), (TT => (0, PN.e)(TT, wT.from)));
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2494` → after: `L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2494) · [Before (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2494)

```diff
-         if (null !== Kx && xx < Kx.endMs && (0, IH.i)(Kx.to, Hx)) return;
+         if (null !== dT && TT < dT.endMs && (0, PN.e)(dT.to, NT)) return;
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2510` → after: `L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2510) · [Before (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2510)

```diff
-         this.api = xx, this.localPlayerId = Ex, this.juice = Hx, this.tracker = Kx, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this … [truncated]
+         this.api = TT, this.localPlayerId = wT, this.juice = NT, this.tracker = dT, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this … [truncated]
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2513` → after: `L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2513) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2513)

```diff
-         const Ex = "active" === xx[0] ? `${xx[1]}|${xx[3]}|${xx[4]}|${xx[5]}|${xx[6]}` : "";
+         const wT = "active" === TT[0] ? `${TT[1]}|${TT[3]}|${TT[4]}|${TT[5]}|${TT[6]}` : "";
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2541` → after: `L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2541) · [Before (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2541)

```diff
-         for (let rx = 0; rx < xx.length; rx += 4) Ex.add(`${xx[rx]},${xx[rx+1]},${xx[rx+2]}`);
+         for (let yT = 0; yT < TT.length; yT += 4) wT.add(`${TT[yT]},${TT[yT+1]},${TT[yT+2]}`);
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2547` → after: `L2547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2547) · [Before (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2547)

```diff
-           const xx = `${Kx[rx]},${Kx[rx+1]},${Kx[rx+2]}`;
+           const TT = `${dT[yT]},${dT[yT+1]},${dT[yT+2]}`;
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2557` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2557) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2557)

```diff
-         } = this, Kx = new ME.j, rx = new Set, vx = [], Bx = [];
+         } = this, dT = new pw.l, yT = new Set, rT = [], xT = [];
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2560-L2561` → after: `L2560-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2560-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2560-L2561) · [Before (L2560-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2560-L2561)

```diff
-           const [Hx, cx, Tx, px] = [xx[fx], xx[fx + 1], xx[fx + 2], xx[fx + 3]], hx = this.api.getBlockId(Hx, cx, Tx), Px = `${Hx},${cx},${Tx}`, Zx = gE(this.blockIds[px], hx);
-           !Zx && VE(hx) ? Kx.add(Hx, cx, Tx, lE(Ex[px]), ME.i, (0, yE.g)(Ex[px])) : Zx ? this.open.has(Px) && vx.push(this.filledCell(fx)) : Kx.add(Hx, cx, Tx, ME.g, ME.d), Zx || ox++, !Zx && this.api.isBlockInLoadedChunk(Hx, cx, Tx) && (rx.add(Px), Bx.push(Hx, cx, Tx, VE(hx) ? 0 … [truncated]
+           const [NT, oT, VT, hT] = [TT[GT], TT[GT + 1], TT[GT + 2], TT[GT + 3]], mT = this.api.getBlockId(NT, oT, VT), WT = `${NT},${oT},${VT}`, BT = Kw(this.blockIds[hT], mT);
+           !BT && jw(mT) ? dT.add(NT, oT, VT, qw(wT[hT]), pw.h, (0, zw.e)(wT[hT])) : BT ? this.open.has(WT) && rT.push(this.filledCell(GT)) : dT.add(NT, oT, VT, pw.d, pw.b), BT || YT++, !BT && this.api.isBlockInLoadedChunk(NT, oT, VT) && (yT.add(WT), xT.push(NT, oT, VT, jw(mT) ? 0 … [truncated]
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2566` → after: `L2566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2566) · [Before (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2566)

```diff
-           VE(this.api.getBlockId(xx, Ex, rx)) || Kx.add(xx, Ex, rx, ME.g, ME.d)
+           jw(this.api.getBlockId(TT, wT, yT)) || dT.add(TT, wT, yT, pw.d, pw.b)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2593` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2593) · [Before (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2593)

```diff
-         this.outline.show(null !== (xx = this.aimed) && void 0 !== xx ? xx : this.nextCell.PP(this.lastFilled))
+         this.outline.show(null !== (TT = this.aimed) && void 0 !== TT ? TT : this.nextCell.XW(this.lastFilled))
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2599` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2599) · [Before (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2599)

```diff
-         this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Hx ? null : Hx.position), this.outline.show(null !== (Ex = this.aimed) && void 0 !== Ex ? Ex : this.nextCell.get())
+         this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === NT ? null : NT.position), this.outline.show(null !== (wT = this.aimed) && void 0 !== wT ? wT : this.nextCell.get())
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2620` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2620) · [Before (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2620)

```diff
-           const ox = xx.Tm(Ex),
+           const YT = TT.nH(wT),
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2658` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2658) · [Before (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2658)

```diff
-         this.sent || ox.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
+         this.sent || YT.b.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2661-L2662` → after: `L2661-L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2661-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2661-L2662) · [Before (L2661-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2661-L2662)

```diff
-     var zH = Hx(3722),
-       NH = Hx(64128);
+     var tN = NT(3777),
+       QN = NT(64083);
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2670-L2671` → after: `L2670-L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2670-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2670-L2671) · [Before (L2670-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2670-L2671)

```diff
-         minLifeTime: .3 / NH.b,
-         maxLifeTime: .55 / NH.b,
+         minLifeTime: .3 / QN.c,
+         maxLifeTime: .55 / QN.c,
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2677` → after: `L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2677) · [Before (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2677)

```diff
-         gravity: [0, -14 * NH.b * NH.b, 0],
+         gravity: [0, -14 * QN.c * QN.c, 0],
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2687` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2687) · [Before (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2687)

```diff
-         blendMode: zH.f.Standard
+         blendMode: tN.g.Standard
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2694-L2695` → after: `L2694-L2695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2694-L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2694-L2695) · [Before (L2694-L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2694-L2695)

```diff
-       minLifeTime: .5 / NH.b,
-       maxLifeTime: .9 / NH.b,
+       minLifeTime: .5 / QN.c,
+       maxLifeTime: .9 / QN.c,
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2701` → after: `L2701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2701) · [Before (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2701)

```diff
-       gravity: [0, 2 * NH.b * NH.b, 0],
+       gravity: [0, 2 * QN.c * QN.c, 0],
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2710` → after: `L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2710) · [Before (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2710)

```diff
-       blendMode: zH.f.OneOne
+       blendMode: tN.g.OneOne
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2719` → after: `L2719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2719) · [Before (L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2719)

```diff
-             const xx = `${rx},${vx},${Bx}`;
+             const TT = `${yT},${rT},${xT}`;
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2764` → after: `L2764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2764) · [Before (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2764)

```diff
-         } = (0, Tx.J)(),
+         } = (0, VT.G)(),
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2767` → after: `L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2767) · [Before (L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2767)

```diff
-         } = (0, ox.j)(["isTouchScreen"]),
+         } = (0, YT.i)(["isTouchScreen"]),
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2771` → after: `L2771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2771) · [Before (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2771)

```diff
-       if ((0, Gx.c)((xx => px && !xx.repeat && !(0, ux.isTypingInInput)() && !(0, Px.r)() && !rx), (xx => {
+       if ((0, DT.e)((TT => hT && !TT.repeat && !(0, MT.isTypingInInput)() && !(0, WT.u)() && !yT), (TT => {
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2775` → after: `L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2775) · [Before (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2775)

```diff
-             return cx.v[EK].includes(xx) ? Ex.rotate : null
+             return oT.z[Nd].includes(TT) ? wT.rotate : null
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2800` → after: `L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2800) · [Before (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2800)

```diff
-             }), (0, Vx.jsxs)(TH.W, {
+             }), (0, KT.jsxs)(hN.Q, {
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2824` → after: `L2824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2824) · [Before (L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2824)

```diff
-       return (0, Vx.jsx)(dx.c, {
+       return (0, KT.jsx)(AT.b, {
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2831-L2834` → after: `L2831-L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2831-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2831-L2834) · [Before (L2831-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2831-L2834)

```diff
-     var oK = Hx(3978),
-       fK = Hx(37679),
-       cK = Hx(2487),
-       TK = Hx(1452);
+     var Gd = NT(4026),
+       od = NT(37589),
+       Vd = NT(2541),
+       hd = NT(1487);
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2847` → after: `L2847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2847) · [Before (L2847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2847)

```diff
-         Bx = (0, fK.z)(Kx);
+         xT = (0, od.E)(dT);
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2861` → after: `L2861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2861) · [Before (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2861)

```diff
-         }, `${ox},${cx}`)
+         }, `${YT},${oT}`)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2877` → after: `L2877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2877) · [Before (L2877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2877)

```diff
-       } = (0, Tx.J)(), px = (0, cK.m)("hiddenPlayerNames"), Px = (0, cK.m)("players"), Zx = null === Bx ? null : null !== (Ex = null === (Hx = Px.byId[Bx]) || void 0 === Hx ? void 0 : Hx.cosmetics) && void 0 !== Ex ? Ex : null, jx = cx("plotsGame:plotBannerCoords", {
+       } = (0, VT.G)(), hT = (0, Vd.m)("hiddenPlayerNames"), WT = (0, Vd.m)("players"), BT = null === xT ? null : null !== (wT = null === (NT = WT.byId[xT]) || void 0 === NT ? void 0 : NT.cosmetics) && void 0 !== wT ? wT : null, FT = oT("plotsGame:plotBannerCoords", {
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2892` → after: `L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2892) · [Before (L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2892)

```diff
-           children: [null !== Zx && (0, Vx.jsx)(oK.b, {
+           children: [null !== BT && (0, KT.jsx)(Gd.d, {
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2894` → after: `L2894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2894) · [Before (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2894)

```diff
-           }), null === Zx && (0, Vx.jsx)(Yx.c, {
+           }), null === BT && (0, KT.jsx)(RT.d, {
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2930` → after: `L2930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2930) · [Before (L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2930)

```diff
-           cx = new OH(xx, rx, fx, Ex), Tx = new iE(xx, rx), px = new gx(xx, Tx), hx = new cH(xx, rx, cx.nextCell), Px = new iH(xx), Zx.push((0, Bx.O)((0, vx.createElement)(BH, {
+           oT = new CN(TT, yT, GT, wT), VT = new Iw(TT, yT), hT = new cT(TT, VT), mT = new VN(TT, yT, oT.nextCell), WT = new IN(TT), BT.push((0, xT.W)((0, rT.createElement)(YN, {
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2951-L2952` → after: `L2951-L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2951-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2951-L2952) · [Before (L2951-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2951-L2952)

```diff
-         zp: () => {
-           Px.zp(), cx.zp(), Tx.zp(), px.zp()
+         wm: () => {
+           WT.wm(), oT.wm(), VT.wm(), hT.wm()
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2973-L2974` → after: `L2973-L2974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2973-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2973-L2974) · [Before (L2973-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2973-L2974)

```diff
-             cx.Lp(xx), Tx.Lp(xx)
-           } else "plotsJournal" === xx ? px.Lp(Ex) : "plotsJournalOpen" === xx ? px.openFromServer(Ex) : "plotsPreviewEnd" === xx ? Tx.endFromServer() : "plotsGuide" === xx ? ox.receiveGuide(Ex) : "plotsGuideDone" === xx && ox.receiveGuideDone()
+             oT.Qh(TT), VT.Qh(TT)
+           } else "plotsJournal" === TT ? hT.Qh(wT) : "plotsJournalOpen" === TT ? hT.openFromServer(wT) : "plotsPreviewEnd" === TT ? VT.endFromServer() : "plotsGuide" === TT ? YT.receiveGuide(wT) : "plotsGuideDone" === TT && YT.receiveGuideDone()
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2979` → after: `L2979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2979) · [Before (L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2979)

```diff
-   64128: (xx, Ex, Hx) => {
+   64083: (TT, wT, NT) => {
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2981-L2982` → after: `L2981-L2982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2981-L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2981-L2982) · [Before (L2981-L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2981-L2982)

```diff
-       b: () => Kx,
-       c: () => vx
+       c: () => dT,
+       e: () => rT
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2998` → after: `L2998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2998) · [Before (L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2998)

```diff
-         const vx = null !== (Kx = this.particles) && void 0 !== Kx ? Kx : this.make(xx, Ex, Hx);
+         const rT = null !== (dT = this.particles) && void 0 !== dT ? dT : this.make(TT, wT, NT);
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3008-L3010` → after: `L3008-L3023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3008-L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3008-L3023) · [Before (L3008-L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3008-L3010)

```diff
-           ] = xx.colours, [px, hx] = "number" === typeof xx.alpha ? [xx.alpha, xx.alpha] : xx.alpha;
-           return {
-             texture: null !== (Hx = xx.texture) && void 0 !== Hx ? Hx : xx.soft ? rx : "square_particle",
+           ] = TT.colours, [hT, mT] = "number" === typeof TT.alpha ? [TT.alpha, TT.alpha] : TT.alpha, WT = {
+             minColor: [rT, xT, YT, hT],
+             maxColor: [GT, oT, VT, mT]
+           }, BT = [{
+             timeFraction: 0,
+             ...WT
+           }];
+           return TT.hold && BT.push({
+             timeFraction: TT.hold,
+             ...WT
+           }), BT.push({
+             timeFraction: 1,
+             minColor: [rT, xT, YT, 0],
+             maxColor: [GT, oT, VT, 0]
+           }), {
+             texture: null !== (NT = TT.texture) && void 0 !== NT ? NT : TT.soft ? yT : "square_particle",
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3022-L3030` → after: `L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3035) · [Before (L3022-L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3022-L3030)

```diff
-             colorGradients: [{
-               timeFraction: 0,
-               minColor: [vx, Bx, ox, px],
-               maxColor: [fx, cx, Tx, hx]
-             }, {
-               timeFraction: 1,
-               minColor: [vx, Bx, ox, 0],
-               maxColor: [fx, cx, Tx, 0]
-             }],
+             colorGradients: BT,
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3048` → after: `L3053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3053) · [Before (L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3048)

```diff
-   41114: (xx, Ex, Hx) => {
+   40890: (TT, wT, NT) => {
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3051-L3052` → after: `L3056-L3057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3056-L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3056-L3057) · [Before (L3051-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3051-L3052)

```diff
-       g: () => ox,
-       j: () => fx
+       e: () => YT,
+       g: () => GT
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3063` → after: `L3068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3068) · [Before (L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3063)

```diff
-       return Kx.set(xx, (null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : 0) + 1), vx(), () => {
+       return dT.set(TT, (null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : 0) + 1), rT(), () => {
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3077` → after: `L3082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3082) · [Before (L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3077)

```diff
-   37319: (xx, Ex, Hx) => {
+   37185: (TT, wT, NT) => {
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3079-L3080` → after: `L3084-L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3084-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3084-L3086) · [Before (L3079-L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3079-L3080)

```diff
-       B: () => gx,
-       D: () => yx,
+       A: () => PT,
+       E: () => cT,
+       F: () => qT,
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3085` → after: `L3090-L3091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3090-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3090-L3091) · [Before (L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3085)

```diff
-       l: () => Qx,
+       k: () => iT,
+       m: () => lT,
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3090` → after: `L3094-L3095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3094-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3094-L3095) · [Before (L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3090)

```diff
-       v: () => Vx,
+       s: () => LT,
+       w: () => UT,
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3092` → after: `L3097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3097) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3092)

```diff
-       y: () => lx
+       z: () => jT
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3094` → after: `L3099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3099) · [Before (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3094)

```diff
-     var Kx = Hx(42);
+     var dT = NT(46);
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3129` → after: `L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3134) · [Before (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3129)

```diff
-         const xx = Kx.j.getItem(cx);
+         const TT = dT.i.getItem(oT);
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3136` → after: `L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3141) · [Before (L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3136)

```diff
-           ..."object" === typeof xx && null !== xx ? xx : {}
+           ..."object" === typeof TT && null !== TT ? TT : {}
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3147` → after: `L3152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3152) · [Before (L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3147)

```diff
-       }, Kx.j.setItem(cx, hx))
+       }, dT.i.setItem(oT, mT))
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3151` → after: `L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3156) · [Before (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3151)

```diff
-       return "docsOverview" === xx ? vx : "aiHelperOverview" === xx ? Bx : Px ? rx[Px] : []
+       return "docsOverview" === TT ? rT : "aiHelperOverview" === TT ? xT : WT ? yT[WT] : []
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3165` → after: `L3170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3170) · [Before (L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3165)

```diff
-           return Yx ? Yx.name === xx : "welcome" === xx
+           return RT ? RT.name === TT : "welcome" === TT
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3174` → after: `L3179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3179) · [Before (L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3174)

```diff
-       return null !== (Ex = Rx(xx).find((Ex => bx(xx, Ex)))) && void 0 !== Ex ? Ex : null
+       return null !== (wT = fT(TT).find((wT => UT(TT, wT)))) && void 0 !== wT ? wT : null
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3226` → after: `L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3231) · [Before (L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3226)

```diff
-       const Hx = Ex ? xx : Px === xx ? null : Px;
+       const NT = wT ? TT : WT === TT ? null : WT;
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3240` → after: `L3245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3245) · [Before (L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3240)

```diff
-   64645: (xx, Ex, Hx) => {
+   64625: (TT, wT, NT) => {
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3242-L3243` → after: `L3247-L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3247-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3247-L3248) · [Before (L3242-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3242-L3243)

```diff
-       d: () => Bx,
-       g: () => px
+       b: () => xT,
+       e: () => hT
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3245-L3247` → after: `L3250-L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3250-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3250-L3252) · [Before (L3245-L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3245-L3247)

```diff
-     var Kx = Hx(12047),
-       rx = Hx(12082),
-       vx = Hx(12101);
+     var dT = NT(12068),
+       yT = NT(12083),
+       rT = NT(12105);
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3249` → after: `L3254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3254) · [Before (L3249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3249)

```diff
-       ox = (0, rx.d)([
+       YT = (0, yT.c)([
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3252` → after: `L3257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3257) · [Before (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3252)

```diff
-       fx = (0, rx.d)([
+       GT = (0, yT.c)([
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3255` → after: `L3260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3260) · [Before (L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3255)

```diff
-       cx = (0, rx.d)([
+       oT = (0, yT.c)([
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3258` → after: `L3263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3263) · [Before (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3258)

```diff
-       Tx = [0, 1, 2, 3].map((xx => (0, rx.d)((0, rx.l)([
+       VT = [0, 1, 2, 3].map((TT => (0, yT.c)((0, yT.l)([
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3264` → after: `L3269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3269) · [Before (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3264)

```diff
-         sj: Ex,
+         xR: wT,
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3268-L3269` → after: `L3273-L3274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3273-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3273-L3274) · [Before (L3268-L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3268-L3269)

```diff
-       } = Kx.h[xx];
-       return void 0 !== Ex ? Ex : "CentreCross" === Hx ? ox : null !== rx && void 0 !== rx && rx.startsWith("torch") ? px.halfblockPlacement === vx.e.side ? Tx[px.rot - 1] : px.halfblockPlacement === vx.e.top ? cx : fx : Bx
+       } = dT.i[TT];
+       return void 0 !== wT ? wT : "CentreCross" === NT ? YT : null !== yT && void 0 !== yT && yT.startsWith("torch") ? hT.halfblockPlacement === rT.c.side ? VT[hT.rot - 1] : hT.halfblockPlacement === rT.c.top ? oT : GT : xT
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3272` → after: `L3277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3277) · [Before (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3272)

```diff
-   40909: (xx, Ex, Hx) => {
+   40702: (TT, wT, NT) => {
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3274` → after: `L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3279) · [Before (L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3274)

```diff
-       return null === xx || null === Ex ? xx === Ex : xx[0] === Ex[0] && xx[1] === Ex[1] && xx[2] === Ex[2]
+       return null === TT || null === wT ? TT === wT : TT[0] === wT[0] && TT[1] === wT[1] && TT[2] === wT[2]
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3281-L3282` → after: `L3286-L3287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3286-L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3286-L3287) · [Before (L3281-L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3281-L3282)

```diff
-       e: () => rx,
-       i: () => Kx
+       c: () => yT,
+       e: () => dT
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3285` → after: `L3290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3290) · [Before (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3285)

```diff
-   40937: (xx, Ex, Hx) => {
+   40729: (TT, wT, NT) => {
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3302-L3305` → after: `L3307-L3310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3307-L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3307-L3310) · [Before (L3302-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3302-L3305)

```diff
-       d: () => Bx,
-       h: () => Kx,
-       k: () => vx,
-       n: () => rx
+       e: () => xT,
+       i: () => dT,
+       j: () => rT,
+       k: () => yT
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3308` → after: `L3313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3313) · [Before (L3308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3308)

```diff
-   40932: (xx, Ex, Hx) => {
+   40726: (TT, wT, NT) => {
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3310` → after: `L3315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3315) · [Before (L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3310)

```diff
-       b: () => ox
+       e: () => YT
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3312-L3313` → after: `L3317-L3318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3317-L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3317-L3318) · [Before (L3312-L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3312-L3313)

```diff
-     var Kx = Hx(40937),
-       rx = Hx(12047);
+     var dT = NT(40729),
+       yT = NT(12068);
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3322` → after: `L3327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3327) · [Before (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3322)

```diff
-       for (const vx of Object.keys(rx.o))(0, Kx.h)(vx) ? xx.push(vx) : (0, Kx.n)(vx) && Ex.push(vx), (0, Kx.k)(vx) && Hx.push(vx), (vx.includes(" Bed Head") || vx.includes(" Strongbed Head")) && Bx.push(vx);
+       for (const rT of Object.keys(yT.n))(0, dT.i)(rT) ? TT.push(rT) : (0, dT.k)(rT) && wT.push(rT), (0, dT.j)(rT) && NT.push(rT), (rT.includes(" Bed Head") || rT.includes(" Strongbed Head")) && xT.push(rT);
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3350` → after: `L3355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3355) · [Before (L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3350)

```diff
-   64578: xx => {
+   64559: TT => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f444112d0767c3e18190fd2aa0e71217a31037766c6a8297f4169f39b1381c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f444112d0767c3e18190fd2aa0e71217a31037766c6a8297f4169f39b1381cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2f444112d0767c3e18190fd2aa0e71217a31037766c6a8297f4169f39b1381c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js#L4)

```diff
-   64716: (xx, Ex, Hx) => {
+   64722: (TT, wT, NT) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (232 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L4)

```diff
-   40495: (xx, Ex, Hx) => {
+   40262: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L7-L10` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L7-L10) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L7-L10)

```diff
-       f: () => bx,
-       j: () => Qx,
-       m: () => tx,
-       q: () => Ax
+       d: () => UT,
+       h: () => lT,
+       i: () => kT,
+       j: () => XT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L12-L13` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L12-L13) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L12-L13)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
+     var dT = NT(78),
+       yT = NT(1318),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L15-L30` → after: `L15-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L15-L30) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L15-L30)

```diff
-       Bx = Hx(4629),
-       ox = Hx(452),
-       fx = Hx(4028),
-       cx = Hx(5932),
-       Tx = Hx(30),
-       px = Hx(2460),
-       hx = Hx(42),
-       Px = Hx(2487),
-       Zx = Hx(25),
-       jx = Hx(2398),
-       Yx = Hx(1722),
-       Sx = Hx(11554),
-       dx = Hx(2426),
-       Gx = Hx(1391),
-       ux = Hx(40503),
-       ax = Hx(1482);
+       xT = NT(4720),
+       YT = NT(425),
+       GT = NT(4081),
+       oT = NT(5984),
+       VT = NT(32),
+       hT = NT(2517),
+       mT = NT(46),
+       WT = NT(2541),
+       BT = NT(26),
+       FT = NT(2454),
+       RT = NT(1777),
+       ST = NT(11546),
+       AT = NT(2485),
+       DT = NT(1414),
+       MT = NT(40266),
+       uT = NT(1513);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L38)

```diff
-       } = (0, Zx.j)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), Kx = (0, cx.f)();
+       } = (0, BT.i)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), dT = (0, oT.f)();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L68-L69) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L68-L69)

```diff
-       } = (0, Zx.j)(["isTouchScreen"]), Ex = (0, Yx.z)();
-       (0, Bx.d)();
+       } = (0, BT.i)(["isTouchScreen"]), wT = (0, RT.y)();
+       (0, xT.e)();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L79)

```diff
-         cx("movement" === rx && (0, Yx.k)() ? "padActions" : "done")
+         oT("movement" === yT && (0, RT.j)() ? "padActions" : "done")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L81)

```diff
-       const Sx = hx.j.getItem(ox.Mb) > 2,
+       const ST = mT.i.getItem(YT.zb) > 2,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L85)

```diff
-       (0, ux.d)(!Sx && !jx && dx, Rx), (0, ux.d)(!Sx && !jx && Gx);
+       (0, MT.g)(!ST && !FT && AT, fT), (0, MT.g)(!ST && !FT && DT);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L88)

```diff
-         bx && !jx && Tx.l.ap("controlsTutorialShown", "movement")
+         UT && !FT && VT.h.Xh("controlsTutorialShown", "movement")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L113) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L113)

```diff
-       const xx = (0, Yx.z)();
+       const TT = (0, RT.y)();
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L119)

```diff
-         }), xx && (0, ax.jsx)(jx.c, {
+         }), TT && (0, uT.jsx)(FT.b, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L124)

```diff
-             children: (0, ax.jsx)(jx.c, {
+             children: (0, uT.jsx)(FT.b, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L129)

```diff
-             children: [(0, ax.jsx)(jx.c, {
+             children: [(0, uT.jsx)(FT.b, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L131)

```diff
-             }), (0, ax.jsx)(jx.c, {
+             }), (0, uT.jsx)(FT.b, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L133)

```diff
-             }), (0, ax.jsx)(jx.c, {
+             }), (0, uT.jsx)(FT.b, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L147)

```diff
-       } = (0, Gx.J)(), Kx = (0, fx.l)("useInventory");
+       } = (0, DT.G)(), dT = (0, GT.l)("useInventory");
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L178)

```diff
-         }), (0, ax.jsx)(jx.c, {
+         }), (0, uT.jsx)(FT.b, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L190)

```diff
-       } = (0, Zx.j)(["isTouchScreen"]), rx = (0, Yx.z)(), vx = (0, dx.c)("OpenShop"), [Bx, ox] = (0, Kx.useState)(!1), cx = `SeenShopControls|${(0,Px.l)("connectedGame",(xx=>xx.gameNameWithVariation))}`, jx = () => (!(0, Yx.k)() || null !== (0, Sx.d)("OpenShop")) && !hx.j.getItem … [truncated]
+       } = (0, BT.i)(["isTouchScreen"]), yT = (0, RT.y)(), rT = (0, AT.e)("OpenShop"), [xT, YT] = (0, dT.useState)(!1), oT = `SeenShopControls|${(0,WT.i)("connectedGame",(TT=>TT.gameNameWithVariation))}`, FT = () => (!(0, RT.j)() || null !== (0, ST.b)("OpenShop")) && !mT.i.getItem … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L195)

```diff
-         const Ex = Tx.l.subscribe("showShopTutorial", (() => {
+         const wT = VT.h.subscribe("showShopTutorial", (() => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L199)

```diff
-           clearTimeout(xx), Tx.l.unsubscribe(Ex)
+           clearTimeout(TT), VT.h.unsubscribe(wT)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L203)

```diff
-       return (0, fx.i)("currencyAmounts", (xx => {
+       return (0, GT.h)("currencyAmounts", (TT => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L206)

```diff
-           const Kx = px.d.get("shopInfo");
+           const dT = hT.b.get("shopInfo");
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L231) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L231)

```diff
-   40681: (xx, Ex, Hx) => {
+   40465: (TT, wT, NT) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L236-L239` → after: `L234-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L234-L239) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L236-L239)

```diff
-       g: () => Sx,
-       h: () => dx,
-       l: () => Yx,
-       p: () => Px
+       f: () => BT,
+       i: () => DT,
+       k: () => ST,
+       o: () => AT,
+       p: () => RT,
+       r: () => WT
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L241-L242` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L241-L242) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L241-L242)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
+     var dT = NT(78),
+       yT = NT(1318),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L244-L250` → after: `L244-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L244-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L244-L250) · [Before (L244-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L244-L250)

```diff
-       Bx = Hx(40679),
-       ox = Hx(30),
-       fx = Hx(4003),
-       cx = Hx(1480),
-       Tx = Hx(5866),
-       px = Hx(40684),
-       hx = Hx(1482);
+       xT = NT(40458),
+       YT = NT(32),
+       GT = NT(4050),
+       oT = NT(1505),
+       VT = NT(5936),
+       hT = NT(40472),
+       mT = NT(1513);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L254-L255` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L254-L255) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L254-L255)

```diff
-       return (0, Kx.useLayoutEffect)((() => (Bx.k.set(xx, Hx.current, Ex), () => {
-         Bx.k.set(xx, null)
+       return (0, dT.useLayoutEffect)((() => (xT.i.set(TT, NT.current, wT), () => {
+         xT.i.set(TT, null)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L279-L280` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L279-L280) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L279-L280)

```diff
-         return (0, Kx.useEffect)((() => (ox.l.ap(Tx.c), () => {
-           ox.l.ap(Tx.c)
+         return (0, dT.useEffect)((() => (YT.h.Xh(VT.e), () => {
+           YT.h.Xh(VT.e)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L283)

```diff
-           className: vx()("TouchKeyHit", `TouchSlot${Hx}`, cx, {
+           className: rT()("TouchKeyHit", `TouchSlot${NT}`, oT, {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L302)

```diff
-         Ex.current && (Ex.current = !1, (0, fx.v)(xx, !1, {
+         wT.current && (wT.current = !1, (0, GT.x)(TT, !1, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L311)

```diff
-         (0, cx.k)(Hx.currentTarget, Ex), xx(Ex, Hx.nativeEvent)
+         (0, oT.j)(NT.currentTarget, wT), TT(wT, NT.nativeEvent)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L325)

```diff
-           Ex && Hx.current && (0, fx.v)(xx, !1, Kx), Hx.current = Ex, (0, fx.v)(xx, Ex, Kx)
+           wT && NT.current && (0, GT.x)(TT, !1, dT), NT.current = wT, (0, GT.x)(TT, wT, dT)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L328)

```diff
-           Hx.current && (rx.current && (0, cx.k)(rx.current, !1), vx(!1, {
+           NT.current && (yT.current && (0, oT.j)(yT.current, !1), rT(!1, {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L353) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L353)

```diff
-         }, `${xx.id}:${rx}`)
+         }, `${TT.id}:${yT}`)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L357) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L357)

```diff
-   40503: (xx, Ex, Hx) => {
+   40266: (TT, wT, NT) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L361` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L360-L361) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L361)

```diff
-       f: () => cx
+       g: () => YT,
+       i: () => oT
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L363` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L363) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L363)

```diff
-     var Kx = Hx(76);
+     var dT = NT(78);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L412) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L412)

```diff
-   40684: (xx, Ex, Hx) => {
+   40472: (TT, wT, NT) => {
```
