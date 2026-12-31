# Changed — Bundle Modifications Report (Part 104 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `104 / 104` (**64** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 103](part-103.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (1384 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1321. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31980-L32024` → after: `L148176-L148180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148176-L148180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148176-L148180) · [Before (L31980-L32024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L31980-L32024)

```diff
-           function Cm() {
-             return Bm.frameWorkMs()
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.r(xm), Qm.d(xm, {
-             annotateLoggedErrors: () => cx,
-             filterFaroItem: () => nx,
-             getPageType: () => Qx,
-             isPageLoadSampled: () => lm,
-             zD: () => ux,
-             logClientErrorFromEveryPage: () => Px,
-             logClientLineFromEveryPage: () => tx,
-             logClientMeasurement: () => Dx,
-             logDiagItem: () => bx,
-             preloadFaro: () => Jx,
-             setDiagFaroAttributes: () => yx,
- ... (29 more removed lines; see GitHub link above)
+                 function DU(...UU) {
+                   var pU, aU;
+                   for (lU(UU[MU[12]] = MU[2], UU[MU[15]] = "", UU[-MU[80]] = -MU[2]); ++UU[-MU[80]] < UU[MU[1]].length;) lU(pU = UU[MU[1]].charCodeAt(UU[-MU[80]]), aU = UU[-MU[80]] + MU[2] < UU[MU[1]].length ? UU[MU[1]].charCodeAt(UU[-MU[80]] + MU[2]) : MU[1]), 55296 <= pU && pU  … [truncated]
+                   return UU[MU[15]]
+                 }
```

#### 1322. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32026-L32038` → after: `L148182-L148186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148182-L148186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148182-L148186) · [Before (L32026-L32038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32026-L32038)

```diff
-           function dm(mm, xm) {
-             var Qm;
-             if ("" === mm) return "inline";
-             let am;
-             try {
-               am = new URL(mm)
-             } catch {
-               return "unknown"
-             }
-             if ("blob:" === am.protocol || "data:" === am.protocol) return am.protocol.slice(0, -1);
-             const Xm = null !== (Qm = am.pathname.split("/").pop()) && void 0 !== Qm ? Qm : "";
-             return (am.host === xm || bm.c.test(am.hostname) ? Xm : `${am.host}/${Xm}`).slice(0, tm)
-           }
+                 function vU(...UU) {
+                   for (lU(UU[MU[12]] = MU[2], UU[MU[2]] = Array(UU[MU[1]].length >> MU[19])), UU[MU[40]] = MU[1]; UU[MU[40]] < UU[MU[2]].length; UU[MU[40]]++) UU[MU[2]][UU[MU[40]]] = MU[1];
+                   for (UU[MU[40]] = MU[1]; UU[MU[40]] < UU[MU[1]].length * MU[3]; UU[MU[40]] += MU[3]) UU[MU[2]][UU[MU[40]] >> MU[8]] |= (UU[MU[1]].charCodeAt(UU[MU[40]] / MU[3]) & MU[11]) << MU[44] - UU[MU[40]] % MU[85];
+                   return UU[MU[2]]
+                 }
```

#### 1323. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32040-L32075` → after: `L148188-L148191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148188-L148191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148188-L148191) · [Before (L32040-L32075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32040-L32075)

```diff
-           function sm() {
-             try {
-               Sm = window.innerWidth > window.innerHeight ? "landscape" : "portrait", window.matchMedia("(orientation: landscape)").addEventListener("change", (mm => {
-                 Tm.length < rm && Tm.push({
-                   atMs: performance.now(),
-                   to: mm.matches ? "landscape" : "portrait"
-                 })
-               }))
-             } catch {}
-             try {
-               const mm = location.host,
-                 xm = (0, Dm.d)("long-animation-frame", (Qm => {
-                   if (Jm.length >= um) return void(null === xm || void 0 === xm || xm.disconnect());
-                   const am = Qm;
-                   Jm.push({
-                     startTime: am.startTime,
- ... (20 more removed lines; see GitHub link above)
+                 function AU(...UU) {
+                   for (lU(UU[MU[12]] = MU[2], UU[-MU[82]] = ""), UU[MU[19]] = MU[1]; UU[MU[19]] < UU[MU[1]].length * MU[85]; UU[MU[19]] += MU[3]) UU[-MU[82]] += String.fromCharCode(UU[MU[1]][UU[MU[19]] >> MU[8]] >>> MU[44] - UU[MU[19]] % MU[85] & MU[11]);
+                   return UU[-MU[82]]
+                 }
```

#### 1324. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32077-L32080` → after: `L148193-L148195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148193-L148195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148193-L148195) · [Before (L32077-L32080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32077-L32080)

```diff
-           function Gm(mm) {
-             return null === mm || void 0 === mm ? "none" : String(mm)
-           }
-           const fm = ["party", "prefetch", "popup"];
+                 function nU(...UU) {
+                   return UU[MU[12]] = MU[19], UU[MU[1]] >>> UU[MU[2]] | UU[MU[1]] << MU[85] - UU[MU[2]]
+                 }
```

#### 1325. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32082-L32129` → after: `L148197-L148199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148197-L148199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148197-L148199) · [Before (L32082-L32129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32082-L32129)

```diff
-           function hm(mm, xm) {
-             if ("back-forward-cache" === xm.navigation_type) return {};
-             try {
-               const xm = mm + (0, Fm.c)(),
-                 Qm = (0, em.h)(),
-                 am = {
-                   lcp_strip_shown_ms: Gm(Qm.stripArtShownAtMs)
-                 };
-               km && (am.lcp_strip_render_ms = Gm(om));
-               for (const mm of fm) am[`lcp_${mm}_ms`] = Gm(Qm.workStartedAtMs[mm]);
-               if (null !== Sm && (am.lcp_orientation_start = Sm, am.lcp_orientation = function(mm, xm, Qm) {
-                   let am = mm;
-                   for (const Xm of xm) Xm.atMs <= Qm && (am = Xm.to);
-                   return am
-                 }(Sm, Tm, xm)), Zm) {
-                 let mm = 0,
- ... (32 more removed lines; see GitHub link above)
+                 function KU(...UU) {
+                   return UU[MU[12]] = MU[19], UU[MU[1]] >>> UU[MU[2]]
+                 }
```

#### 1326. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32131-L32133` → after: `L148201-L148203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148201-L148203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148201-L148203) · [Before (L32131-L32133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32131-L32133)

```diff
-           function pm() {
-             return !(0, am.i)()
-           }
+                 function VU(...UU) {
+                   return UU[MU[12]] = MU[4], UU[MU[1]] & UU[MU[2]] ^ ~UU[MU[1]] & UU[MU[19]]
+                 }
```

#### 1327. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32135-L32145` → after: `L148205-L148207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148205-L148207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148205-L148207) · [Before (L32135-L32145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32135-L32145)

```diff
-           function lm() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-             return pm() && ((0, am.e)() || mm() < Nm)
-           }
-           const Mm = lm() || pm() && (0, nm.g)(),
-             im = null === nm.h ? 10 : 50,
-             Wm = new Set;
-           let jm, qm, zm = 0,
-             Lm = 0,
-             Cm = null,
-             Rm = null;
+                 function rU(...UU) {
+                   return UU[MU[12]] = MU[4], UU[MU[1]] & UU[MU[2]] ^ UU[MU[1]] & UU[MU[19]] ^ UU[MU[2]] & UU[MU[19]]
+                 }
```

#### 1328. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32147-L32151` → after: `L148209-L148211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148209-L148211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148209-L148211) · [Before (L32147-L32151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32147-L32151)

```diff
-           function Hm(mm) {
-             return "true" === (null === mm || void 0 === mm ? void 0 : mm.fatal)
-           }
-           const mx = new Set(["", "custom-games", "shader-packs", "player"]),
-             xx = new Set(["game", "place"]);
+                 function TU(...UU) {
+                   return UU[MU[12]] = MU[2], nU(UU[MU[1]], MU[19]) ^ nU(UU[MU[1]], MU[31]) ^ nU(UU[MU[1]], 22)
+                 }
```

#### 1329. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32153-L32157` → after: `L148213-L148215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148213-L148215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148213-L148215) · [Before (L32153-L32157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32153-L32157)

```diff
-           function Qx(mm) {
-             var xm;
-             const Qm = null !== (xm = mm.toLowerCase().split("/")[1]) && void 0 !== xm ? xm : "";
-             return mx.has(Qm) ? "home" : xx.has(Qm) ? "game" : "play" === Qm ? "play" : "other"
-           }
+                 function fU(UU) {
+                   return nU(UU, MU[9]) ^ nU(UU, 11) ^ nU(UU, 25)
+                 }
```

#### 1330. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32159-L32162` → after: `L148217-L148219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148217-L148219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148217-L148219) · [Before (L32159-L32162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32159-L32162)

```diff
-           function ax() {
-             return Qx("undefined" === typeof location ? "/" : location.pathname)
-           }
-           const Xx = ax();
+                 function WU(...UU) {
+                   return UU[MU[12]] = MU[2], nU(UU[MU[1]], MU[7]) ^ nU(UU[MU[1]], MU[83]) ^ KU(UU[MU[1]], MU[4])
+                 }
```

#### 1331. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32164-L32188` → after: `L148221-L148222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148221-L148222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148221-L148222) · [Before (L32164-L32188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32164-L32188)

```diff
-           function Ox(mm) {
-             const xm = mm.payload;
-             if (!xm.stacktrace) return mm;
-             const am = new URL(Qm.p, location.href).href,
-               Xm = xm.stacktrace.frames.map((mm => function(mm, xm) {
-                 const Qm = Em.exec(mm.filename),
-                   am = Qm && Bm.exec(mm.function);
-                 return Qm && am ? {
-                   ...mm,
-                   filename: `app:///wasm/${am[1]}`,
-                   function: Qm[1],
-                   lineno: 1,
-                   colno: parseInt(Qm[2], 16) - Number(am[2])
-                 } : mm.filename.startsWith(xm) ? {
-                   ...mm,
-                   filename: `app:///${mm.filename.slice(xm.length).split(/[?#]/)[0]}`
- ... (9 more removed lines; see GitHub link above)
+                 function qU(...UU) {
+                   return UU[MU[12]] = MU[2], nU(UU[MU[1]], 17) ^ nU(UU[MU[1]], MU[87]) ^ KU(UU[MU[1]], MU[86])
```

#### 1332. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32194-L32239` → after: `L148225-L148229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148225-L148229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148225-L148229) · [Before (L32194-L32239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32194-L32239)

```diff
-           function nx(mm) {
-             if ("exception" === mm.type) {
-               const {
-                 context: Qm,
-                 stacktrace: am
-               } = mm.payload;
-               if (! function(mm) {
-                   return void 0 !== (null === mm || void 0 === mm ? void 0 : mm.fatal)
-                 }(Qm)) {
-                 var xm;
-                 const mm = (null !== (xm = null === am || void 0 === am ? void 0 : am.frames) && void 0 !== xm ? xm : []).find((mm => Im.test(mm.filename)));
-                 if (mm && (0, cm.m)(mm.filename)) return null
-               }
-               if (!Hm(Qm)) {
-                 if (zm >= im) return null;
-                 zm++
- ... (30 more removed lines; see GitHub link above)
+                 function RU(...pU) {
+                   var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU;
+                   for (lU(pU[MU[12]] = MU[19], pU[MU[19]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), pU[MU[88]] = new Array(MU[89])), lU(pU[MU[1]][pU[MU[2]] >> MU[8]] |= MU[36] << MU[44] - pU[MU[2]] % MU[85], pU[ … [truncated]
+                     for (lU(aU = pU[MU[19]][MU[1]], EU = pU[MU[19]][MU[2]], cU = pU[MU[19]][MU[19]], XU = pU[MU[19]][MU[4]], dU = pU[MU[19]][MU[45]], HU = pU[MU[19]][MU[8]], sU = pU[MU[19]][MU[9]], hU = pU[MU[19]][MU[7]]), vU = MU[1]; vU < MU[89]; vU++) lU(pU[MU[88]][vU] = vU < M … [truncated]
+                     lU(pU[MU[19]][MU[1]] = FU(aU, pU[MU[19]][MU[1]]), pU[MU[19]][MU[2]] = FU(EU, pU[MU[19]][MU[2]]), pU[MU[19]][MU[19]] = FU(cU, pU[MU[19]][MU[19]]), pU[MU[19]][MU[4]] = FU(XU, pU[MU[19]][MU[4]]), pU[MU[19]][MU[45]] = FU(dU, pU[MU[19]][MU[45]]), pU[MU[19]][MU[8]]  … [truncated]
```

#### 1333. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32241-L32247` → after: `L148231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148231) · [Before (L32241-L32247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32241-L32247)

```diff
-                 };
-               return {
-                 ...mm,
-                 meta: em,
-                 payload: {
-                   ...xm,
-                   context: Qm
+                   return pU[MU[19]]
```

#### 1334. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32253-L32262` → after: `L148234-L148236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148234-L148236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148234-L148236) · [Before (L32253-L32262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32253-L32262)

```diff
-           function gx(mm) {
-             var xm;
-             const Qm = null === (xm = mm.meta.page) || void 0 === xm ? void 0 : xm.url;
-             return Qm ? {
-               ...mm,
-               meta: {
-                 ...mm.meta,
-                 page: {
-                   ...mm.meta.page,
-                   url: Qm.split(/[?#]/)[0]
+                 function FU(UU, pU) {
+                   var aU = (UU & MU[91]) + (pU & MU[91]);
+                   return (UU >> MU[64]) + (pU >> MU[64]) + (aU >> MU[64]) << MU[64] | aU & MU[91]
```

#### 1335. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32264-L32265` → after: `L148238-L148252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148238-L148252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148238-L148252) · [Before (L32264-L32265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32264-L32265)

```diff
-               }
-             } : mm
+                 return lU(UU[MU[12]] = MU[1], UU[MU[61]] = MU[1], UU[MU[74]] = ""), UU[-MU[90]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16 … [truncated]
+                   hex: function(...UU) {
+                     return UU[MU[12]] = MU[2], HU(EU(DU(UU[MU[1]])))
+                   },
+                   b64: pU,
+                   any: aU,
+                   hex_hmac: function(UU, pU) {
+                     return HU(cU(DU(UU), DU(pU)))
+                   },
+                   b64_hmac: pU,
+                   any_hmac: aU
+                 }
+               }(), console.log(UU[MU[92]]))
+             }
+             VU(MU[58]) in rU && pU(), qU = MU[49]
```

#### 1336. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32268-L32291` → after: `L148269-L148271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148269-L148271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148269-L148271) · [Before (L32268-L32291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32268-L32291)

```diff
-           function Yx() {
-             return Cm ??= Qm.e(41).then((() => Qm(11177))).then((mm => mm.initializeFaro({
-               url: (0, Ym.isThroughDiscordProxy)() ? `https://${Om.b.discordDomain}/jotunn/r` : Um,
-               app: {
-                 name: "bloxd-web",
-                 version: String(Xm.c),
-                 release: String(Xm.c),
-                 environment: (0, am.e)() ? "preprod" : "prod"
-               },
-               instrumentations: Mm ? [new mm.WebVitalsInstrumentation] : [],
-               webVitalsInstrumentation: {
-                 trackAttributionSources: !0
-               },
-               sessionTracking: {
-                 enabled: !1
-               },
- ... (8 more removed lines; see GitHub link above)
+         function uU(...UU) {
+           return UU[MU[12]] = MU[2], typeof XU[UU[MU[1]]] === MU[17] ? XU[UU[MU[1]]] = BU(dU[UU[MU[1]]]) : XU[UU[MU[1]]]
+         }
```

#### 1337. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32293-L32294` → after: `L148273-L148605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148273-L148605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148273-L148605) · [Before (L32293-L32294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32293-L32294)

```diff
-           function cx(mm) {
-             vx = mm
+         function YU(...UU) {
+           var pU;
+           lU(UU[MU[12]] = MU[1], pU = function(...UU) {
+             lU(UU[MU[12]] = MU[2], this.capacity = UU[MU[1]], this.length = MU[1], this.map = {}, this.head = MU[52], this.tail = MU[52])
+           }, pU.prototype.get = function(...UU) {
+             var pU;
+             return lU(UU[MU[12]] = MU[2], pU = this.map[UU[MU[1]]]), pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -MU[2]
+           }, pU.prototype.put = function(...UU) {
+             lU(UU[MU[12]] = MU[19], this.map[UU[MU[1]]] ? (this.remove(this.map[UU[MU[1]]]), this.insert(UU[MU[1]], UU[MU[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[MU[1]], UU[MU[2]])) : (this.insert(UU[MU[1]], UU[MU[2]]), this.length++))
+           }, pU.prototype.remove = function(...UU) {
+             lU(UU[MU[12]] = MU[2], UU[MU[2]] = UU[MU[1]].prev, UU[MU[40]] = UU[MU[1]].next), UU[MU[40]] && (UU[MU[40]].prev = UU[MU[2]]), UU[MU[2]] && (UU[MU[2]].next = UU[MU[40]]), this.head === UU[MU[1]] && (this.head = UU[MU[40]]), this.tail === UU[MU[1]] && (this.tail = UU[MU … [truncated]
+           }, pU.prototype.insert = function(...UU) {
+             lU(UU[MU[12]] = MU[19], UU[MU[98]] = new List(UU[MU[1]], UU[MU[2]]), this.tail ? (this.tail.next = UU[MU[98]], UU[MU[98]].prev = this.tail, this.tail = UU[MU[98]]) : (this.tail = UU[MU[98]], this.head = UU[MU[98]]), this.map[UU[MU[1]]] = UU[MU[98]])
+           }, console.log(pU))
+         }
+         if (VU(169) + MU[97] in rU && YU(), zU[uU(MU[99])][uU(MU[100])] === uU(MU[78]) || zU[uU(MU[99])][uU(MU[100])] === uU(173)) {
+ ... (317 more added lines; see GitHub link above)
```

#### 1338. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32296-L32298` → after: `L148607-L148626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148607-L148626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148607-L148626) · [Before (L32296-L32298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32296-L32298)

```diff
- 
-           function Kx(mm, xm) {
-             if (null === vx) return {};
+         };
+         return (0, bU.jsxs)(nU.V, {
+           className: "StreakFreezeControl",
+           disabled: DU || cU,
+           ariaLabel: hU("streakSave:freezeCount", {
+             count: pU
+           }),
+           onClick: () => {
+             AU()
+           },
+           children: ["\ud83e\uddca ", pU]
+         })
+       }
+ 
+       function TU(UU, pU, aU) {
+         const XU = void 0 !== (null === UU || void 0 === UU ? void 0 : UU.streakFreezePrice);
+ ... (4 more added lines; see GitHub link above)
```

#### 1339. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32300` → after: `L148628-L148631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148628-L148631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148628-L148631) · [Before (L32300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32300)

```diff
-               return vx(mm, xm)
+               const EU = await dU.e.checkStreak(pU, {
+                 today: (0, cU.n)()
+               });
+               !UU && "checked" === EU.outcome && EU.used.frozen.length > 0 && await aU()
```

#### 1340. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32302` → after: `L148633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148633) · [Before (L32302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32302)

```diff
-               return console.warn("Failed to annotate a logged client error", Qm), {}
+               console.error("Failed to check the streak", EU)
```

#### 1341. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32305-L32307` → after: `L148638-L148670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148638-L148670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148638-L148670) · [Before (L32305-L32307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32305-L32307)

```diff
- 
-           function yx(mm) {
-             Rm = mm
+         }), [XU, pU])
+       }
+       const fU = new Set;
+ 
+       function WU() {
+         const {
+           userContext: UU,
+           isUserContextUpdating: pU
+         } = (0, MU.d)(), {
+           t: aU,
+           selectedLanguage: hU
+         } = (0, HU.J)();
+         return (0, EU.useEffect)((() => {
+           const EU = UU.getPlayerName();
+           if (pU || !EU) return;
+           const HU = (0, cU.n)(),
+ ... (17 more added lines; see GitHub link above)
```

#### 1342. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32309-L32311` → after: `L148672-L148865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148672-L148865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148672-L148865) · [Before (L32309-L32311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32309-L32311)

```diff
- 
-           function ex(mm) {
-             jm = mm, null !== Cm && Fx((() => {}), "Failed to name the player in Faro")
+         }), [UU, pU, aU, hU.code]), null
+       }
+       async function qU(UU, pU, aU, EU, XU) {
+         var dU, HU;
+         let {
+           state: sU,
+           playDays: DU,
+           used: vU
+         } = UU;
+         const AU = pU - 1,
+           nU = vU.frozen.length > 0 ? Math.max(...vU.frozen) : (null !== (dU = sU.frozenPlayDays) && void 0 !== dU ? dU : []).includes(AU) ? AU : null;
+         if (null === nU) return;
+         const MU = new Set(null !== (HU = (0, cU.r)(DU)) && void 0 !== HU ? HU : []);
+         if (!0 !== await hU.NotificationProvider.showPromptPopup({
+             title: "streakSave:freezeUsedTitle",
+             subtitle: vU.frozen.length > 1 ? "streakSave:freezesUsedDetail" : "streakSave:freezeUsedDetail",
+ ... (178 more added lines; see GitHub link above)
```

#### 1343. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32313-L32330` → after: `L148867-L149080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148867-L149080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148867-L149080) · [Before (L32313-L32330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32313-L32330)

```diff
- 
-           function Fx(mm, xm) {
-             Yx().then((xm => {
-               ! function(mm) {
-                 var xm, Qm, am;
-                 const Xm = mm.api.getSession(),
-                   Om = null !== (xm = (0, Km.s)()) && void 0 !== xm ? xm : null === Xm || void 0 === Xm ? void 0 : Xm.id;
-                 (null === Xm || void 0 === Xm ? void 0 : Xm.id) === Om && (null === Xm || void 0 === Xm || null === (Qm = Xm.attributes) || void 0 === Qm ? void 0 : Qm.diag_claim) === (null === (am = Rm) || void 0 === am ? void 0 : am.diag_claim) || mm.api.setSession({
-                   id: Om,
-                   ...null !== Rm && {
-                     attributes: {
-                       ...Rm
-                     }
-                   }
-                 }), jm !== qm && (mm.api.setUser(jm), qm = jm)
-               }(xm), mm(xm)
- ... (2 more removed lines; see GitHub link above)
+         };
+         return (0, nU.jsx)(vU.j, {
+           className: "PlayerProfileStreakSave",
+           loading: VU,
+           disabled: dU,
+           onClick: () => {
+             rU()
+           },
+           analyticsClick: {
+             id: "streak_save.open",
+             value: String(aU - pU)
+           },
+           children: (0, nU.jsxs)("span", {
+             className: "PlayerProfileStreakSaveLabel",
+             children: [MU("streakSave:repairButton"), " \ud83d\udd25 ", (0, nU.jsx)(hU.j, {
+               amount: XU
+ ... (198 more added lines; see GitHub link above)
```

#### 1344. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32333-L32338` → after: `L149086-L149536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149086-L149536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149086-L149536) · [Before (L32333-L32338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32333-L32338)

```diff
- 
-           function bx(mm, xm) {
-             pm() && Fx((Qm => {
-               Qm.api.pushLog([mm], {
-                 context: xm,
-                 skipDedupe: !0
+         }), [DU, XU, EU]);
+         const AU = new Set;
+         return UU.flatMap((UU => {
+           var EU, cU;
+           if ("bloxd" === UU.type) {
+             const EU = (0, lU.p)(UU.gameNameWithVariation),
+               cU = VU.e[EU];
+             if (!cU || AU.has(EU)) return [];
+             AU.add(EU);
+             const XU = (0, vU.l)(EU, cU.smallPicture);
+             if ("classic_worlds" === EU) return [{
+               key: `bloxd-${EU}`,
+               eyebrow: cU.cardEyebrow ? pU(cU.cardEyebrow) : null,
+               name: pU("game:worlds"),
+               variationTitle: null,
+               thumbnail: XU,
+ ... (435 more added lines; see GitHub link above)
```

#### 1345. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32340-L32353` → after: `L149538-L149565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149538-L149565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149538-L149565) · [Before (L32340-L32353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32340-L32353)

```diff
-             }), "Failed to send a diag log item")
-           }
- 
-           function Vx() {
-             Mm && ((0, bm.j)(), sm(), (0, ym.g)(), Fx((() => {}), "Failed to start web vitals logging"))
-           }
- 
-           function Dx(mm, xm, Qm) {
-             Mm && Fx((am => {
-               am.api.pushMeasurement({
-                 type: mm,
-                 values: xm
-               }, {
-                 context: Qm
+             })]
+           }), (0, IU.jsxs)("div", {
+             className: "MyWorldsBlock OwnedWorldsBlock",
+             children: [(0, IU.jsxs)("h1", {
+               className: "MyWorldsSectionTitle",
+               children: [(0, IU.jsx)(WU.d, {
+                 name: "planet-ringed",
+                 kit: "duotone"
+               }), (0, IU.jsxs)("div", {
+                 className: "MyWorldsSectionTitleText",
+                 children: [(0, IU.jsx)("div", {
+                   className: "MyWorldsSectionTitleTextBackground"
+                 }), cU("homePage:ownedWorlds")]
+               })]
+             }), (0, IU.jsx)("div", {
+               className: "MyWorldsList",
+ ... (12 more added lines; see GitHub link above)
```

#### 1346. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32355-L32371` → after: `L149567-L149625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149567-L149625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149567-L149625) · [Before (L32355-L32371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32355-L32371)

```diff
-             }), "Failed to log client measurement")
-           }
- 
-           function ux(mm) {
-             Mm && Ax(mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }
- 
-           function Px(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             pm() && Ax(mm, xm)
-           }
- 
-           function tx(mm, xm) {
-             pm() && Fx((Qm => {
-               Qm.api.pushLog([mm], {
-                 context: xm,
- ... (1 more removed lines; see GitHub link above)
+             })]
+           })]
+         })
+       }
+ 
+       function tU() {
+         return aU.e(150).then((() => aU(43162))).then((UU => {
+           let {
+             showFirstWorldSetupPopup: pU
+           } = UU;
+           return pU
+         }))
+       }
+ 
+       function JU(UU) {
+         DU.NotificationProvider.showAlertPopup({
+ ... (43 more added lines; see GitHub link above)
```

#### 1347. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32373-L32384` → after: `L149627-L149770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149627-L149770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149627-L149770) · [Before (L32373-L32384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32373-L32384)

```diff
-             }), "Failed to send a client log line")
-           }
- 
-           function Jx() {
-             pm() && Yx().catch((() => {}))
-           }
- 
-           function Ax(mm, xm) {
-             try {
-               const Qm = {
-                   ...(0, gm.b)(),
-                   ...xm
+             }), (UU => {
+               console.error("Couldn't load the first world setup", UU), cU.current = !1, hU(), DU.NotificationProvider.showAlertPopup({
+                 title: "homePage:loadInterrupted",
+                 subtitle: "homePage:loadInterruptedHelp",
+                 confirmText: "general:ok"
+               })
+             })))
+           }), [dU, hU]);
+         return {
+           handleClick: (0, HU.useCallback)((UU => {
+             if (EU || UU) return void yU((UU => (0, IU.jsx)(QU, {
+               closePopup: UU
+             })));
+             if (XU.current) return;
+             const pU = yU((UU => (0, IU.jsx)(eU, {
+               closePopup: UU,
+ ... (128 more added lines; see GitHub link above)
```

#### 1348. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32386-L32401` → after: `L149772-L149774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149772-L149774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149772-L149774) · [Before (L32386-L32401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32386-L32401)

```diff
-                 am = function(mm) {
-                   return mm instanceof Error ? mm : new Error("string" === typeof mm ? mm : String(mm))
-                 }(mm),
-                 Xm = `${am.name}: ${am.message}`;
-               if ((0, cm.g)(Xm)) return;
-               const Om = `${Xm}|${JSON.stringify(Qm)}`,
-                 nm = Hm(Qm);
-               if (Wm.has(Om) || !nm && Wm.size - Lm >= wm) return;
-               Wm.add(Om), nm && Lm++;
-               const Ym = {
-                 ...Qm,
-                 ...Kx(am, Qm)
-               };
-               Fx((mm => {
-                 mm.api.pushError(am, {
-                   context: Ym
+                 children: (0, fU.jsx)("div", {
+                   className: "CustomLobbyBackgroundEmojis",
+                   children: rU && zU(xU)
```

#### 1349. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32403-L32434` → after: `L149776-L149953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149776-L149953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149776-L149953) · [Before (L32403-L32434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32403-L32434)

```diff
-               }), "Failed to log client error")
-             } catch (Qm) {
-               console.warn("Failed to log client error", Qm)
-             }
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => tm,
-             d: () => um,
-             e: () => Dm,
-             g: () => Pm,
-             h: () => ym,
-             l: () => Km,
-             m: () => Vm,
-             p: () => bm,
-             r: () => Fm
- ... (16 more removed lines; see GitHub link above)
+               }), (0, fU.jsxs)("div", {
+                 className: "CustomLobbyBody",
+                 children: [(0, fU.jsxs)("div", {
+                   className: "CustomLobbyHeader",
+                   children: [(0, fU.jsx)("div", {
+                     className: "CustomLobbyTitle",
+                     children: RU ? YU("homePage:myWorld") : HU.name
+                   }), (0, fU.jsxs)("div", {
+                     className: "CustomLobbyChipList",
+                     children: [HU.locked && (0, fU.jsx)("div", {
+                       className: "CustomLobbyChip CustomLobbyChipLocked",
+                       children: (0, fU.jsx)(VU.d, {
+                         name: HU.whitelisted ? "user-check" : "lock"
+                       })
+                     }), (0, fU.jsxs)("div", {
+                       className: "CustomLobbyChip",
+ ... (162 more added lines; see GitHub link above)
```

#### 1350. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32436-L32443` → after: `L149955-L150360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149955-L150360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149955-L150360) · [Before (L32436-L32443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32436-L32443)

```diff
-               claim: am,
-               accountId: nm,
-               badOutcome: gm
-             } = Qm, Ym = (0, Xm.e)(am);
-             return null === Ym || xm >= Ym.expMs || null !== nm && "string" !== typeof nm || null !== gm && !Om.d.includes(gm) ? null : {
-               claim: Ym,
-               accountId: nm,
-               badOutcome: gm
+               result: hU
+             } = await dU.e.reportContent(UU, pU, aU, sU, XU.WH);
+             KU.add(rU), fU(!0), (0, nU.b)({
+               translationKey: VU[hU]
+             }, (0, cU.e)(sU))
+           };
+           return (0, MU.jsx)(DU.g, {
+             tooltipInner: (0, MU.jsx)("div", {
+               children: CU(AU.d[pU].reportButtonTooltip)
+             }),
+             hoverOnly: !0,
+             children: (0, MU.jsx)("div", {
+               children: (0, MU.jsx)(vU.S, {
+                 className: bU,
+                 isLoading: WU,
+                 onClick: () => {
+ ... (390 more added lines; see GitHub link above)
```

#### 1351. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32445-L32455` → after: `L150362-L150501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R150362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L150362-L150501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L150362-L150501) · [Before (L32445-L32455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32445-L32455)

```diff
-           }
-           const Km = cm((0, gm.o)((0, gm.k)(), Ym), Date.now()),
-             ym = null !== (am = null === Km || void 0 === Km ? void 0 : Km.claim) && void 0 !== am ? am : null,
-             em = null === (null === Km || void 0 === Km ? void 0 : Km.badOutcome) ? Km.claim : null;
- 
-           function Fm(mm) {
-             const xm = (0, gm.k)();
-             try {
-               null === mm ? null === xm || void 0 === xm || xm.removeItem(Ym) : null === xm || void 0 === xm || xm.setItem(Ym, JSON.stringify(mm))
-             } catch (Qm) {
-               console.warn("Couldn't keep the diag claim", Qm)
+           }, DU = () => {
+             "visible" === document.visibilityState && hU()
+           };
+           return hU(), pU && document.addEventListener("visibilitychange", DU), () => {
+             XU = !0, clearTimeout(EU), document.removeEventListener("visibilitychange", DU)
+           }
+         }), [UU, pU, aU, cU, hU]);
+         return {
+           state: XU,
+           retry: (0, EU.useCallback)((() => {
+             sU({
+               status: "loading"
+             }), DU((UU => UU + 1))
+           }), [])
+         }
+       }
+ ... (124 more added lines; see GitHub link above)
```

#### 1352. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32457-L32467` → after: `L150503-L150676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R150503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L150503-L150676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L150503-L150676) · [Before (L32457-L32467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32457-L32467)

```diff
-           }
- 
-           function bm() {
-             return cm((0, gm.o)((0, gm.k)(), Ym), Date.now())
-           }
- 
-           function Vm(mm) {
-             const xm = bm();
-             null !== xm && null === xm.badOutcome && xm.claim.claimId === (null === ym || void 0 === ym ? void 0 : ym.claimId) && Fm({
-               ...xm,
-               badOutcome: mm
+           }, KU = () => {
+             "visible" === document.visibilityState && (UU || AU) && nU()
+           };
+           nU(), document.addEventListener("visibilitychange", KU);
+           const bU = (0, sU.q)((() => {
+             AU = !0, KU()
+           }));
+           return () => {
+             hU = !0, clearTimeout(dU), document.removeEventListener("visibilitychange", KU), bU()
+           }
+         }), [UU, pU, aU, XU, cU]), dU.accountKey === XU ? dU.state : MU(aU, pU)
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => DU,
+         f: () => vU,
+ ... (158 more added lines; see GitHub link above)
```

#### 1353. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32470-L32474` → after: `L150681-L150962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R150681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L150681-L150962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L150681-L150962) · [Before (L32470-L32474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32470-L32474)

```diff
- 
-           function Dm() {
-             var mm;
-             let xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : em;
-             return null !== (mm = null === xm || void 0 === xm ? void 0 : xm.arm.renderer) && void 0 !== mm ? mm : null
+         }), [sU, null === AU]);
+         const nU = null !== AU && void 0 !== AU ? AU : (null === DU || void 0 === DU ? void 0 : DU.key) === sU ? DU.image : void 0;
+         return (0, CU.jsxs)("div", {
+           className: "PartyStripTag",
+           children: [dU && (0, CU.jsx)(hU.d, {
+             name: "crown"
+           }), nU && (0, CU.jsx)("img", {
+             className: "PartyStripTagImage",
+             src: nU.src,
+             alt: cU
+           }), null === nU && (0, CU.jsx)("span", {
+             className: "PartyStripTagText SmallTextBold",
+             children: cU
+           })]
+         })
+       }
+ ... (266 more added lines; see GitHub link above)
```

#### 1354. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32476-L32477` → after: `L150964-L151239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R150964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L150964-L151239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L150964-L151239) · [Before (L32476-L32477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32476-L32477)

```diff
- 
-           function um(mm) {
+         }), []), UU
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => VU
+       });
+       var EU = aU(31),
+         cU = aU(2791),
+         XU = aU(951),
+         dU = aU(1577),
+         HU = aU(455),
+         sU = aU(28),
+         hU = aU(1320),
+         DU = aU(1618);
+       const vU = {
+         volume: () => {},
+ ... (260 more added lines; see GitHub link above)
```

#### 1355. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32479-L32485` → after: `L151241-L152049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R151241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L151241-L152049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L151241-L152049) · [Before (L32479-L32485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32479-L32485)

```diff
-             let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em;
-             return null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.arm.clientOptions[mm]) && void 0 !== xm ? xm : null
-           }
- 
-           function Pm() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ym;
-             return !0 === (null === mm || void 0 === mm ? void 0 : mm.arm.faro)
+             this.mustRestart() && (null === (UU = this.output) || void 0 === UU || UU.wake(), this.tryPlay())
+           }, this.restartAfterPaint = UU => {
+             this.mustRestart() ? (0, cU.b)(UU.timeStamp, this.restart) : this.wantsPlay && !this.started && hU.includes(UU.type) && VU(this.pooled)
+           }, this.followVisibility = () => {
+             if ("hidden" !== document.visibilityState) this.restart();
+             else if (!this.hiddenPaused) {
+               var UU;
+               this.hiddenPaused = !0, this.element.pause(), this.hold(!1), null === (UU = this.output) || void 0 === UU || UU.sleep()
+             }
+           }, this.url = UU, this.output = aU, this.pooled = rU();
+           const XU = this.pooled.element,
+             {
+               signal: dU
+             } = this.listening;
+           if (XU.addEventListener("canplay", (() => {
+               this.canPlay = !0
+ ... (793 more added lines; see GitHub link above)
```

#### 1356. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32487-L32498` → after: `L152051-L152119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152051-L152119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152051-L152119) · [Before (L32487-L32498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32487-L32498)

```diff
- 
-           function tm(mm) {
-             return null === mm ? [] : [{
-               abTestName: nm.xc.diagRule,
-               bucket: mm.ruleId.replace(/[.@]/g, "_")
-             }, {
-               abTestName: nm.xc.diagArm,
-               bucket: mm.arm.armId
-             }, {
-               abTestName: nm.xc.diagClaim,
-               bucket: mm.claimId
-             }]
+           this.creatorRecordingEnabled = aU.creatorRecordingEnabled, (0, NU.l)(aU.studioReplaysEnabled), (0, NU.j)(aU.studioReplaysEnabled ? "on" : "off"), !0 === aU.record ? this.startRecorder(aU) : !0 === aU.recordingNoticeNeeded ? (0, qU.e)() : (0, qU.i)(), this.checkCreatorSe … [truncated]
+         }
+         onRecordingAgreementChanged() {
+           var UU;
+           if (this.dryRun) return;
+           const pU = null !== this.recording || !0 === (null === (UU = this.startRequest) || void 0 === UU ? void 0 : UU.recordingNoticeAgreed);
+           (0, qU.f)() ? pU || this.firstStartWaiting || this.restartSession(): pU && this.stopRecordingHere("the player's agreement was withdrawn", {
+             forget: !0
+           })
+         }
+         async continueAfterLogin(UU, pU) {
+           const aU = ZU(pU);
+           this.startedFor = aU, this.startedAsGuest = !1;
+           const EU = await this.isRecorderLive() && await YU(UU.uploadToken, pU);
+           this.recording === UU && (EU ? (0, SU.c)(aU) : (this.stopRecordingHere("the account the player logged in to isn't recorded", {
+             forget: !1
+ ... (53 more added lines; see GitHub link above)
```

#### 1357. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32500-L32510` → after: `L152121-L152128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152121-L152128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152121-L152128) · [Before (L32500-L32510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32500-L32510)

```diff
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => Ym,
-             f: () => em,
-             j: () => Om,
-             k: () => gm,
-             m: () => Xm,
-             o: () => nm,
-             r: () => ym,
-             s: () => Km,
-             u: () => cm
+           dU.allowed && (null !== dU.newRecording && null === this.recording && this.startRecorder(dU.newRecording), this.withRecorder((UU => {
+             UU.addCreatorGrant(pU, dU.creatorGrant)
+           })))
+         }
+         startRecorder(UU) {
+           if (!this.dryRun && null === this.startRequest) return;
+           this.recording = UU, XU.e.set({
+             sessionReplayRecording: !0
```

#### 1358. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32512-L32519` → after: `L152130-L152296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152130-L152296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152130-L152296) · [Before (L32512-L32519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32512-L32519)

```diff
-           var am = Qm(451);
- 
-           function Xm(mm) {
-             var xm, Qm;
-             let Xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gm();
-             const [Om, Ym] = null !== (xm = null === (Qm = nm(Xm, mm)) || void 0 === Qm ? void 0 : Qm.split(":")) && void 0 !== xm ? xm : [];
-             return Om === String(am.c) && void 0 !== Ym ? Ym : null
-           }
+           const pU = {
+             platformType: IU(),
+             currentGame: this.currentGame,
+             dryRun: this.dryRun
+           };
+           null !== UU.posthog && (0, vU.g)(), this.recorder = Promise.all([aU.e(338), aU.e(175), aU.e(74)]).then((() => aU(43724))).then((aU => {
+             let {
+               SessionReplayRecorder: EU
+             } = aU;
+             return this.recording !== UU ? null : new EU(UU, pU)
+           })).catch((UU => (console.error("Failed to start the session replay recorder.", UU), null)))
+         }
+         withRecorder(UU) {
+           var pU;
+           null === (pU = this.recorder) || void 0 === pU || pU.then((pU => {
+             null !== pU && UU(pU)
+ ... (151 more added lines; see GitHub link above)
```

#### 1359. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32521-L32525` → after: `L152298-L152537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152298-L152537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152298-L152537) · [Before (L32521-L32525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32521-L32525)

```diff
-           function Om(mm, xm) {
-             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gm();
-             try {
-               null === Qm || void 0 === Qm || Qm.setItem(mm, `${String(am.c)}:${xm}`)
-             } catch {}
+       function sU(UU) {
+         if (!0 === UU.getItem(cU.b)) {
+           UU.removeItem(cU.b);
+           try {
+             var pU;
+             null === (pU = navigator.serviceWorker) || void 0 === pU || pU.getRegistration(cU.f).then((UU => null === UU || void 0 === UU ? void 0 : UU.unregister())).catch((() => {}))
+           } catch {}
+         }
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => sU,
+         f: () => dU,
+         h: () => XU,
+         j: () => cU,
+         l: () => EU,
+ ... (224 more added lines; see GitHub link above)
```

#### 1360. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32527-L32529` → after: `L152539-L152688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152539-L152688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152539-L152688) · [Before (L32527-L32529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32527-L32529)

```diff
- 
-           function nm(mm, xm) {
-             try {
+         }
+       }
+ 
+       function KU() {
+         var UU;
+         nU();
+         const pU = (0, sU.e)();
+         return null !== (UU = MU()) && void 0 !== UU ? UU : pU
+       }
+ 
+       function VU() {
+         var UU;
+         const {
+           t: pU
+         } = (0, dU.J)();
+         nU();
+ ... (134 more added lines; see GitHub link above)
```

#### 1361. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32531-L32534` → after: `L152690-L152756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152690-L152756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152690-L152756) · [Before (L32531-L32534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32531-L32534)

```diff
-               return null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.getItem(xm)) && void 0 !== Qm ? Qm : null
-             } catch {
-               return null
-             }
+               UU === this.userContext && (this.fetching.delete(pU), dU === this.generations.get(pU) && ("loaded" !== aU.kind && "loaded" === (null === (EU = this.states.get(pU)) || void 0 === EU ? void 0 : EU.kind) || this.set(pU, aU)))
+             };
+           cU.e.makeSocialApiRequest("/social/creator-monetisation/status", UU, XU, {
+             retries: 2
+           }).then((UU => {
+             hU("ok" === UU.outcome ? {
+               kind: "loaded",
+               status: UU.status
+             } : {
+               kind: "error"
+             })
+           })).catch((UU => {
+             console.error("Failed to load creator monetisation status", UU), hU({
+               kind: "error"
+             })
+           }))
+ ... (51 more added lines; see GitHub link above)
```

#### 1362. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32536-L32542` → after: `L152758-L152760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152758-L152760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152758-L152760) · [Before (L32536-L32542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32536-L32542)

```diff
- 
-           function gm() {
-             try {
-               return window.localStorage
-             } catch {
-               return null
-             }
+           load(UU) {
+             const pU = this.prefetched;
+             return this.prefetched = null, (null === pU || void 0 === pU ? void 0 : pU.userContext) === UU ? pU.response : this.fetch(UU)
```

#### 1363. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32544-L32551` → after: `L152762-L152768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152762-L152768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152762-L152768) · [Before (L32544-L32551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32544-L32551)

```diff
-           const Ym = 18e5;
- 
-           function cm() {
-             try {
-               return window.sessionStorage
-             } catch {
-               return null
-             }
+           fetch(UU) {
+             const pU = cU.e.makeSocialApiRequest("/social/creator-monetisation/agreement", UU, {}, {
+               retries: 2
+             });
+             return pU.catch((UU => {
+               console.error("Failed to load the creator agreement", UU)
+             })), pU
```

#### 1364. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32553-L32557` → after: `L152770-L154294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152770-L154294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152770-L154294) · [Before (L32553-L32557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32553-L32557)

```diff
- 
-           function Km(mm, xm, Qm, am) {
-             var Xm;
-             const Om = Number(null !== (Xm = nm(mm, xm)) && void 0 !== Xm ? Xm : NaN);
-             return Number.isFinite(Om) && Math.abs(Qm - Om) < am
+         },
+         nU = ["accountLogin", "creatorRank"];
+ 
+       function MU(UU, pU) {
+         const {
+           userContext: aU
+         } = (0, dU.d)(), cU = null !== UU.agreement ? 0 : nU.filter((pU => !UU.requirements[pU])).length, XU = pU && 0 === cU;
+         return (0, EU.useEffect)((() => {
+           if (XU) return AU.prefetch(aU)
+         }), [XU, aU]), {
+           unmetCount: cU,
+           canAccept: XU
+         }
+       }
+       async function KU(UU, pU) {
+         var aU;
+ ... (1509 more added lines; see GitHub link above)
```

#### 1365. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32559-L32565` → after: `L154296-L154866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R154296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L154296-L154866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L154296-L154866) · [Before (L32559-L32565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32559-L32565)

```diff
- 
-           function ym(mm, xm, Qm) {
-             const am = cm();
-             try {
-               null === am || void 0 === am || am.setItem(mm, String(xm))
-             } catch {
-               return !1
+           return new Promise((function(UU) {
+             var pU = 4 - HU + 1;
+             setTimeout((function() {
+               var pU = nU();
+               EU[dU] = pU, cU[dU] = HU - 1, UU(aU.e(dU))
+             }), XU(pU))
+           }))
+         }))
+       }
+     }
+   })(), (() => {
+     var UU = (UU, pU, aU, EU) => {
+         var cU = document.createElement("link");
+         cU.rel = "stylesheet", cU.type = "text/css";
+         return cU.onerror = cU.onload = XU => {
+           if (cU.onerror = cU.onload = null, "load" === XU.type) aU();
+ ... (555 more added lines; see GitHub link above)
```

#### 1366. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32567-L32575` → after: `L154868-L156178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R154868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L154868-L156178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L154868-L156178) · [Before (L32567-L32575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32567-L32575)

```diff
-             return Km(am, mm, xm, Qm)
-           }
- 
-           function em(mm, xm, Qm) {
-             return !Km(cm(), mm, xm, Qm) && ym(mm, xm, Qm)
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => ym
+           },
+           confirmText: "general:continue",
+           cancelText: "auth:keepPlayingAsGuest",
+           padStartsOn: "cancel",
+           disablePressBackgroundToClose: !0
+         });
+       return XU.getResult().then((pU => {
+         !0 === pU ? UU.confirm().catch((pU => {
+           console.error(`Failed to switch to the ${UU.userContextType} account:`, pU), (0, Tp.f)(UU.userContextType, pU)
+         })) : !1 === pU && UU.decline()
+       })), () => {
+         XU.tearDownNotification()
+       }
+     }), [UU, EU, pU])
+   }
+   var Wp = aU(5813),
+ ... (1295 more added lines; see GitHub link above)
```

#### 1367. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32577-L32604` → after: `L156180-L157044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R156180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L156180-L157044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L156180-L157044) · [Before (L32577-L32604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32577-L32604)

```diff
-           var am = Qm(882),
-             Xm = Qm(1059);
-           const Om = ["js", "wasm"];
-           (0, Xm.i)(am.n);
-           var nm = Qm(1620);
-           const gm = /^[a-z0-9][a-z0-9._@-]{0,63}$/,
-             Ym = /^[a-z0-9_-]{1,16}$/;
- 
-           function cm(mm) {
-             const xm = Object.keys(nm.e);
-             mm.onlyKnown(xm);
-             const Qm = {};
-             for (const am of xm) {
-               const xm = mm.oneOf(am, nm.e[am].values);
-               null !== xm && (Qm[am] = xm)
-             }
- ... (12 more removed lines; see GitHub link above)
+           const UU = (0, KE.m)(bU.d.stack(), ZU.t.WORLD_CODE) || (0, zE.j)(bU.d.stack());
+           UU && (YU.current ??= (0, zE.c)());
+           return !(0, ME.c)() && !UU && (qU || null === bU.d.topDialog()) && (console.log("ForceRotateMobileScreen: Closing menus"), bU.d.close(), zU()), qU && (0, VE.A)(BE.c, {
+             overridesPause: !0
+           }), () => {
+             (0, CE.m)() && (VU.e.set({
+               isKeydownEnabled: !0
+             }), qU && (0, VE.w)(BE.c))
+           }
+         }
+       }
+     }), [FU, cU, qU, zU]), (0, BE.i)(qU, FU, cU, xU), (0, yU.jsxs)("div", {
+       className: "windowedLandscape" !== FU || TU ? "" : "ForceRotateWrapper",
+       children: [SU && (0, yU.jsx)(fE, {
+         entering: nU
+       }), function() {
+ ... (849 more added lines; see GitHub link above)
```

#### 1368. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32747-L32796` → after: `L157047-L157808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R157047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L157047-L157808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L157047-L157808) · [Before (L32747-L32796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32747-L32796)

```diff
-           var am = Qm(1643);
-           const Xm = 100,
-             Om = 100,
-             nm = 8,
-             gm = 1,
-             Ym = [];
-           let cm = !1;
- 
-           function Km(mm, xm) {
-             const Qm = mm.getAttribute(xm);
-             return Qm ? `[${xm}=${Qm}]` : ""
-           }
- 
-           function ym(mm) {
-             let xm = "",
-               Qm = mm;
- ... (34 more removed lines; see GitHub link above)
+           NU.current = aU
+         }
+       });
+       return () => {
+         var pU;
+         UU(), null === (pU = NU.current) || void 0 === pU || pU.call(NU)
+       }
+     }), []);
+     const LU = (0, AU.useRef)(null),
+       GU = aU + pU.x * EU - MU / 2,
+       SU = (0, AU.useRef)(null);
+     (0, AU.useLayoutEffect)((() => {
+       const UU = LU.current,
+         pU = SU.current,
+         aU = GU + MU / 2;
+       if (SU.current = {
+ ... (746 more added lines; see GitHub link above)
```

#### 1369. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32798-L32808` → after: `L157810-L157812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R157810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L157810-L157812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L157810-L157812) · [Before (L32798-L32808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32798-L32808)

```diff
- 
-           function Vm() {
-             const mm = {
-               capture: !0,
-               passive: !0
-             };
-             window.addEventListener("pointerdown", Fm, mm), window.addEventListener("pointerup", (mm => {
-               bm(mm, "pointerup")
-             }), mm), window.addEventListener("click", (mm => {
-               bm(mm, "click")
-             }), mm), cm = !0
+           const pU = document.documentElement;
+           return pU.addEventListener("keydown", UU), () => {
+             pU.removeEventListener("keydown", UU)
```

#### 1370. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32810-L32819` → after: `L157814-L158587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R157814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L157814-L158587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L157814-L158587) · [Before (L32810-L32819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32810-L32819)

```diff
- 
-           function Dm(mm) {
-             const xm = [];
-             for (const am of Ym)
-               for (const [Qm, Xm] of Object.entries(am.atMs)) {
-                 const Om = Math.abs(Xm - mm);
-                 Om <= gm && xm.push({
-                   tap: am,
-                   event: Qm,
-                   offMs: Om
+         }), []), (0, AU.useEffect)((() => {
+           var UU;
+           pU ? null === (UU = HU.current) || void 0 === UU || UU.focus() : (MU(""), bU(""), rU([]), fU(!1))
+         }), [pU]), (0, AU.useEffect)((() => {
+           VU.e.get("searchOpen") && VU.e.set({
+             searchOpen: !1
+           })
+         }), [dU.pathname]), !pU || qU) return null;
+       const xU = KU ? [...(0, vU.z)(KU, UU).map((UU => {
+         var pU;
+         return {
+           type: "bloxdGame",
+           gameNameWithVariation: UU,
+           ccu: null !== (pU = (0, bp.e)(UU, EU)) && void 0 !== pU ? pU : 0
+         }
+       })), ...CU.map((UU => {
+ ... (758 more added lines; see GitHub link above)
```

#### 1371. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32821-L32835` → after: `L158589-L158969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R158589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L158589-L158969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L158589-L158969) · [Before (L32821-L32835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32821-L32835)

```diff
-               }
-             const Qm = xm.reduce(((mm, xm) => void 0 === mm || xm.offMs <= mm.offMs ? xm : mm), void 0);
-             if (void 0 === Qm) return {
-               tap_target: "unmatched"
-             };
-             return xm.some((mm => {
-               let {
-                 tap: xm
-               } = mm;
-               return xm.target !== Qm.tap.target
-             })) ? {
-               tap_target: "ambiguous"
-             } : {
-               tap_target: Qm.tap.target,
-               tap_target_event: Qm.event
+               },
+               children: [(0, yU.jsx)(sp.h, {}), " ", hU(hp)]
+             }), Dp.includes("giftCosmetics") && (0, yU.jsxs)(pp.J, {
+               onClick: () => {
+                 sU(), (0, Up.v)({
+                   mode: "gift",
+                   source: "profileCard",
+                   giftRecipientName: xU.name
+                 })
+               },
+               children: [(0, yU.jsx)(PU.d, {
+                 name: "store"
+               }), " ", hU("profileCard:giftCosmetics")]
+             }), NU.map((UU => (0, yU.jsxs)(pp.V, {
+               className: "SmallTextLight",
+               analyticsClick: UU.analyticsClick,
+ ... (365 more added lines; see GitHub link above)
```

#### 1372. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32837-L32847` → after: `L158971-L159034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R158971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L158971-L159034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L158971-L159034) · [Before (L32837-L32847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32837-L32847)

```diff
-           }
- 
-           function um(mm) {
-             const {
-               tap_target: xm,
-               tap_target_event: Qm
-             } = Dm(mm);
-             return void 0 === Qm ? null : xm
-           }
- 
-           function Pm(mm, xm) {
+           })]
+         }), (0, yU.jsx)(WH, {}), !(0, sU.isMobileApp)() && (0, yU.jsx)(IH, {}), (0, yU.jsx)(jH, {
+           section: UU
+         }), (0, yU.jsx)(jH, {
+           section: pU
+         }), XU && (0, yU.jsx)(LH, {}), (0, yU.jsx)(jH, {
+           section: aU
+         }), (0, yU.jsx)(jH, {
+           section: cU
+         }), (0, yU.jsx)(eH, {
+           table: EU
+         }), (0, yU.jsx)(FH, {}), null]
+       })
+     }));
+ 
+   function FH() {
+ ... (48 more added lines; see GitHub link above)
```

#### 1373. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32849-L32883` → after: `L159036-L159222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R159036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L159036-L159222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L159036-L159222) · [Before (L32849-L32883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32849-L32883)

```diff
-               inp: Qm,
-               interaction_time: am
-             } = mm;
-             return cm && "number" === typeof Qm && "number" === typeof am && "pointer" === xm.interaction_type ? Dm(am) : {}
-           }
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => am
-           });
-           const am = "data-analytics-id"
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => am,
-             h: () => cm,
-             j: () => Ym,
-             m: () => gm
- ... (19 more removed lines; see GitHub link above)
+               mouseSensitivity: UU,
+               touchscreenSensitivity: EU
+             } = VU.e.get("clientEscMenuOptions");
+             aU.e(126).then((() => aU(43107))).then((pU => {
+               let {
+                 saveLookCapture: aU
+               } = pU;
+               return aU({
+                 mouseSensitivity: UU,
+                 touchscreenSensitivity: EU
+               })
+             })).then((() => {
+               pU("idle")
+             }), (UU => {
+               console.error("The mouse look capture didn't save", UU), pU("failed")
+             }))
+ ... (171 more added lines; see GitHub link above)
```

#### 1374. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32885-L32892` → after: `L159224-L159243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R159224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L159224-L159243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L159224-L159243) · [Before (L32885-L32892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32885-L32892)

```diff
-               stripArtShownAtMs: Om,
-               workStartedAtMs: nm
-             }
-           }
-         }, , , , , , , , , (mm, xm, Qm) => {
-           function am() {
-             var mm, xm;
-             return null !== (mm = null === (xm = performance.getEntriesByType("navigation")[0]) || void 0 === xm ? void 0 : xm.activationStart) && void 0 !== mm ? mm : 0
+               key: UU,
+               cells: [{
+                 text: UU
+               }, ZH(!1), pU, pU, pU, pU, pU]
+             }
+           }
+           return {
+             key: UU,
+             cells: [{
+               text: UU
+             }, ZH(!0), ZH(aU.visible), {
+               text: aU.content,
+               tone: SH[aU.content]
+             }, {
+               text: null !== (pU = aU.dims) && void 0 !== pU ? pU : "-"
+             }, {
+ ... (4 more added lines; see GitHub link above)
```

#### 1375. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32894-L32895` → after: `L159245-L159281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R159245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L159245-L159281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L159245-L159281) · [Before (L32894-L32895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32894-L32895)

```diff
-           Qm.d(xm, {
-             c: () => am
+         }))
+       }
+     }))
+   }
+ 
+   function jH(UU) {
+     let {
+       section: pU
+     } = UU;
+     return (0, yU.jsx)(rH, {
+       title: pU.title,
+       children: pU.entries.map((UU => (0, yU.jsxs)("div", {
+         className: "DebugOverlayEntry",
+         children: [(0, yU.jsx)("span", {
+           className: "DebugOverlayLabel",
+           children: UU.label
+ ... (21 more added lines; see GitHub link above)
```

#### 1376. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32897-L32923` → after: `L159283-L160192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R159283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L159283-L160192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L159283-L160192) · [Before (L32897-L32923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32897-L32923)

```diff
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Ym,
-             d: () => um,
-             g: () => tm,
-             j: () => Dm
-           });
-           var am = Qm(1629),
-             Xm = Qm(1661);
-           const Om = [...am.c, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "assets.bloxd.io", "3l … [truncated]
-             nm = ["crazygames.com", "msn.com", "poki", "coolmathgames.com", "y8.com"],
-             gm = ["google-analytics.com", "googletagmanager.com", "posthog", "bytebrew", "clarity.ms"],
-             Ym = /^(?!(.+\.)?assets\.bloxd\.io$)(.+\.)?(bloxd\.io|bloxdhop\.io)$/,
-             cm = ["ad", "portal", "analytics", "other"];
- 
-           function Km(mm, xm) {
- ... (11 more removed lines; see GitHub link above)
+         }), (0, yU.jsx)("tbody", {
+           children: pU.rows.map((UU => (0, yU.jsx)("tr", {
+             children: UU.cells.map(((UU, aU) => (0, yU.jsx)("td", {
+               className: KU()(void 0 !== UU.tone && `DebugOverlayTone-${UU.tone}`),
+               children: UU.text
+             }, pU.columns[aU])))
+           }, UU.key)))
+         })]
+       })
+     })
+   }
+   aU(2994), aU(3943);
+   var QH = aU(1882),
+     tH = aU(7389);
+   let JH = !1;
+   var yH = aU(1983);
+ ... (894 more added lines; see GitHub link above)
```

#### 1377. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32925-L32927` → after: `L160194-L160968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R160194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L160194-L160968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L160194-L160968) · [Before (L32925-L32927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32925-L32927)

```diff
- 
-           function ym(mm, xm, Qm) {
-             return "finished" === mm ? mm : xm.responseEnd <= Qm ? "finished" : "started"
+         },
+         keepPopup: UU => {
+           this.popup = UU
+         }
+       };
+       "toast" === this.step ? this.toastKey = sE.k.showNps(UU) : this.popup = (0, MD.e)(UU, this.step)
+     }
+     checkTimedOut() {
+       if (this.over || "toast" !== this.step || null === this.toastKey) return;
+       sE.k.getToasts().some((UU => UU.key === this.toastKey)) || (this.finish(), fD(this.ask, {
+         type: "closed",
+         step: "timed_out"
+       }))
+     }
+     takeDown() {
+       var UU;
+ ... (759 more added lines; see GitHub link above)
```

#### 1378. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32929-L32949` → after: `L160970-L162517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R160970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L160970-L162517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L160970-L162517) · [Before (L32929-L32949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32929-L32949)

```diff
- 
-           function em(mm, xm) {
-             var Qm, am;
-             if (!mm) return "unknown";
-             if (!xm) return "text";
-             const Xm = null !== (Qm = mm.split(">").pop()) && void 0 !== Qm ? Qm : "",
-               Om = Xm.startsWith("#") ? "" : null !== (am = Xm.split(".")[0]) && void 0 !== am ? am : "";
-             return "img" === Om ? "img" : "image" === Om ? "svg_image" : "video" === Om ? "video" : "other_image"
-           }
-           const Fm = 1e3,
-             bm = ".GameCardContainer, .MyWorldButton";
-           let Vm = null;
- 
-           function Dm() {
-             try {
-               performance.setResourceTimingBufferSize(Fm)
- ... (5 more removed lines; see GitHub link above)
+         }
+       } else VU.e.set({
+         isUiHidden: !UU
+       })
+     })), (0, AU.useEffect)((() => {
+       (0, VE.A)("NotInGame"), (0, Fv.h)(), sU.featureFlags.useForceRotateForceFullscreenOverlay || VU.e.setClientEscMenuOptions({
+         disableFullscreen: !0
+       }), (0, Zc.I)(Da.g.getItem("crouchIsToggle")) && (0, sU.isMobile)() && VU.e.setClientEscMenuOptions({
+         crouchIsToggle: !0
+       });
+       const pU = rv(),
+         aU = () => {
+           DU(Uc.d.getCustomCssString()), nU(Uc.d.stylesGameThumbnails())
+         };
+       Uc.d.indexedDbValuesAreLoaded().then(aU);
+       const EU = Uc.d.onShownPackChange(aU),
+ ... (1532 more added lines; see GitHub link above)
```

#### 1379. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32951-L32954` → after: `L162519-L162821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R162519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L162519-L162821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L162519-L162821) · [Before (L32951-L32954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32951-L32954)

```diff
-               };
-               document.addEventListener("pointerover", mm, {
-                 capture: !0,
-                 passive: !0
+               }, XU)
+             }))
+           }, cU)))
+         })
+       })]
+     })
+   }
+   var TK = aU(3334),
+     fK = aU(7812),
+     WK = aU(7609);
+ 
+   function qK(UU) {
+     let {
+       close: pU
+     } = UU;
+     const [aU, EU] = (0, AU.useState)(!1);
+ ... (287 more added lines; see GitHub link above)
```

#### 1380. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32956-L32974` → after: `L162823-L163833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R162823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L162823-L163833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L162823-L163833) · [Before (L32956-L32974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32956-L32974)

```diff
-             } catch {}
-           }
- 
-           function um(mm, xm) {
-             if ("back-forward-cache" === xm.navigation_type) return {};
-             try {
-               const Qm = performance.getEntriesByType("resource"),
-                 am = {
-                   selector: xm.element,
-                   hasResource: Boolean(xm.resource_url)
-                 };
-               return function(mm, xm, Qm, am, Xm) {
-                 let Om = "none",
-                   nm = "none";
-                 const gm = new Set;
-                 for (const cm of mm) {
- ... (3 more removed lines; see GitHub link above)
+             }), (0, yU.jsx)(dd.e, {
+               className: "CategoryGameListTextInput",
+               placeholderText: "Search Game",
+               onValueChange: UU => {
+                 tU(UU)
+               },
+               onEnter: sp
+             }), (0, yU.jsx)(pp.c, {
+               onClick: sp,
+               children: dU("general:search")
+             })]
+           }), (0, yU.jsx)("div", {
+             className: "CategoryGameListSpace"
+           }), (0, yU.jsxs)(pp.j, {
+             className: "CategoryGameListStudioButton",
+             onClick: () => {
+ ... (995 more added lines; see GitHub link above)
```

#### 1381. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32976-L32989` → after: `L163835-L164248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R163835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L163835-L164248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L163835-L164248) · [Before (L32976-L32989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32976-L32989)

```diff
-                 const Ym = cm.filter((mm => gm.has(mm)));
-                 return {
-                   lcp_ad: Om,
-                   lcp_third_party: nm,
-                   lcp_third_party_kinds: 0 === Ym.length ? "none" : Ym.join("+"),
-                   lcp_element_kind: em(am.selector, am.hasResource),
-                   lcp_element_role: (Fm = am.selector, Fm ? Fm.includes("ChooseGameTooltip") ? "tile_tooltip" : Fm.includes("SeasonPassBackdrop") ? "strip_art" : /Update(LogPopup|Left|Right|Date|Title|Author|Description|Image)/.test(Fm) ? "update_popup" : Fm.includes("AvailableGa … [truncated]
-                   lcp_after_card_hover: null !== Xm.firstCardHoverAtMs && Xm.firstCardHoverAtMs <= xm ? "yes" : "no",
-                   landing_visit: Xm.landingVisit
-                 };
-                 var Fm
-               }(Qm, mm + (0, Xm.c)(), location.hostname, am, {
-                 firstCardHoverAtMs: Vm,
-                 landingVisit: Pm
+               }, UU))), BU.map((UU => {
+                 const pU = (0, DH.f)(MU, {
+                   tier: UU,
+                   track: PU
+                 });
+                 return pU && (0, yU.jsx)("span", {
+                   className: KU()("SeasonPassStripReward", `SeasonPassStripReward-${HU.tileState({tier:UU,track:PU})}`, {
+                     SeasonPassStripRewardTarget: UU === IU,
+                     SeasonPassStripRewardHyper: "hyper" === PU,
+                     SeasonPassStripRewardReached: UU <= HU.tier
+                   }),
+                   style: {
+                     "--tier": UU,
+                     "--past-target": UU >= IU ? 1 : 0,
+                     "--ring-progress": UU <= HU.tier ? 1 : UU === IU ? zU : 0
+                   },
+ ... (398 more added lines; see GitHub link above)
```

#### 1382. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32991-L33034` → after: `L164250-L166263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R164250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L164250-L166263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L164250-L166263) · [Before (L32991-L33034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L32991-L33034)

```diff
-             } catch {
-               return {}
-             }
-           }
-           let Pm = "unknown";
- 
-           function tm(mm) {
-             Pm = mm
-           }
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Xm,
-             f: () => ym,
-             g: () => Km,
-             h: () => cm,
-             l: () => gm,
- ... (28 more removed lines; see GitHub link above)
+             })
+           }), LU && (0, yU.jsx)("div", {
+             className: "PartyStripTaking",
+             children: (0, yU.jsx)(AU.Suspense, {
+               fallback: null,
+               children: (0, yU.jsx)(qb, {
+                 people: CU,
+                 onStills: GU
+               })
+             })
+           })]
+         }), rU.length > 0 && (0, yU.jsx)("div", {
+           className: "PartyStripStage",
+           style: {
+             "--people": rU.length,
+             gridColumn: `${Tb+1} / span ${rU.length}`
+ ... (1998 more added lines; see GitHub link above)
```

#### 1383. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L33036` → after: `L166265-L166515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R166265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L166265-L166515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L166265-L166515) · [Before (L33036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L33036)

```diff
-             return "data:" === xm.protocol ? "data:" : "blob:" === xm.protocol ? `blob:${xm.origin}` : `${xm.protocol}//${xm.host}${xm.pathname}`.slice(0, Qm)
+           })
+         }), (0, yU.jsx)("div", {
+           className: "UpdateWaitingGameLabel",
+           children: pU("updateWaiting:playWhileYouWait")
+         }), (0, yU.jsx)(uf, {}), sU && (0, yU.jsxs)("div", {
+           className: "UpdateWaitingWhatsNew",
+           children: [sU.image && (0, yU.jsx)("img", {
+             className: "UpdateWaitingWhatsNewImage",
+             src: `/textures/updateImages/${sU.image}`,
+             alt: ""
+           }), (0, yU.jsxs)("div", {
+             children: [(0, yU.jsx)("div", {
+               className: "UpdateWaitingWhatsNewLabel",
+               children: pU("updateWaiting:whatsNew")
+             }), (0, yU.jsx)("div", {
+               className: "UpdateWaitingWhatsNewTitle",
+ ... (235 more added lines; see GitHub link above)
```

#### 1384. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L33038-L33044` → after: `L166517-L167170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R166517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L166517-L167170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L166517-L167170) · [Before (L33038-L33044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L33038-L33044)

```diff
- 
-           function cm(mm, xm) {
-             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Om;
-             return "classic-script" === xm || "module-script" === xm ? Ym(mm, Qm) : mm.replace(/(\[src=)(.*)(\][^\]]*)$/, ((mm, xm, Qm, am) => `${xm}${function(mm){let xm;try{xm=new URL(mm)}catch{return""}return""===xm.host?"":`
-                   $ {
-                     xm.protocol
-                   } //${xm.host}`}(Qm)}${am}`)).slice(0,Qm)}function Km(mm){return mm.slice(0,Om)}class ym{constructor(mm,xm){this.client=mm,this.send=xm,this.worst=null,this.worstPresses=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowWorstPresses=null,t … [truncated]
+           default: {
+             const {
+               milestone: pU,
+               value: aU
+             } = Sv[cU.step];
+             EU(pU, aU, `Pay Station reported ${cU.step}`), "closedLoading" === cU.step && (UU = null)
+           }
+         }
+       })), oE.n.subscribe("msnPurchaseStep", (UU => {
+         let {
+           step: pU,
+           sinceMs: aU
+         } = UU;
+         "opened" !== pU.kind ? yv("msn_purchase_ended", aU, tv(pU)) : yv("msn_purchase_opened", aU, void 0)
+       }))
+     }(),
+ ... (638 more added lines; see GitHub link above)
```
