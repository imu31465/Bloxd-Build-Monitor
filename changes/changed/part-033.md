# Changed — Bundle Modifications Report (Part 033 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `33 / 106` (**282** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 032](part-032.md) · [Part 034 →](part-034.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (366 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 223. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2031` → after: `L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3469) · [Before (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2031)

```diff
-             rI = await (0, gr.s)(JI)
+             SO = await vD(MO)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2038` → after: `L3476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3476) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2038)

```diff
-           if (!0 === rI.ok) return (0, ur.e)(pI), wr.k.showMessage({
+           if (!0 === SO.ok) return FH++, oH(BH, TO) && bH(), xS.g.showMessage({
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2041-L2043` → after: `L3479-L3484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3479-L3484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3479-L3484) · [Before (L2041-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2041-L2043)

```diff
-           if (!bI.current || !WI.current) {
-             const II = "disabled" === rI.reason ? "feedback:disabled" : (0, ur.f)(pI) ? "feedback:failedKept" : "feedback:failed";
-             wr.k.showMessage({
+           if (!YO.current) {
+             const OO = "disabled" === SO.reason ? "feedback:disabled" : function(OO) {
+               const DO = tH();
+               return oH(BH, OO) && (null === DO || null === mH || DO === mH)
+             }(TO) ? "feedback:failedKept" : "feedback:failed";
+             return void xS.g.showMessage({
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2055` → after: `L3495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3495) · [Before (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2055)

```diff
-                 return (0, xr.x)(II.refusal, JI);
+                 return aI(OO.refusal, DO);
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2061` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3501) · [Before (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2061)

```diff
-         }, RI = oI ? gr.f.map((II => ({
+         }, FO = NO ? oO.map((OO => ({
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2063-L2064` → after: `L3503-L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3503-L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3503-L3504) · [Before (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2063-L2064)

```diff
-           label: rI(xr.h[II])
-         }))) : gr.i.map((II => ({
+           label: MO(nH[OO])
+         }))) : vO.map((OO => ({
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2066` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3506) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2066)

```diff
-           label: rI(xr.n[II])
+           label: MO(OI[OO])
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2080` → after: `L3520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3520) · [Before (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2080)

```diff
-                 options: gr.j.map((II => ({
+                 options: tO.map((OO => ({
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2082` → after: `L3522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3522) · [Before (L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2082)

```diff
-                   label: rI(xr.q[II])
+                   label: MO(GH[OO])
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2092` → after: `L3532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3532) · [Before (L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2092)

```diff
-               }), (0, yI.jsx)(yi.e, {
+               }), (0, IM.jsx)(oT.d, {
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2094` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3534) · [Before (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2094)

```diff
-                 value: null !== fI && void 0 !== fI ? fI : "",
+                 value: null !== lO && void 0 !== lO ? lO : "",
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2100` → after: `L3540-L3549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3540-L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3540-L3549) · [Before (L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2100)

```diff
-                   if (oI && "social" === II.value) return VI(AI + 1), void(0, er.c)(gI);
+                   if (NO && "social" === OO.value) return iO(yO + 1), void
+                   function(OO) {
+                     "inGame" === OO ? (EO.i.openPage(XO.s.LOBBY_LEADERBOARD), xS.g.showMessage({
+                       translationKey: "feedback:reportPlayerInGame"
+                     })) : kO.featureFlags.useSocialFeatures ? (EO.i.openPage(XO.s.SOCIAL), xS.g.showMessage({
+                       translationKey: "feedback:reportPlayerOutOfGame"
+                     })) : xS.g.showMessage({
+                       translationKey: "general:reportFromGame"
+                     })
+                   }(SO);
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2109` → after: `L3558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3558) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2109)

```diff
-               }, `${kI}-${AI}`)]
+               }, `${QO}-${yO}`)]
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2114` → after: `L3563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3563) · [Before (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2114)

```diff
-                 children: rI(xr.E[kI])
+                 children: MO(DI[QO])
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2117-L2118` → after: `L3566-L3567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3566-L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3566-L3567) · [Before (L2117-L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2117-L2118)

```diff
-                 ariaLabel: rI(xr.E[kI]),
-                 options: gr.o.map((II => ({
+                 ariaLabel: MO(DI[QO]),
+                 options: bO.map((OO => ({
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2120` → after: `L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3569) · [Before (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2120)

```diff
-                   label: rI(xr.B[kI][II])
+                   label: MO(MI[QO][OO])
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2135` → after: `L3584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3584) · [Before (L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2135)

```diff
-               }), (0, yI.jsx)(DJ.e, {
+               }), (0, IM.jsx)(MM.b, {
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2143` → after: `L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3592) · [Before (L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2143)

```diff
-             }), (0, yI.jsx)(DJ.e, {
+             }), (0, IM.jsx)(MM.b, {
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2148-L2149` → after: `L3597-L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3597-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3597-L3598) · [Before (L2148-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2148-L2149)

```diff
-               placeholderText: rI(xr.l[kI]),
-               ariaLabel: rI(xr.l[kI]),
+               placeholderText: MO(TI[QO]),
+               ariaLabel: MO(TI[QO]),
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2158` → after: `L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3607) · [Before (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2158)

```diff
-                 children: `${HI.length} / ${wI.maxTextLength}`
+                 children: `${wO.length} / ${HO.maxTextLength}`
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2160` → after: `L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3609) · [Before (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2160)

```diff
-             }), aI && (0, yI.jsx)(kr.b, {
+             }), JO && (0, IM.jsx)(EI, {
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2176` → after: `L3625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3625) · [Before (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2176)

```diff
-           children: (0, yI.jsx)(EI.g, {
+           children: (0, IM.jsx)(nD.f, {
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2189-L2192` → after: `L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3638) · [Before (L2189-L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2189-L2192)

```diff
-     function Lr(II) {
-       let {
-         showing: JI
-       } = II;
+     function XI() {
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2195-L2196` → after: `L3641-L3648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3641-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3641-L3648) · [Before (L2195-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2195-L2196)

```diff
-         JI && (0, Er.e)()
-       }), [JI]), (0, yI.jsx)("div", {
+         ! function() {
+           try {
+             eD = jD()
+           } catch (OO) {
+             eD = null, console.warn("The player report's viewport wasn't read", OO)
+           }
+         }()
+       }), []), (0, IM.jsx)("div", {
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2206-L2207` → after: `L3657-L3705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3657-L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3657-L3705) · [Before (L2206-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2206-L2207)

```diff
-     var Xr = iI(38596);
-     const Hr = (0, pI.lazy)((() => iI.e(360).then((() => iI(45134))).then((II => ({
+     var pI = MO(4125),
+       wI = MO(4116);
+ 
+     function CI() {
+       EO.i.close()
+     }
+ 
+     function ZI() {
+       const [OO, DO] = (0, TO.useState)([]);
+       return (0, TO.useEffect)((() => {
+         let OO = !1;
+         return (0, pI.d)().then((MO => {
+           OO || DO(MO)
+         })).catch((OO => {
+           console.warn("Failed to load the update logs", OO)
+         })), () => {
+ ... (33 more added lines; see GitHub link above)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2212-L2213` → after: `L3710-L3713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3710-L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3710-L3713) · [Before (L2212-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2212-L2213)

```diff
-     function hr(II) {
-       return II ? "general" : "account"
+     function RI() {
+       const OO = new Date,
+         DO = 6 * (OO.getMonth() + OO.getDate()) % XO.K.length;
+       return [...XO.K, ...XO.K].slice(DO, DO + 6)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2215-L2234` → after: `L3715-L3834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3715-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3715-L3834) · [Before (L2215-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2215-L2234)

```diff
-     const Zr = new Map,
-       Kr = (0, pI.memo)((function(II) {
-         let {
-           show: JI,
-           setBeforeResumeCallback: iI
-         } = II;
-         (0, xJ.e)();
-         const {
-           gameState: rI,
-           openSettingsCategory: gI
-         } = (0, mI.o)(["gameState", "openSettingsCategory"]), {
-           userContext: wI
-         } = (0, fI.b)(), {
-           t: MI
-         } = (0, xI.D)(), uI = (0, wJ.b)(), eI = (0, Xr.b)(), PI = (0, uJ.m)("minChunkAddDist"), LI = "inGame" === rI, [XI, HI] = (0, pI.useState)(hr(LI)), [qI, ZI] = (0, pI.useState)(null), [KI, cI] = (0, pI.useState)([]), nI = (0, pI.useRef)(function() {
-           const II = new Date,
- ... (4 more removed lines; see GitHub link above)
+ 
+     function jI() {
+       const {
+         t: OO
+       } = (0, aO.E)(), [DO] = (0, TO.useState)(RI);
+       return (0, IM.jsx)("div", {
+         className: "SettingsMenuRightInner",
+         children: (0, IM.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, IM.jsx)("div", {
+             className: "AlternativeDomainsTitle",
+             children: OO("settingsMenu:unblockedDomainsDescription")
+           }), (0, IM.jsx)("div", {
+             className: "AlternativeDomainsList",
+             children: DO.map((OO => (0, IM.jsxs)(nD.f, {
+               onClick: () => {
+ ... (104 more added lines; see GitHub link above)
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2238` → after: `L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3838) · [Before (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2238)

```diff
-               return (0, MJ.h)(wI);
+               return (0, IO.e)(sO);
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2241` → after: `L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3841) · [Before (L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2241)

```diff
-             case "jk":
+             case "Xg":
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2255-L2266` → after: `L3868-L3870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3868-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3868-L3870) · [Before (L2255-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2255-L2266)

```diff
-         (0, ap.d)("toggleFullCoordinateOverlay", (() => {
-           const II = (0, Ip.f)("showCoordinates") && (0, Ip.f)("showChunkCoordinates") && (0, Ip.f)("showFPS");
-           (0, Ip.p)("showCoordinates", !II), (0, Ip.p)("showChunkCoordinates", !II), (0, Ip.p)("showFPS", !II), uI()
-         })), (0, ap.d)("updatedChunkLoadDist", (() => {
-           uI()
-         })), (0, pI.useEffect)((() => {
-           if (ZI(null), null === mI.d.get("openSettingsCategory")) {
-             const II = (0, VI.l)() ? Zr.get(LI) : void 0;
-             HI(II && AI.includes(II) ? II : hr(LI))
-           }
-         }), [JI]), (0, pI.useEffect)((() => {
-           if (JI && FI.current) return function(II) {
+         const SD = null !== yO && void 0 !== yO ? yO : jO;
+         (0, TO.useEffect)((() => {
+           if (DO && null !== SD) return function(OO) {
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2287-L2291` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3891) · [Before (L2287-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2287-L2291)

```diff
-           }(FI.current)
-         }), [JI]), (0, pI.useEffect)((() => {
-           null !== gI && (HI(gI), Zr.set(LI, gI), mI.d.set({
-             openSettingsCategory: null
-           }))
+           }(SD)
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2293-L2298` → after: `L3893-L3896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3893-L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3893-L3896) · [Before (L2293-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2293-L2298)

```diff
-           CI.current && (CI.current.scrollTop = 0)
-         }), [XI, JI]), (0, pI.useEffect)((() => {
-           "updateLog" === XI && (0, PJ.d)().then(cI)
-         }), [XI]), (0, pI.useEffect)((() => {
-           if ((0, li.G)(PI)) return;
-           const [II, JI] = (0, wp.d)(), [iI, pI] = (0, ai.e)(PI), rI = (0, Op.f)(PI[0], II, iI), mI = (0, Op.f)(PI[1], JI, pI);
+           null !== YO.current && (YO.current.scrollTop = 0)
+         }), [qO.seq]), (0, TO.useEffect)((() => {
+           if ((0, pO.B)(fO)) return;
+           const [OO, DO] = (0, LO.e)(), [MO, TO] = (0, CO.e)(fO), SO = (0, ZO.e)(fO[0], OO, MO), HO = (0, ZO.e)(fO[1], DO, TO);
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2304-L2328` → after: `L3902-L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3902-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3902-L3913) · [Before (L2304-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2304-L2328)

```diff
-         const bI = (0, pI.useCallback)((async () => {
-           qI && (await qI(), ZI(null))
-         }), [qI]);
- 
-         function WI() {
-           pJ.b.close()
-         }
-         return (0, pI.useEffect)((() => {
-           iI((() => bI))
-         }), [bI, iI]), (0, yI.jsxs)("div", {
-           className: "LegacySettingsMenu Menu",
-           style: JI ? {} : {
-             display: "none"
-           },
-           children: [(0, yI.jsx)(gJ, {
-             columnRef: FI,
- ... (9 more removed lines; see GitHub link above)
+         const HD = (0, TO.useCallback)((OO => {
+             BO((() => OO))
+           }), []),
+           ID = (0, TO.useRef)(!1),
+           uD = (0, TO.useCallback)((async () => {
+             const OO = tO.current;
+             if (null !== OO) {
+               tO.current = null, BO(null), ID.current = !0;
+               try {
+                 await OO()
+               } finally {
+                 ID.current = !1
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2337` → after: `L3916-L3954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3916-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3916-L3954) · [Before (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2337)

```diff
-           }), (0, yI.jsxs)("div", {
+           }), []),
+           kD = (0, TO.useCallback)((async OO => {
+             iI.set(lO, OO);
+             const DO = ++rO.current;
+             OO !== DD && await uD(), DO === rO.current && hO((DO => ({
+               tab: OO,
+               seq: DO.seq + 1
+             })))
+           }), [lO, DD, uD]);
+         return (0, TO.useEffect)((() => {
+           if (null !== SO) {
+             if (zO.e.set({
+                 openSettingsCategory: null
+               }), VO.current === SO) return VO.current = null, void iI.set(lO, SO);
+             kD(SO)
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2339-L2354` → after: `L3956-L3962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3956-L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3956-L3962) · [Before (L2339-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2339-L2354)

```diff
-             className: "MenuBody SettingsMenuRight",
-             children: ["account" === XI && (0, yI.jsx)(qi, {
-               showing: JI,
-               inGame: LI
-             }), "general" === XI && (0, yI.jsx)(bi, {
-               inGame: LI
-             }), "audio" === XI && (0, yI.jsx)(Wi, {}), "notifications" === XI && (0, yI.jsx)(di, {}), "graphics" === XI && (0, yI.jsx)(gp, {
-               minChunkAddDist: null !== PI && void 0 !== PI ? PI : [2, 2],
-               getValue: Ip.f,
-               onChange: Ip.p,
-               setApplySettingsCallback: ZI
-             }), "controls" === XI && (0, yI.jsx)(Fp, {}), "crosshair" === XI && (0, yI.jsx)(tp, {
-               showing: JI
-             }), "controller" === XI && oI.featureFlags.useControllerSupport && (0, yI.jsx)(Dp.c, {}), oI.featureFlags.settings.canChangeTexturePack && "texturePack" === XI && (0, yI.jsx)(Tp.e, {}), oI.featureFlags.settings.canUseShaderPacks && "jk" === XI && (0, yI.jsx)(pI.Suspen … [truncated]
-               fallback: null,
-               children: (0, yI.jsx)(qr, {
+             className: "SettingsMenu",
+             children: (0, IM.jsxs)("div", {
+               className: "SettingsMenuRight",
+               children: [(0, IM.jsx)(eI, {
+                 tab: DD,
+                 inGame: lO,
+                 minChunkAddDist: null !== fO && void 0 !== fO ? fO : YI,
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2356-L2380` → after: `L3964-L3967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3964-L3967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3964-L3967) · [Before (L2356-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2356-L2380)

```diff
-               })
-             }), "updateLog" === XI && (0, yI.jsx)("div", {
-               className: "SettingsMenuRightInner",
-               children: (0, yI.jsx)("div", {
-                 className: "UpdateLogsContainer",
-                 children: KI.map(((II, JI) => (0, yI.jsx)(eJ.c, {
-                   updateLog: II,
-                   index: JI,
-                   close: WI
-                 }, JI)))
-               })
-             }), "information" === XI && (0, yI.jsx)("div", {
-               className: "SettingsMenuRightInner",
-               children: (0, yI.jsx)(pI.Suspense, {
-                 fallback: null,
-                 children: (0, yI.jsx)(Hr, {})
- ... (9 more removed lines; see GitHub link above)
+               }, DD), null !== JO && (0, IM.jsx)("div", {
+                 className: "SettingsMenuRightFooter",
+                 children: (0, IM.jsx)(nD.f, {
+                   className: "SettingsMenuRightFooterButton",
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2382` → after: `L3969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3969) · [Before (L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2382)

```diff
-                     window.open(`https://${II}`)
+                     uD()
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2384-L2387` → after: `L3971-L3972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3971-L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3971-L3972) · [Before (L2384-L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2384-L2387)

```diff
-                   children: [(0, yI.jsx)(hI.d, {
-                     name: "arrow-up-right-from-square"
-                   }), " ", II]
-                 }, II)))
+                   children: AO("general:apply")
+                 })
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2389-L2405` → after: `L3974-L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3974-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3974-L3976) · [Before (L2389-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2389-L2405)

```diff
-             }), "replayViewer" === XI && (0, yI.jsx)(dp.d, {}), "developerTools" === XI && (0, yI.jsx)("div", {
-               className: "SettingsMenuRightInner",
-               children: (0, yI.jsx)(hJ, {
-                 setApplySettingsCallback: ZI
-               })
-             }), "feedback" === XI && (0, yI.jsx)(Lr, {
-               showing: JI
-             }), null !== qI && (0, yI.jsx)("div", {
-               className: "SettingsMenuRightFooter",
-               children: (0, yI.jsx)(EI.g, {
-                 className: "SettingsMenuRightFooterButton",
-                 onClick: bI,
-                 children: MI("general:apply")
-               })
-             })]
-           })]
- ... (1 more removed lines; see GitHub link above)
+             })
+           })
+         }) : null
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2407-L2410` → after: `L3978-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R3978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L3978-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L3978-L4026) · [Before (L2407-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2407-L2410)

```diff
-     var yr = iI(39033),
-       cr = iI(5016),
-       nr = iI(3360);
-     const Cr = (0, pI.lazy)((() => (0, cr.c)((II => II.loadCharacterCustomisationUI()), (II => II.CharacterCustomisationUI))));
+     var fI = MO(4803);
+ 
+     function NI() {
+       const {
+         userContext: OO
+       } = (0, HO.d)(), [DO] = (0, TO.useState)(fI.h);
+       return (0, IM.jsxs)("div", {
+         className: "CharacterCustomisationLoading",
+         children: [(0, IM.jsx)("div", {
+           className: "CharacterCustomisationLoadingItems"
+         }), (0, IM.jsx)("div", {
+           className: MT()("CharacterCustomisationLoadingFigure", {
+             CharacterCustomisationLoadingJsCanvas: DO
+           }),
+           children: (0, IM.jsx)(fI.c, {
+             outfit: OO.getPlayerCosmetics()
+ ... (33 more added lines; see GitHub link above)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2419` → after: `L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4037) · [Before (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2419)

```diff
-       } = (0, fI.b)(), gI = (0, GI.usePurchasesAllowed)(), wI = (0, pI.useRef)(null);
+       } = (0, HO.d)(), QO = (0, mM.usePurchasesAllowed)(), LO = (0, TO.useRef)(null);
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2423` → after: `L4041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4041) · [Before (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2423)

```diff
-         mountKey: (null !== (MI = null === (uI = wI.current) || void 0 === uI ? void 0 : uI.mountKey) && void 0 !== MI ? MI : -1) + 1
+         mountKey: (null !== (gO = null === (zO = LO.current) || void 0 === zO ? void 0 : zO.mountKey) && void 0 !== gO ? gO : -1) + 1
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2434-L2435` → after: `L4052-L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4052-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4052-L4053) · [Before (L2434-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2434-L2435)

```diff
-       (0, ap.d)("openCustomisationTab", LI);
-       const XI = null !== (0, iJ.e)(),
+       (0, xO.f)(rI, CO);
+       const ZO = null !== (0, qI.i)(),
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2437` → after: `L4055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4055) · [Before (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2437)

```diff
-         qI = DI.qc.filter((II => "pet" === II || "aura" === II || "hands" === II || "walk" === II ? XI || (0, nr.k)(II).some((JI => JI !== `${II}_none` && (0, nr.E)(II, JI, HI))) : "cape" !== II && "nameColour" !== II || ((0, GJ.c)(EI.getPlayerRanks()) || gI || "cape" === II && ( … [truncated]
+         UO = XO.mc.filter((OO => "pet" === OO || "aura" === OO || "hands" === OO || "walk" === OO ? ZO || (0, dI.m)(OO).some((DO => DO !== `${OO}_none` && (0, dI.y)(OO, DO, KO))) : "cape" !== OO && "nameColour" !== OO || ((0, CM.b)(kO.getPlayerRanks()) || QO || "cape" === OO && ( … [truncated]
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2439-L2462` → after: `L4057-L4078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4057-L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4057-L4078) · [Before (L2439-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2439-L2462)

```diff
-       if (!mI) return null;
-       const ZI = hI.map((II => ({
-         id: II,
-         faIcon: DI.K[II],
-         title: DI.O[II],
-         redDot: !1
-       })));
-       return (0, yI.jsxs)("div", {
-         className: "Menu LegacyCharCustomisation",
-         children: [(0, yI.jsx)(gJ, {
-           items: ZI,
-           selectedItemId: xI,
-           onClick: II => {
-             LI(II)
-           }
-         }), (0, yI.jsx)("div", {
- ... (8 more removed lines; see GitHub link above)
+       return IO ? (0, IM.jsx)(GD.d, {
+         tabs: sO.map((OO => ({
+           value: OO,
+           icon: XO.S[OO],
+           label: uO(XO.V[OO])
+         }))),
+         value: EO,
+         ariaLabel: uO("general:customize"),
+         reselectable: !0,
+         onChange: CO,
+         children: (0, IM.jsx)("div", {
+           className: "Menu CharCustomisation",
+           children: (0, IM.jsxs)("div", {
+             className: "CharCustomisationMain",
+             children: [(0, MS.j)() && (0, IM.jsx)(cI, {}), (0, IM.jsx)(TO.Suspense, {
+               fallback: (0, IM.jsx)(NI, {}),
+ ... (6 more added lines; see GitHub link above)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2464-L2465` → after: `L4080-L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4080-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4080-L4081) · [Before (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2464-L2465)

```diff
-         })]
-       })
+         })
+       }) : null
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2467-L2474` → after: `L4083-L4091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4083-L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4083-L4091) · [Before (L2467-L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2467-L2474)

```diff
-     var Nr = iI(39137),
-       Ar = iI(4394);
-     const Vr = (0, pI.lazy)((() => Promise.resolve().then((() => iI(7313))).then((II => II.inGameUiLoaded().then((() => iI.e(151).then((() => iI(46269))).then((II => ({
-         default: II.LegacyLobbyLeaderboard
-       }))))))))),
-       br = (0, pI.lazy)((() => Promise.all([iI.e(331), iI.e(362), iI.e(368)]).then((() => iI(46272))).then((II => ({
-         default: II.LegacyLobbyManageView
-       })))));
+     var BI = MO(38945),
+       mI = MO(6974),
+       FI = MO(6345),
+       tI = MO(6457),
+       oI = MO(12615),
+       vI = MO(38948),
+       VI = MO(38958),
+       bI = MO(2743),
+       GI = MO(7848);
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2478` → after: `L4095-L4096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4095-L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4095-L4096) · [Before (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2478)

```diff
-         show: JI
+         item: DO,
+         size: MO
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2480` → after: `L4098-L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4098-L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4098-L4144) · [Before (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2480)

```diff
-       return JI ? (0, yI.jsx)(Gr, {}) : null
+       const {
+         image: TO,
+         schematicId: SO,
+         imageColour: HO
+       } = DO;
+       if (SO) return (0, IM.jsx)("div", {
+         className: "ShopSchematic",
+         style: MO && {
+           width: `${MO.width}rem`,
+           height: `${MO.height}rem`
+         },
+         children: (0, IM.jsx)(GI.e, {
+           game: {
+             schematicId: SO
+           }
+         })
+ ... (31 more added lines; see GitHub link above)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2483-L2494` → after: `L4147-L4166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4147-L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4147-L4166) · [Before (L2483-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2483-L2494)

```diff
-     function Gr() {
-       const II = (0, Ar.b)();
-       return (0, yI.jsxs)(yI.Fragment, {
-         children: [(0, yI.jsx)(Nr.d, {}), (0, yI.jsxs)(pI.Suspense, {
-           fallback: (0, yI.jsx)("div", {
-             className: "LobbyLeaderboardLoading",
-             children: (0, yI.jsx)(LJ.d, {})
-           }),
-           children: [II && (0, yI.jsx)(br, {
-             leaderboard: (0, yI.jsx)(Vr, {})
-           }), !II && (0, yI.jsx)(Vr, {})]
-         })]
+     function Ou(OO) {
+       let {
+         image: DO,
+         width: MO
+       } = OO;
+       const {
+         gameNameWithVariation: TO
+       } = (0, VT.i)("connectedGame"), SO = DO.endsWith(".jpg");
+       return (0, IM.jsx)("img", {
+         className: MT()({
+           ShopPixelImage: !SO
+         }),
+         style: void 0 === MO ? void 0 : {
+           width: `${SO?1.6*MO:MO}rem`,
+           height: "auto",
+           fontSize: "1.25rem"
+ ... (4 more added lines; see GitHub link above)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2497-L2523` → after: `L4169-L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4169-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4169-L4203) · [Before (L2497-L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2497-L2523)

```diff
-     iI(4802), iI(39164);
-     var jr = iI(2123),
-       or = iI(4268),
-       fr = iI(4824),
-       sr = iI(4836),
-       tr = iI(4752),
-       Sr = iI(2014),
-       Tr = iI(4948),
-       dr = iI(4832),
-       ar = iI(5166),
-       Or = iI(3386),
-       Yr = iI(5334),
-       Rr = iI(3382),
-       Qr = iI(39168),
-       Ur = iI(3281),
-       lr = iI(5322),
- ... (11 more removed lines; see GitHub link above)
+     var Du = MO(2828),
+       Mu = MO(38755),
+       Tu = MO(2558),
+       Su = MO(38970),
+       Hu = MO(1548),
+       Iu = MO(2222),
+       uu = MO(12736),
+       ku = MO(4248),
+       au = MO(4256),
+       Qu = MO(38976);
+     const Lu = [{
+       threshold: 1e12,
+       suffix: "T"
+     }, {
+       threshold: 1e9,
+       suffix: "B"
+ ... (19 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2525` → after: `L4205-L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4205-L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4205-L4206) · [Before (L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2525)

```diff
-         kind: "board"
+         normal: "0.8em",
+         big: "1em"
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2527-L2533` → after: `L4208-L4226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4208-L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4208-L4226) · [Before (L2527-L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2527-L2533)

```diff
-       Mm = {
-         display: "none"
-       };
-     let um = !1;
-     (0, FI.s)(sr.prefetchBillingOfferings);
-     const xm = (0, pI.memo)((function(II) {
-       var JI;
+       Eu = (0, TO.memo)((function(OO) {
+         let {
+           item: DO,
+           amount: MO = 0,
+           size: TO = "normal",
+           tier: SO = null
+         } = OO;
+         return (0, IM.jsx)("div", {
+           className: MT()("SmpSlot", `SmpSlot-${TO}`),
+           children: DO && (0, IM.jsx)(bI.e, {
+             itemName: DO,
+             amount: MO > 1 ? MO : 0,
+             amountFontSize: zu[TO],
+             enchantmentTier: SO
+           })
+         })
+ ... (3 more added lines; see GitHub link above)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2535` → after: `L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4228) · [Before (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2535)

```diff
-         show: iI
+         enchant: DO
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2537-L2557` → after: `L4230-L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4230-L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4230-L4244) · [Before (L2537-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2537-L2557)

```diff
-       const {
-         t: rI
-       } = (0, xI.D)(), {
-         userContext: EI
-       } = (0, fI.b)(), gI = (0, GI.usePurchasesAllowed)(), wI = EI !== KJ.NULL_USER_CONTEXT, MI = (0, Yr.l)(EI, iI), [uI, kI] = (0, xJ.e)(), {
-         page: eI,
-         urlMode: PI,
-         goTo: DI
-       } = (0, Rr.f)(), LI = function(II) {
-         return "superRank" === II.kind ? "superRank" : "pack" === II.kind ? II.pack : null
-       }(eI), {
-         gameState: XI
-       } = (0, mI.o)(["gameState"]), HI = null !== (0, rJ.r)((0, pJ.f)()), hI = "landingPage" === XI;
-       (0, Qr.b)(iI && HI && hI, "pack" === eI.kind), (0, TJ.j)(iI), (0, pm.c)(iI);
-       const ZI = (0, rm.k)();
-       (0, pI.useEffect)((() => {
- ... (5 more removed lines; see GitHub link above)
+       const MO = DO ? (0, vI.j)(DO.enchantments) : [];
+       return 0 === MO.length ? null : (0, IM.jsx)("small", {
+         className: "SmpEnchantments",
+         children: MO.map((OO => {
+           let [MO, TO] = OO;
+           return (0, IM.jsxs)("span", {
+             children: [(0, IM.jsx)(Tu.d, {
+               text: [{
+                 icon: (0, vI.e)(MO, null === DO || void 0 === DO ? void 0 : DO.enchantmentData)
+               }]
+             }), (0, vI.i)(MO, TO)]
+           }, MO)
+         }))
+       })
+     }
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2559-L2628` → after: `L4246-L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4246-L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4246-L4342) · [Before (L2559-L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2559-L2628)

```diff
-       function vI() {
-         cI((II => II + 1))
-       }(0, pI.useEffect)((() => {
-         if (iI) {
-           if (um = !0, (0, FI.i)(), UI && UI.seq !== lI.current) {
-             var II;
-             lI.current = UI.seq, "loginResume" !== UI.source && (0, FI.x)();
-             const JI = (0, FI.b)(UI);
-             PI || DI(JI), jI(null !== (II = UI.highlight) && void 0 !== II ? II : null);
-             const iI = "newPlayerDeal" === UI.source || "loginResume" === UI.source && void 0 !== UI.highlight && (0, mm.d)(EI).includes(UI.highlight);
-             sI((II => iI ? II + 1 : 0)), AI(null), "gift" === UI.mode && UI.giftRecipientName ? MI.choose(UI.giftRecipientName, "prefilled") : MI.clear(), "gift" !== UI.mode || UI.giftRecipientName || vI()
-           }
-         } else sI(0)
-       }), [iI, UI]), (0, FI.z)(iI, UI, (II => {
-         (0, YI.reportAnalyticsClick)({
-           id: "store.open",
- ... (54 more removed lines; see GitHub link above)
+     function xu(OO) {
+       let {
+         amount: DO,
+         exact: MO = !1,
+         className: TO
+       } = OO;
+       return (0, IM.jsxs)("span", {
+         className: MT()("SmpGold", TO),
+         children: [(0, IM.jsx)("span", {
+           className: "SmpCoin",
+           children: (0, IM.jsx)(bI.e, {
+             itemName: "Gold Coin",
+             amount: 0
+           })
+         }), MO ? DO.toLocaleString("en-US") : gu(DO)]
+       })
+ ... (81 more added lines; see GitHub link above)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2630-L2641` → after: `L4344-L4374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4344-L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4344-L4374) · [Before (L2630-L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2630-L2641)

```diff
-         EJ = EI.isLoggedIn();
-       (0, pI.useEffect)((() => {
-         if (!EJ || !iI) return;
-         const II = (0, mm.d)(EI),
-           JI = (0, FI.x)((JI => !0 !== JI.newPlayerDeal && !II.includes(JI.item))),
-           pI = JI && (0, Or.n)(JI, jr.r);
-         JI && pI && ((0, YI.reportAnalyticsClick)({
-           id: "store.login_resume",
-           value: JI.item
-         }), (0, FI.j)(pI))
-       }), [EJ, iI]);
-       const gJ = iI && "gift" === iJ,
+         children: (0, IM.jsx)(Tu.d, {
+           text: DO.item.description
+         })
+       })
+     }
+ 
+     function Ku(OO) {
+       return 0 === OO.options.length ? null : (0, IM.jsx)(cH.c, {
+         ...OO,
+         className: MT()("SmpChoice", OO.className),
+         reselectable: !0
+       })
+     }
+ 
+     function Uu() {
+       return (0, IM.jsx)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2644-L2653` → after: `L4377-L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4377-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4377-L4382) · [Before (L2644-L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2644-L2653)

```diff
-       const MJ = "none" !== MI.recipient.status,
-         uJ = (0, pI.useRef)(!1);
-       (0, pI.useEffect)((() => {
-         gJ ? MJ && !uJ.current && (uJ.current = !0, (0, gm.e)((() => wJ.current))) : uJ.current = !1
-       }), [gJ, MJ]);
-       const kJ = (0, Or.t)({
-         superRankDaysLeft: mJ.superRankDaysLeft,
-         openedThisSession: um || iI,
-         seenNewItems: (0, FI.h)()
-       });
+       const [QO, LO] = (0, TO.useState)(null), gO = OO => Math.max(SO, Math.min(HO, Math.floor(OO))), zO = OO => {
+         const DO = aO.current,
+           TO = "function" === typeof IO ? IO(DO, OO) : IO,
+           SO = gO(DO + TO * OO);
+         aO.current = SO, MO(SO)
+       };
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2655-L2671` → after: `L4384-L4406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4384-L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4384-L4406) · [Before (L2655-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2655-L2671)

```diff
-         (0, FI.t)(kJ)
-       }), [kJ]);
-       const eJ = "self" === iJ,
-         PJ = (0, im.f)(iI, iI && eJ && "board" === eI.kind);
-       if (!iI || !gI) return TI && dI(!1), null;
-       const DJ = kI > uI && uI <= 700,
-         LJ = !DJ && kI <= 420,
-         XJ = "gift" === iJ ? (0, Or.j)(MI.recipient) : null,
-         HJ = null !== nI,
-         qJ = "gift" === iJ ? {
-           name: XJ,
-           cosmetics: MI.recipientCosmetics,
-           gift: !0
-         } : {
-           name: wI && EI.getPlayerName() || null,
-           cosmetics: EI.getPlayerCosmetics(),
- ... (1 more removed lines; see GitHub link above)
+         if (null === QO) return;
+         let OO;
+         const DO = () => {
+             LO(null)
+           },
+           MO = setTimeout((() => {
+             OO = setInterval((() => {
+               zO(QO);
+               const OO = aO.current;
+               (QO > 0 ? OO >= HO : OO <= SO) && DO()
+             }), 70)
+           }), 380);
+         return window.addEventListener("pointerup", DO), window.addEventListener("pointercancel", DO), window.addEventListener("blur", DO), () => {
+           clearTimeout(MO), clearInterval(OO), window.removeEventListener("pointerup", DO), window.removeEventListener("pointercancel", DO), window.removeEventListener("blur", DO)
+         }
+       }), [QO]), (0, TO.useEffect)((() => {
+ ... (7 more added lines; see GitHub link above)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2674-L2678` → after: `L4445-L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4445-L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4445-L4469) · [Before (L2674-L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2674-L2678)

```diff
-       function hJ(II, JI) {
-         (0, YI.reportAnalyticsClick)({
-           id: "store.purchase_done",
-           value: `${JI?"gift":"self"}:${II}`
-         }), JI && (MI.recordGift(JI.name, II), ZJ(JI))
+     function Au(OO) {
+       return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, OO))) - 1))
+     }
+     var Ru = MO(38979),
+       ju = MO(706);
+     const eu = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
+     ju.v, wM.Tc.length;
+     new Map;
+     var yu = MO(6199);
+ 
+     function iu(OO, DO) {
+       var MO;
+       return DO && (null === (MO = OO[DO]) || void 0 === MO ? void 0 : MO.smp) || null
+     }
+ 
+     function Yu(OO, DO) {
+ ... (9 more added lines; see GitHub link above)
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2681-L2689` → after: `L4474-L4545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4474-L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4474-L4545) · [Before (L2681-L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2681-L2689)

```diff
-       function ZJ(II) {
-         (0, Yr.h)({
-           name: II.name,
-           cosmetics: II.cosmetics
-         }), DI(wm), bI((JI => {
-           var iI;
-           return {
-             name: II.name,
-             seq: (null !== (iI = null === JI || void 0 === JI ? void 0 : JI.seq) && void 0 !== iI ? iI : 0) + 1
+     function Wu(OO, DO) {
+       var MO;
+       return null !== (MO = Yu(OO, DO)[0]) && void 0 !== MO ? MO : null
+     }
+     const fu = "50% 0% 50% 0%",
+       Nu = [{
+         divisor: 864e5,
+         suffix: "d"
+       }, {
+         divisor: 36e5,
+         suffix: "h"
+       }, {
+         divisor: 6e4,
+         suffix: "m"
+       }, {
+         divisor: 1e3,
+ ... (56 more added lines; see GitHub link above)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2691` → after: `L4547-L4744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4547-L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4547-L4744) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2691)

```diff
-         }))
+           return !0
+         };
+       return OO.filter((OO => IO(OO.lowerLabel) || IO(OO.lowerName)))
+     }
+ 
+     function ru(OO, DO) {
+       var MO;
+       return null !== (MO = null === OO || void 0 === OO ? void 0 : OO[DO]) && void 0 !== MO ? MO : DO
+     }
+ 
+     function cu(OO, DO) {
+       const MO = OO.userInput;
+       return void 0 !== DO && "dropdown" === (null === MO || void 0 === MO ? void 0 : MO.type) && MO.dropdownOptions.map(oI.g).includes(DO) ? DO : function(OO) {
+         const DO = OO.userInput;
+         if ("dropdown" !== (null === DO || void 0 === DO ? void 0 : DO.type) || 0 === DO.dropdownOptions.length) return null;
+         const MO = DO.dropdownOptions.map(oI.g);
+ ... (182 more added lines; see GitHub link above)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2693-L2732` → after: `L4746-L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4746-L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4746-L4765) · [Before (L2693-L2732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2693-L2732)

```diff
-       async function yJ(II) {
-         var JI, iI;
-         if (QI.current) return;
-         AI(null), jI(null);
-         const pI = "gift" === iJ ? {
-           name: (0, Or.j)(MI.recipient),
-           cosmetics: MI.recipientCosmetics
-         } : null;
-         if (pI && !pI.name) return void vI();
-         const rI = "superRank" === II ? (0, jJ.s)(Date.now()).id : (0, or.e)(II),
-           mI = (0, FI.f)();
-         QI.current = !0;
-         const EI = await (0, dr.g)(rI, null !== (JI = null === pI || void 0 === pI ? void 0 : pI.name) && void 0 !== JI ? JI : null, nJ.h, mI);
-         if (QI.current = !1, !EI) return;
-         CI(II);
-         const gI = await tr.premiumCurrencyWalletStore.purchase(rI, null !== (iI = null === pI || void 0 === pI ? void 0 : pI.name) && void 0 !== iI ? iI : null, EI, mI);
- ... (24 more removed lines; see GitHub link above)
+     }
+ 
+     function Vu(OO) {
+       let {
+         browser: DO,
+         children: MO
+       } = OO;
+       const {
+         t: TO
+       } = (0, aO.E)(), SO = mu();
+       return (0, IM.jsxs)("div", {
+         className: "SmpTopBar",
+         children: [(0, IM.jsx)("div", {
+           className: "SmpSearch",
+           children: (0, IM.jsx)(MM.b, {
+             className: "SmpSearchInput",
+ ... (4 more added lines; see GitHub link above)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2734-L2735` → after: `L4767-L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4767-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4767-L4995) · [Before (L2734-L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2734-L2735)

```diff
-             giftCta: JI && (0, yI.jsx)(zr.g, {
-               state: "gift" === iJ ? JI.state : "needsRecipient",
+             blurOnEnter: !0,
+             onEnter: () => {
+               const OO = hu(DO.catalogue, DO.query)[0];
+               OO ? DO.pickItem(OO.name) : DO.query.trim() && SO.notify(TO("smpShop:noItemsFound", {
+                 query: DO.query.trim()
+               }))
+             }
+           }, DO.searchBoxKey)
+         }), MO]
+       })
+     }
+ 
+     function bu(OO) {
+       let {
+         browser: DO,
+         recentLabel: MO,
+ ... (213 more added lines; see GitHub link above)
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2737-L2739` → after: `L4997-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4997-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L4997-L5121) · [Before (L2737-L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2737-L2739)

```diff
-               price: (FJ = II, "superRank" === FJ ? (0, jJ.s)(Date.now()).price : (0, or.f)(FJ)),
-               busy: HJ,
-               onAct: () => {
+               meta: TO
+             } = OO;
+             const IO = TO.quantity * TO.pricePerItem;
+             return (0, IM.jsx)(Mk, {
+               itemKey: DO,
+               item: TO.item,
+               title: MO.customTitle,
+               quantity: TO.quantity,
+               pricePerItem: TO.pricePerItem,
+               seller: TO.seller,
+               expiresAt: TO.expiresAt,
+               enchant: MO.enchant,
+               busy: SO.isPending(DO) || null !== TO.seller && !1 === MO.canBuy,
+               canAfford: SO.canAfford(MO, IO),
+               grid: HO,
+               onBuy: SO.act
+ ... (109 more added lines; see GitHub link above)
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2742-L2759` → after: `L5124-L12375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R5124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L5124-L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L5124-L12375) · [Before (L2742-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2742-L2759)

```diff
-               onNeedRecipient: () => {
-                 aI.current ? aI.current.focus() : (DI(wm), vI())
-               },
-               highlight: WI === II
-             }),
-             giftNote: pI && rI(pI),
-             recipientInput: (0, yI.jsx)(vr.e, {
-               className: "CosmeticShopGiftRecipientInput",
-               placeholderText: rI("socialBar:enterPlayerName"),
-               giftRecipient: MI,
-               inputRef: aI,
-               text: MI.query
-             }),
-             onBuyForYourself: MI.clear,
-             ownedPacks: JJ,
-             startAsGift: "gift" === iJ,
- ... (2 more removed lines; see GitHub link above)
+               children: (0, IM.jsx)(Eu, {
+                 item: DO,
+                 amount: MO
+               })
+             }, DO)
+           })) : (0, IM.jsx)("span", {
+             className: "SmpMuted",
+             children: zO("smpShop:nothingToList")
+           })
+         }), ("list" === xO || !XO) && (0, IM.jsxs)("div", {
+           className: "SmpItemSearch",
+           children: [(0, IM.jsx)(MM.b, {
+             className: "SmpSearchInput",
+             placeholderText: zO("list" === xO ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
+             defaultValue: UO,
+             onValueChange: sO,
+ ... (7236 more added lines; see GitHub link above)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2761-L2765` → after: `L12377-L12400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12377-L12400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12377-L12400) · [Before (L2761-L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2761-L2765)

```diff
-       }
-       var FJ;
-       "superRank" === eI.kind && null !== mJ.superRank && (CJ = (0, yI.jsx)("div", {
-         ref: SI,
-         className: qI()(cJ, "StoreDetailView"),
+       })
+     }
+ 
+     function IE(OO, DO) {
+       return OO ? null : "claimed" === DO ? "bolt" : "padlock"
+     }
+ 
+     function uE(OO) {
+       let {
+         tier: DO,
+         track: MO,
+         reward: TO,
+         tileState: SO,
+         claiming: HO,
+         ownedSuperGems: IO,
+         hyperMark: uO,
+ ... (8 more added lines; see GitHub link above)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2767-L2776` → after: `L12402-L12410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12402-L12410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12402-L12410) · [Before (L2767-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2767-L2776)

```diff
-           state: mJ.superRank.state,
-           daysLeft: mJ.superRankDaysLeft,
-           wearer: qJ,
-           mode: iJ,
-           giftName: XJ,
-           busy: HJ,
-           highlight: "superRank" === WI,
-           purchaseError: NI,
-           onBack: () => {
-             DI(wm)
+           reward: TO,
+           tileState: SO,
+           track: MO,
+           size: "large",
+           onClaim: () => {
+             QO({
+               tier: DO,
+               track: MO
+             })
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2778-L2779` → after: `L12412-L12419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12412-L12419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12412-L12419) · [Before (L2778-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2778-L2779)

```diff
-           onChooseRecipient: () => {
-             DI(wm), vI()
+           claiming: HO,
+           hyperMark: uO,
+           ownedSuperGems: IO,
+           onPreview: () => {
+             (0, mz.h)(TO, {
+               tier: DO,
+               track: MO
+             })
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2781-L2783` → after: `L12421-L12424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12421-L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12421-L12424) · [Before (L2781-L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2781-L2783)

```diff
-           onAct: () => {
-             yJ("superRank")
-           }
+           children: kO && (0, IM.jsx)("span", {
+             className: "SeasonPassTrackFinalRibbon",
+             children: LO("seasonPass:finalReward")
+           })
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2785-L2804` → after: `L12426-L12538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12426-L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12426-L12538) · [Before (L2785-L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2785-L2804)

```diff
-       }));
-       const NJ = null === CJ;
-       return NJ && !TI && dI(!0), NJ || TI ? (0, yI.jsxs)(yI.Fragment, {
-         children: [CJ, (0, yI.jsxs)("div", {
-           ref: tI,
-           className: cJ,
-           style: NJ ? void 0 : Mm,
-           onScroll: II => {
-             NJ && (RI.current = II.currentTarget.scrollTop)
-           },
-           children: [(0, yI.jsx)("div", {
-             className: "StoreTopRow",
-             children: (0, yI.jsx)(lr.c, {
-               selfName: wI ? EI.getPlayerName() : "",
-               giftRecipient: MI,
-               suggestionsVersion: null !== (JI = null === VI || void 0 === VI ? void 0 : VI.seq) && void 0 !== JI ? JI : 0,
- ... (4 more removed lines; see GitHub link above)
+       }) : (0, IM.jsx)("div", {
+         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${MO}`
+       })
+     }
+     var kE = MO(5254),
+       aE = (MO(39140), MO(7114)),
+       QE = MO(4925);
+ 
+     function LE(OO, DO) {
+       return null === OO ? {
+         name: DO("seasonPass:giftingUltraCharacter"),
+         previewUrl: null
+       } : gE(OO)
+     }
+ 
+     function gE(OO) {
+ ... (97 more added lines; see GitHub link above)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2806-L2810` → after: `L12540-L12632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12540-L12632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12540-L12632) · [Before (L2806-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2806-L2810)

```diff
-           }), VI && (0, yI.jsxs)(RJ.d, {
-             level: 3,
-             className: "StoreNotice StoreNoticeGiftSent",
-             onClick: () => {
-               bI(null)
+           })]
+         }), null === DO && (0, IM.jsx)("p", {
+           className: "SeasonPassRewardPreviewDescription",
+           children: uO("seasonPass:giftingUltraCharacterText")
+         }), null !== DO && void 0 !== HO && (0, IM.jsxs)("p", {
+           className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
+           children: [(0, IM.jsx)(NL.d, {
+             tier: FQ.c[DO].tier
+           }), uO("seasonPass:giftingTopPrizeText", {
+             places: HO
+           })]
+         }), null !== LO && (0, IM.jsxs)("div", {
+           className: MT()("SeasonPassRewardPreviewState SmallTextBold", {
+             "SeasonPassRewardPreviewState-claimed": 0 === SO
+           }),
+           children: [(0, IM.jsx)(OM.b, {
+ ... (77 more added lines; see GitHub link above)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2812-L2815` → after: `L12634-L12752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12634-L12752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12634-L12752) · [Before (L2812-L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2812-L2815)

```diff
-             children: [(0, yI.jsx)(Sr.c, {
-               showSignal: VI.seq
-             }), Or.e, " ", rI("store:giftSent", {
-               name: VI.name
+             accruing: TO
+           })]
+         }), TO && (0, IM.jsx)(zE, {
+           className: "SeasonGiftingExplainerCta"
+         }), IO && (0, IM.jsx)(XE.e, {
+           className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
+           source: "seasonGiftingTierGift"
+         })]
+       })
+     }
+ 
+     function wE(OO) {
+       let {
+         prize: DO,
+         accruing: MO
+       } = OO;
+ ... (103 more added lines; see GitHub link above)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2817-L2836` → after: `L12754-L12796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12754-L12796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12754-L12796) · [Before (L2817-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2817-L2836)

```diff
-           }, VI.seq), !VI && NI && (0, yI.jsx)("div", {
-             className: "StoreNotice StoreNoticeError",
-             children: rI(NI)
-           }), eJ && PJ.claimFailed, (0, yI.jsx)(Br.c, {
-             layout: mJ,
-             hidden: !NJ,
-             mountAtOnce: null !== OI.current,
-             bundleGift: "gift" === iJ ? {
-               recipientName: XJ,
-               lookingUp: "pending" === MI.recipient.status,
-               busy: HJ,
-               onNeedRecipient: vI,
-               onSent: II => {
-                 (0, YI.reportAnalyticsClick)({
-                   id: "store.purchase_done",
-                   value: "gift:superGems"
- ... (4 more removed lines; see GitHub link above)
+           }), "unnumbered" === kO && (0, IM.jsx)("span", {
+             className: "SeasonGiftingPlayer",
+             children: uO("seasonPass:giftingYou")
+           }), "unranked" === kO && (0, IM.jsx)("span", {
+             className: "SeasonGiftingPlayer",
+             children: uO("seasonPass:giftingNotRanked", {
+               places: ZE.h.toLocaleString()
+             })
+           }), (0, IM.jsx)(jE, {
+             superGems: gO,
+             lastTier: zO
+           })]
+         })]
+       })
+     }
+ 
+ ... (27 more added lines; see GitHub link above)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2848-L2859` → after: `L12799-L12812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12799-L12812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12799-L12812) · [Before (L2848-L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2848-L2859)

```diff
-             onAct: yJ,
-             onNeedRecipient: vI,
-             dailyDropTile: eJ && PJ.tile,
-             rankWearer: qJ,
-             portrait: DJ,
-             dealBanner: "self" === iJ && null !== zI && (0, yI.jsx)(Em.d, {
-               view: zI,
-               highlight: WI,
-               scrollSignal: oI,
-               onScrolledIntoView: () => {
-                 sI(0)
-               }
+             showLocation: !1
+           })
+         }), MO && (0, IM.jsx)(RE, {
+           topPlace: DO.topPlace,
+           config: TO,
+           accruing: SO
+         }), !MO && (0, IM.jsxs)(IM.Fragment, {
+           children: [1 === DO.topPlace && (0, IM.jsx)("span", {
+             className: "SeasonGiftingRowCrown",
+             title: uO("seasonPass:giftingWinsCharacter"),
+             "aria-label": uO("seasonPass:giftingWinsCharacter"),
+             role: "img",
+             children: (0, IM.jsx)(OM.b, {
+               name: "crown"
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2861` → after: `L12814-L12823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12814-L12823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12814-L12823) · [Before (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2861)

```diff
-           }), PJ.reveal]
+           }), null !== DO.topPlace && null !== HO && (0, IM.jsx)("img", {
+             className: "SeasonGiftingRowCape",
+             src: HO,
+             alt: uO("seasonPass:giftingWinsCape"),
+             title: uO("seasonPass:giftingWinsCape"),
+             draggable: !1
+           })]
+         }), (0, IM.jsx)(jE, {
+           superGems: DO.superGems,
+           lastTier: IO
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2863-L2865` → after: `L12825-L12906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12825-L12906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12825-L12906) · [Before (L2863-L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2863-L2865)

```diff
-       }) : CJ
-     }));
-     var km = iI(39272);
+       })
+     }
+     const AE = {
+       seasonGifting1GiftBot: "robot"
+     };
+ 
+     function RE(OO) {
+       let {
+         topPlace: DO,
+         config: MO,
+         accruing: TO
+       } = OO;
+       const {
+         t: SO
+       } = (0, aO.E)(), IO = (0, HO.d)().userContext.getOwnedCosmeticPacks();
+       if (null === DO) return null;
+ ... (66 more added lines; see GitHub link above)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2869` → after: `L12910-L12911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12910-L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12910-L12911) · [Before (L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2869)

```diff
-         show: JI
+         superGems: DO,
+         lastTier: MO
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2897-L2928` → after: `L12915-L12924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12915-L12924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12915-L12924) · [Before (L2897-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2897-L2928)

```diff
-       } = (0, xI.D)(), {
-         state: JI
-       } = (0, Km.i)(), iI = (0, Zm.k)("loaded" === JI.status ? JI.recentPlayers : []), pI = (0, Zm.n)(), rI = "loaded" === JI.status && 0 === iI.length;
-       return (0, yI.jsxs)(cm.c, {
-         className: qI()("SocialMenuBox SocialMenuRecentPlayers", {
-           SocialMenuBoxEmpty: rI
-         }),
-         children: [(0, yI.jsx)(hm.e, {
-           label: II("recentPlayers:title"),
-           meta: "loaded" === JI.status ? iI.length : void 0
-         }), "loading" === JI.status && (0, yI.jsx)("div", {
-           className: "SocialMenuLoading",
-           children: (0, yI.jsx)(LJ.d, {})
-         }), "error" === JI.status && (0, yI.jsx)("div", {
-           className: "SocialMenuEmpty",
-           children: II("recentPlayers:loadFailed")
- ... (16 more removed lines; see GitHub link above)
+       } = (0, aO.E)();
+       return null === DO ? (0, IM.jsx)(kz.c, {
+         className: "SeasonGiftingRowGemsHidden",
+         icon: "circle-question",
+         hoverInfo: TO("seasonPass:giftingTotalsHidden", {
+           tier: MO
+         })
+       }) : (0, IM.jsx)(xT.j, {
+         className: "SeasonGiftingRowGems SmallTextBold",
+         amount: DO
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2943-L2946` → after: `L12931-L12933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12931-L12933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12931-L12933) · [Before (L2943-L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2943-L2946)

```diff
-         friends: JI,
-         loading: iI,
-         followsLeader: pI,
-         showHiddenLocationWarning: rI
+         config: SO,
+         own: HO,
+         accruing: IO
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2950-L2964` → after: `L12937-L12954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12937-L12954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12937-L12954) · [Before (L2950-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2950-L2964)

```diff
-       } = (0, xI.D)(), {
-         userContext: EI
-       } = (0, fI.b)();
-       return (0, yI.jsxs)(cm.c, {
-         className: "SocialMenuBox SocialMenuFriends",
-         children: [rI && (0, yI.jsxs)("div", {
-           className: "SocialMenuHiddenLocationWarning",
-           children: [(0, yI.jsx)("div", {
-             className: "SocialMenuHiddenLocationWarningIcon",
-             children: (0, yI.jsx)(hI.d, {
-               name: "info-circle"
-             })
-           }), (0, yI.jsx)("div", {
-             className: "SocialMenuHiddenLocationWarningText",
-             children: mI("socialBar:locationIsHidden")
+       } = (0, aO.E)(), kO = null !== (DO = null === HO || void 0 === HO ? void 0 : HO.superGems) && void 0 !== DO ? DO : 0, QO = null !== (MO = null === HO || void 0 === HO ? void 0 : HO.unlocked) && void 0 !== MO ? MO : [], LO = SO.tiers[SO.tiers.length - 1], gO = null !== HO && … [truncated]
+       return (0, IM.jsxs)(ST.b, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         as: "section",
+         className: "SeasonGiftingCard SeasonGiftingRoad",
+         children: [(0, IM.jsxs)("div", {
+           className: "SeasonGiftingRoadHeader",
+           children: [(0, IM.jsx)("h2", {
+             className: "SeasonGiftingCardTitle",
+             children: uO("seasonPass:giftingYourGifts")
+           }), gO && IO && (0, IM.jsx)("span", {
+             className: "SeasonGiftingRoadStatus",
+             children: uO("seasonPass:giftingAllUnlocked")
+           }), !IO && (0, IM.jsx)("span", {
+ ... (2 more added lines; see GitHub link above)
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2966-L3002` → after: `L12956-L12964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R12956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L12956-L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L12956-L12964) · [Before (L2966-L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L2966-L3002)

```diff
-         }), (0, yI.jsx)(hm.e, {
-           label: (0, yI.jsxs)(yI.Fragment, {
-             children: [(0, yI.jsx)(hI.d, {
-               name: Am.e
-             }), " ", mI("socialBar:friends")]
-           }),
-           meta: (0, yI.jsxs)(yI.Fragment, {
-             children: [JI.length, JI.length >= (0, QJ.b)(EI.getPlayerRanks()) && (0, yI.jsx)("span", {
-               className: "SocialSectionTitleLimit",
-               children: mI("socialBar:limitReached")
-             })]
-           })
-         }), iI && (0, yI.jsx)("div", {
-           className: "SocialMenuLoading",
-           children: (0, yI.jsx)(LJ.d, {})
-         }), !iI && 0 === JI.length && (0, yI.jsx)("div", {
- ... (21 more removed lines; see GitHub link above)
+         }), null !== HO && (0, IM.jsx)("div", {
+           className: "VisuallyHidden",
+           role: "progressbar",
+           "aria-label": uO("seasonPass:giftingYourGifts"),
+           "aria-valuemin": 0,
+           "aria-valuemax": LO.superGems,
+           "aria-valuenow": Math.min(kO, LO.superGems),
+           "aria-valuetext": uO("seasonPass:giftingTotalA11y", {
+             superGems: kO.toLocaleString()
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3010` → after: `L13035-L13036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13035-L13036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13035-L13036) · [Before (L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3010)

```diff
-         show: JI
+         message: DO,
+         onRetry: MO
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3012` → after: `L13038-L13051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13038-L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13038-L13051) · [Before (L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3012)

```diff
-       return JI ? (0, yI.jsx)(sm, {}) : null
+       const {
+         t: TO
+       } = (0, aO.E)();
+       return (0, IM.jsxs)("div", {
+         className: "SeasonPassScreenNotice",
+         children: [(0, IM.jsx)("p", {
+           className: "SeasonPassScreenMessage",
+           children: DO
+         }), (0, IM.jsx)(nD.f, {
+           className: "SeasonPassScreenRetry",
+           onClick: MO,
+           children: TO("seasonPass:retry")
+         })]
+       })
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3015` → after: `L13055-L13060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13055-L13060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13055-L13060) · [Before (L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3015)

```diff
-     function sm() {
+     function YE(OO) {
+       let {
+         seasonId: DO,
+         config: MO,
+         accruing: TO
+       } = OO;
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3018-L3050` → after: `L13063-L13087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13063-L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13063-L13087) · [Before (L3018-L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3018-L3050)

```diff
-       } = (0, xI.D)(), {
-         followsLeader: JI,
-         partyInformation: iI
-       } = (0, sI.n)(), {
-         loading: rI,
-         friends: gI,
-         requests: wI,
-         invites: MI,
-         sameNetwork: uI
-       } = (0, Pm.l)(), {
-         hideSocialLocationFrom: kI
-       } = (0, mI.o)(["hideSocialLocationFrom"]), eI = Gm.l && (0, QJ.m)(kI), [PI, DI] = (0, pI.useState)(Wm.j);
-       (0, pI.useEffect)((() => {
-         (0, Wm.d)()
-       }), []);
-       const LI = wI.map((II => II.name)),
- ... (17 more removed lines; see GitHub link above)
+       } = (0, aO.E)(), {
+         state: IO,
+         retry: uO
+       } = (0, iE.e)(DO, !0), kO = (0, HO.d)().userContext.getOwnedCosmeticPacks(), QO = "loaded" === IO.status ? {
+         superGems: IO.leaderboard.own.superGems,
+         unlocked: (0, aE.i)(MO.tiers, IO.leaderboard.own.superGems, kO),
+         topPacksOwned: MO.topPacks.map((OO => {
+           let {
+             pack: DO
+           } = OO;
+           return kO.includes(DO)
+         }))
+       } : null;
+       return (0, IM.jsxs)("div", {
+         className: "SeasonGifting",
+         children: [(0, IM.jsxs)("div", {
+ ... (9 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3052-L3064` → after: `L13089-L13103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13089-L13103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13089-L13103) · [Before (L3052-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3052-L3064)

```diff
-           }), Gm.l && !rI && uI.length > 0 && (0, yI.jsxs)(cm.c, {
-             className: "SocialMenuBox SocialMenuSameNetwork",
-             children: [(0, yI.jsx)(hm.e, {
-               label: (0, yI.jsxs)(yI.Fragment, {
-                 children: [(0, yI.jsx)(hI.d, {
-                   name: "wifi"
-                 }), " ", II("socialBar:sameNetwork")]
-               }),
-               meta: uI.length
-             }), (0, yI.jsx)(qm.d, {
-               players: uI,
-               friends: gI,
-               followsLeader: JI
+           }), "error" === IO.status && (0, IM.jsx)("div", {
+             className: "SeasonGiftingStatus",
+             children: (0, IM.jsx)(yE, {
+               message: SO("seasonPass:errorLoadGifting"),
+               onRetry: uO
+             })
+           }), "loaded" === IO.status && null !== QO && (0, IM.jsxs)(IM.Fragment, {
+             children: [(0, IM.jsx)(eE, {
+               config: MO,
+               own: QO,
+               accruing: TO
+             }), (0, IM.jsx)(UE, {
+               leaderboard: IO.leaderboard,
+               config: MO,
+               accruing: TO
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3067-L3224` → after: `L13106-L13141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13106-L13141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13106-L13141) · [Before (L3067-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3067-L3224)

```diff
-         }),
-         CI = (0, yI.jsx)(om, {
-           friends: gI,
-           loading: rI,
-           followsLeader: JI,
-           showHiddenLocationWarning: eI
-         });
-       return (0, yI.jsx)("div", {
-         className: "SocialMenu",
-         children: (0, yI.jsxs)("div", {
-           className: qI()("SocialMenuInner", {
-             SocialMenuFriendsOwnColumn: cI
-           }),
-           children: [cI && (0, yI.jsx)("div", {
-             className: "SocialMenuColumn",
-             children: CI
- ... (142 more removed lines; see GitHub link above)
+         }), (0, IM.jsx)(pE, {
+           config: MO,
+           own: QO,
+           accruing: TO
+         })]
+       })
+     }
+     var WE = MO(10151);
+ 
+     function fE(OO) {
+       let {
+         show: DO
+       } = OO;
+       const {
+         keys: MO,
+         shownKey: TO
+ ... (20 more added lines; see GitHub link above)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3228-L3235` → after: `L13204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13204) · [Before (L3228-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3228-L3235)

```diff
-     var tm = iI(5251),
-       Sm = iI(3269),
-       Tm = iI(5405),
-       dm = iI(39323),
-       am = iI(39331),
-       Om = iI(1222),
-       Ym = iI(5220),
-       Rm = iI(39326);
+     const dE = new Set;
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3240-L3241` → after: `L13210-L13213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13210-L13213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13210-L13213) · [Before (L3240-L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3240-L3241)

```diff
-         claiming: iI,
-         tabs: pI
+         claimingKeys: SO,
+         loadFailed: HO,
+         tab: IO,
+         onTabChange: uO
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3245-L3257` → after: `L13217-L13253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13217-L13253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13217-L13253) · [Before (L3245-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3245-L3257)

```diff
-       } = (0, xI.D)(), {
-         userContext: mI
-       } = (0, fI.b)(), {
-         config: EI,
-         state: gI,
-         tier: wI,
-         xpIntoTier: MI,
-         xpForNextTier: uI,
-         placeholder: kI
-       } = JI, eI = Date.now(), PI = (0, Tm.s)(JI, eI), DI = wI >= EI.tierCount, LI = !kI && PI && !DI && uI > 0, XI = uI > 0 && !DI ? Math.min(100, MI / uI * 100) : 100, HI = (0, Tm.i)(JI, eI);
-       return (0, yI.jsxs)("header", {
-         className: qI()("SeasonPassHeader", {
-           SeasonPassHeaderWithTabs: null !== pI
+       } = (0, aO.E)(), QO = MO.config.gifting, LO = null !== QO && "gifting" === IO, gO = MO.config.tiers.filter((OO => "needsHyper" === MO.tileState({
+         tier: OO.tier,
+         track: "hyper"
+       }))).length, zO = SO.size > 0, EO = (0, kE.y)(), PO = (0, TO.useRef)({
+         view: MO,
+         itemsEnabled: EO
+       });
+       PO.current = {
+         view: MO,
+         itemsEnabled: EO
+       };
+       const xO = (0, TO.useCallback)((OO => {
+           const {
+             view: DO,
+             itemsEnabled: MO
+           } = PO.current, TO = (0, iz.d)(DO.config, OO);
+ ... (21 more added lines; see GitHub link above)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3259-L3353` → after: `L13255-L13256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13255-L13256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13255-L13256) · [Before (L3259-L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3259-L3353)

```diff
-         children: [(0, yI.jsxs)("div", {
-           className: "SeasonPassHeaderTitleBlock",
-           children: [(0, yI.jsxs)("div", {
-             className: "SeasonPassHeaderTitleRow",
-             children: [(0, yI.jsx)("h1", {
-               className: "SeasonPassHeaderTitle",
-               children: rI("seasonPass:titleSeason", {
-                 season: (0, RI.I)(rI, gI.seasonId)
-               })
-             }), (0, yI.jsx)(Dm.c, {
-               className: "SeasonPassHeaderInfo",
-               icon: "circle-question",
-               hoverInfo: (0, yI.jsxs)("ul", {
-                 className: "SeasonPassInfoTooltip",
-                 children: [(0, yI.jsx)("li", {
-                   children: rI("seasonPass:infoEarnXp", {
- ... (79 more removed lines; see GitHub link above)
+         children: [(0, IM.jsx)(cz, {
+           view: MO,
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3355-L3358` → after: `L13258-L13259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13258-L13259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13258-L13259) · [Before (L3355-L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3355-L3358)

```diff
-         }), null !== pI && (0, yI.jsx)(Mr.c, {
-           className: "SeasonPassHeaderTabs",
-           ariaLabel: rI("seasonPass:title"),
-           options: [{
+         }), DO && null !== QO && !pO && (0, IM.jsx)(OQ.b, {
+           tabs: [{
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3363` → after: `L13265-L13266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13265-L13266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13265-L13266) · [Before (L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3363)

```diff
-             label: `\ud83c\udf81 ${rI("seasonPass:giftingTab")}`
+             icon: "gift",
+             label: kO("seasonPass:giftingTab")
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3365-L3368` → after: `L13268-L13496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13268-L13496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13268-L13496) · [Before (L3365-L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3365-L3368)

```diff
-           value: pI.value,
-           onChange: pI.onChange,
-           padTabs: "2"
-         })]
+           value: IO,
+           ariaLabel: kO("seasonPass:title"),
+           onChange: uO,
+           swipeable: !0
+         }), LO && (0, IM.jsx)(YE, {
+           seasonId: MO.state.seasonId,
+           config: QO,
+           accruing: (0, Wz.p)(MO)
+         }, MO.state.seasonId), !LO && HO && (0, IM.jsx)(lE, {}), wO.map((OO => {
+           const HO = !DO || OO !== CO;
+           return (0, IM.jsxs)(TO.Fragment, {
+             children: [(0, IM.jsx)(ME, {
+               view: MO,
+               claimingKeys: SO,
+               hyperWaitingCount: gO,
+               onClaim: xO,
+ ... (213 more added lines; see GitHub link above)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3380` → after: `L13502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13502) · [Before (L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3380)

```diff
-         view: JI
+         page: DO
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3383-L3391` → after: `L13505-L13537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13505-L13537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13505-L13537) · [Before (L3383-L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3383-L3391)

```diff
-         t: iI,
-         selectedLanguage: rI
-       } = (0, xI.D)(), {
-         config: mI,
-         state: gI
-       } = JI, wI = mI.tierCount, MI = (0, Tm.s)(JI) ? (0, tm.h)(mI, gI.xp, wI) : null, [uI, kI] = (0, pI.useState)(null), eI = (0, pI.useRef)(!0);
-       if ((0, pI.useEffect)((() => (eI.current = !0, () => {
-           eI.current = !1
-         })), []), null === MI && null === uI) return null;
+         t: MO
+       } = (0, aO.E)(), {
+         gameState: SO
+       } = (0, zO.n)(["gameState"]), HO = mE(), IO = (0, Yz.h)(), [uO, kO] = (0, TO.useState)(null), [QO, LO] = (0, TO.useState)(null);
+       ! function(OO, DO) {
+         (0, TO.useLayoutEffect)((() => {
+           if (!OO || !DO) return;
+           const MO = OO.parentElement,
+             TO = () => DO.offsetWidth <= OO.clientWidth + 1,
+             SO = new ResizeObserver((() => {
+               var OO;
+               if ((0, oE.y)(window.innerWidth, window.innerHeight)) return void(MO.dataset.pageTabs = "dropdown");
+               let DO = vE.indexOf(null !== (OO = MO.dataset.pageTabs) && void 0 !== OO ? OO : "");
+               if (-1 === DO && (DO = void 0 === MO.dataset.pageTabs ? 0 : vE.length - 1, MO.dataset.pageTabs = vE[DO]), TO()) {
+                 for (; DO > 0; DO--)
+                   if (MO.dataset.pageTabs = vE[DO - 1], !TO()) return void(MO.dataset.pageTabs = vE[DO])
+ ... (17 more added lines; see GitHub link above)
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3393-L3426` → after: `L13539-L13553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13539-L13553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13539-L13553) · [Before (L3393-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3393-L3426)

```diff
-         className: "SeasonPassTrackUnlockAll",
-         children: (0, yI.jsx)(Dm.g, {
-           tooltipInner: (0, yI.jsx)("div", {
-             className: "CircleInfoTooltip",
-             children: iI(gI.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
-           }),
-           placement: "top",
-           children: (0, yI.jsx)(EI.p, {
-             loading: null !== uI,
-             onClick: () => {
-               null !== MI && null === uI && (async II => {
-                 const JI = (0, tm.f)(mI, {
-                   tier: wI,
-                   track: gI.hasHyperRank ? "hyper" : "free"
-                 });
-                 if (!await (0, JE.d)(iI, rI.code, JI, wI, II)) return;
- ... (18 more removed lines; see GitHub link above)
+         ref: kO,
+         className: "MenuPageTabs",
+         children: (0, IM.jsx)("div", {
+           ref: LO,
+           className: "MenuPageTabsRow",
+           role: "group",
+           "aria-label": MO("settingsMenu:menuPages"),
+           "data-pad-tabs": "1",
+           children: HO.map(((OO, MO) => (0, IM.jsx)(FE, {
+             entry: OO,
+             children: (0, IM.jsx)(VE, {
+               entry: OO,
+               open: tE(OO, DO, IO),
+               joined: MO > 0 && HO[MO - 1].page === OO.page,
+               inGame: gO
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3428` → after: `L13555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13555) · [Before (L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3428)

```diff
-           })
+           }, OO.key)))
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3432-L3436` → after: `L13559-L13593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13559-L13593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13559-L13593) · [Before (L3432-L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3432-L3436)

```diff
-     var pE = iI(39366),
-       rE = iI(2028),
-       mE = iI(7232),
-       EE = iI(39372),
-       gE = iI(39379);
+     var GE = MO(2146);
+ 
+     function nE(OO) {
+       let {
+         entryKey: DO,
+         onCount: MO
+       } = OO;
+       return (0, TO.useEffect)((() => (MO(DO, 1), () => {
+         MO(DO, -1)
+       })), [DO, MO]), null
+     }
+ 
+     function OP(OO) {
+       let {
+         entry: DO,
+         onTouchPick: MO
+ ... (19 more added lines; see GitHub link above)
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3441-L3445` → after: `L13598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13598) · [Before (L3441-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3441-L3445)

```diff
-         view: rI,
-         claimingKeys: mI,
-         hyperWaitingCount: EI,
-         onClaim: gI,
-         hidden: wI = !1
+         page: SO
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3449-L3484` → after: `L13602-L13607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13602-L13607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13602-L13607) · [Before (L3449-L3484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3449-L3484)

```diff
-       } = (0, xI.D)(), uI = (0, pI.useRef)(null), kI = (0, pI.useRef)(null);
-       (0, rE.d)(kI);
-       const {
-         config: eI,
-         tier: PI,
-         xpIntoTier: DI,
-         xpForNextTier: LI,
-         state: XI
-       } = rI, HI = (0, fI.b)().userContext.getOwnedCosmeticPacks(), hI = (0, Tm.s)(rI), ZI = (0, Bm.l)(XI.hasHyperRank, hI), KI = (0, pI.useRef)(!1);
-       (0, pI.useLayoutEffect)((() => {
-         rI.placeholder || (KI.current = !1)
-       }), [rI.placeholder]);
-       const cI = null !== (JI = null === (iI = rI.claimable[0]) || void 0 === iI ? void 0 : iI.tier) && void 0 !== JI ? JI : Math.min(PI + 1, eI.tierCount),
-         {
-           drawn: nI,
-           allDrawn: CI,
- ... (20 more removed lines; see GitHub link above)
+       } = (0, aO.E)(), {
+         gameState: IO
+       } = (0, zO.n)(["gameState"]), uO = mE(), kO = (0, Yz.h)(), QO = (0, TO.useRef)(null), [LO, gO] = (0, TO.useState)((() => new Map)), EO = (0, TO.useCallback)(((OO, DO) => {
+         gO((MO => {
+           var TO;
+           return new Map(MO).set(OO, (null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : 0) + DO)
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3486` → after: `L13609-L13610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13609-L13610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13609-L13610) · [Before (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3486)

```diff
-       }), [CI, FI]), (0, pI.useEffect)((() => {
+       }), []);
+       (0, TO.useEffect)((() => {
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3488-L3495` → after: `L13612-L13620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13612-L13620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13612-L13620) · [Before (L3488-L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3488-L3495)

```diff
- 
-         function JI(JI) {
-           KI.current = !0, Math.abs(JI.deltaY) <= Math.abs(JI.deltaX) || II.scrollWidth <= II.clientWidth || (JI.preventDefault(), II.scrollLeft += JI.deltaY)
-         }
-         return II.addEventListener("wheel", JI, {
-           passive: !1
-         }), () => {
-           II.removeEventListener("wheel", JI)
+         return (0, GE.c)((() => (0, GE.w)() && (0, oT.g)(OO)))
+       }), []), (0, TO.useEffect)((() => {
+         const OO = QO.current,
+           DO = new ResizeObserver((DO => {
+             let [MO] = DO;
+             0 === MO.contentRect.height && (0, oT.g)(OO)
+           }));
+         return DO.observe(OO), () => {
+           DO.disconnect()
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3498` → after: `L13623-L13637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13623-L13637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13623-L13637) · [Before (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3498)

```diff
-       const VI = LI > 0 ? DI / LI : 1;
+       const PO = uO.filter((OO => null !== OO.Shown)),
+         xO = uO.filter((OO => {
+           var DO;
+           return null === OO.Shown || (null !== (DO = LO.get(OO.key)) && void 0 !== DO ? DO : 0) > 0
+         })),
+         XO = uO.find((OO => tE(OO, SO, kO))),
+         pO = OO => {
+           OO !== XO && ((0, NO.reportAnalyticsClick)({
+             id: "menu.page_tab",
+             value: OO.key
+           }), OO.open())
+         },
+         wO = OO => {
+           (0, oT.g)(QO.current), pO(OO)
+         };
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3500-L3524` → after: `L13639-L13655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13639-L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13639-L13655) · [Before (L3500-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3500-L3524)

```diff
-         className: qI()("SeasonPassTrack", {
-           SeasonPassTrackHyperLocked: !XI.hasHyperRank
-         }),
-         style: wI ? EE.d : void 0,
-         children: [(0, yI.jsxs)("div", {
-           className: "SeasonPassTrackLabels",
-           children: [(0, yI.jsxs)("div", {
-             className: qI()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
-               SeasonPassTrackLabelWithUpsell: !XI.hasHyperRank || ZI
-             }),
-             ref: kI,
-             children: [(0, yI.jsx)(lm.e, {
-               track: "hyper",
-               name: MI("seasonPass:hyperTrack"),
-               locked: !XI.hasHyperRank
-             }), (0, yI.jsx)(Bm.e, {
- ... (9 more removed lines; see GitHub link above)
+         ref: QO,
+         className: "MenuPageTabsDropdown",
+         onPointerDownCapture: OO => {
+           (0, nD.cb)(OO.currentTarget)
+         },
+         children: [PO.map((OO => (0, IM.jsx)(FE, {
+           entry: OO,
+           children: (0, IM.jsx)(nE, {
+             entryKey: OO.key,
+             onCount: EO
+           })
+         }, OO.key))), (0, IM.jsx)(oT.d, {
+           options: xO.map((OO => ({
+             value: OO.key,
+             label: (0, IM.jsx)(OP, {
+               entry: OO,
+ ... (1 more added lines; see GitHub link above)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3526-L3539` → after: `L13657-L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13657-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13657-L13805) · [Before (L3526-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3526-L3539)

```diff
-           })]
-         }), (0, yI.jsx)("div", {
-           className: "SeasonPassTrackScroller",
-           ref: uI,
-           onPointerDown: () => {
-             KI.current = !0
-           },
-           onScroll: II => {
-             const JI = AI.current,
-               {
-                 scrollLeft: iI,
-                 scrollTop: pI
-               } = II.currentTarget;
-             CI || (null === JI || void 0 === JI ? void 0 : JI.left) === iI && JI.top === pI || NI()
+           }))),
+           value: null !== (DO = null === XO || void 0 === XO ? void 0 : XO.key) && void 0 !== DO ? DO : "",
+           label: (0, IM.jsxs)(IM.Fragment, {
+             children: [(0, IM.jsx)(OM.b, {
+               name: null !== (MO = null === XO || void 0 === XO ? void 0 : XO.icon) && void 0 !== MO ? MO : "layer-group",
+               fixedWidth: !0
+             }), (0, IM.jsxs)("span", {
+               className: "MenuPageTabsDropdownCurrent",
+               children: [null === XO || void 0 === XO ? void 0 : XO.name("MenuPageTabsDropdownName"), void 0 === XO && (0, IM.jsx)("span", {
+                 className: "MenuPageTabsDropdownName",
+                 children: HO("settingsMenu:menuPages")
+               })]
+             })]
+           }),
+           keyboard: "inGame" !== IO,
+           controlClassName: "MenuPageTabsDropdownControl",
+ ... (133 more added lines; see GitHub link above)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3541-L3588` → after: `L13807-L14036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R13807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L13807-L14036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L13807-L14036) · [Before (L3541-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3541-L3588)

```diff
-           children: (0, yI.jsxs)("div", {
-             className: "SeasonPassTrackRow",
-             children: [eI.tiers.map((II => {
-               const JI = II.tier,
-                 iI = function(II, JI, iI) {
-                   if (II <= JI) return "reached";
-                   return iI && II === JI + 1 ? "earning" : "locked"
-                 }(JI, PI, hI),
-                 pI = "earning" === iI,
-                 EI = JI === eI.tierCount,
-                 wI = (0, gE.b)(JI, PI, eI.tierCount, hI, VI);
-               return (0, yI.jsx)(uE, {
-                 tierRewards: II,
-                 final: EI,
-                 drawTiles: EI || JI >= nI.from && JI <= nI.to,
-                 nodeState: iI,
- ... (32 more removed lines; see GitHub link above)
+           children: (0, IM.jsx)(nD.k, {
+             className: "EverythingMenuCloseButton",
+             padBack: null === eO
+           })
+         });
+       return (0, IM.jsx)(BI.b, {
+         showing: sO,
+         globallyUniqueKey: HQ.c,
+         alwaysMountChildren: !0,
+         keepsMovement: YO,
+         doGameplayStartStopOnShow: AO && KO !== XO.s.WORLD_CODE,
+         children: (0, IM.jsx)(FI.d, {
+           className: MT()("EverythingMenuContainer", {
+             EverythingMenuOverLoadingScreen: LO,
+             EverythingMenuWorldTouchControl: "touchControls" === gO
+           }),
+ ... (214 more added lines; see GitHub link above)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3594-L3595` → after: `L14076-L14077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14076-L14077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14076-L14077) · [Before (L3594-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3594-L3595)

```diff
-     const ME = 2;
-     const uE = (0, pI.memo)((function(II) {
+ 
+     function XO(OO) {
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3597-L3611` → after: `L14079-L14085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14079-L14085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14079-L14085) · [Before (L3597-L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3597-L3611)

```diff
-         tierRewards: JI,
-         final: iI,
-         drawTiles: pI,
-         nodeState: rI,
-         roadFillLeft: mI,
-         roadFillRight: EI,
-         progress: gI,
-         freeState: wI,
-         hyperState: MI,
-         freeClaiming: uI,
-         hyperClaiming: xI,
-         freeOwnedSuperGems: kI,
-         hyperOwnedSuperGems: eI,
-         hasHyperRank: PI,
-         onClaim: DI
+         view: DO,
+         needsLogin: MO,
+         busy: SO,
+         highlight: kO,
+         lit: aO = !1,
+         limitBelow: QO = !0,
+         onBuy: LO
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3614-L3615` → after: `L14088-L14089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14088-L14089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14088-L14089) · [Before (L3614-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3614-L3615)

```diff
-         tier: LI
-       } = JI;
+         t: gO
+       } = (0, IO.E)();
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3617-L3635` → after: `L14091-L14096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14091-L14096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14091-L14096) · [Before (L3617-L3635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3617-L3635)

```diff
-         className: qI()("SeasonPassTrackColumn", {
-           SeasonPassTrackColumnFinal: iI
-         }),
-         "data-tier": LI,
-         children: [(0, yI.jsx)(eE, {
-           tier: LI,
-           track: "hyper",
-           reward: pI ? JI.hyper : null,
-           tileState: MI,
-           claiming: xI,
-           ownedSuperGems: eI,
-           hyperMark: kE(PI, MI),
-           final: iI,
-           onClaim: DI
-         }), (0, yI.jsxs)("div", {
-           className: "SeasonPassTrackRoad",
- ... (3 more removed lines; see GitHub link above)
+         className: HO()("NewPlayerDealPacks", DO.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [DO.packs.map(((OO, DO) => (0, EO.jsxs)(TO.Fragment, {
+           children: [DO > 0 && (0, EO.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+             children: (0, EO.jsx)("i", {})
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3637-L3642` → after: `L14098-L14105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14098-L14105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14098-L14105) · [Before (L3637-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3637-L3642)

```diff
-             side: "right",
-             fill: EI
-           }), (0, yI.jsx)(pE.d, {
-             tier: LI,
-             state: rI,
-             progress: gI
+             offered: OO,
+             needsLogin: MO,
+             busy: SO,
+             highlight: kO === OO.pack.packageId,
+             lit: aO,
+             onBuy: () => {
+               LO(OO)
+             }
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3644-L3653` → after: `L14107-L14114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14107-L14114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14107-L14114) · [Before (L3644-L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3644-L3653)

```diff
-         }), (0, yI.jsx)(eE, {
-           tier: LI,
-           track: "free",
-           reward: pI ? JI.free : null,
-           tileState: wI,
-           claiming: uI,
-           ownedSuperGems: kI,
-           hyperMark: null,
-           final: iI,
-           onClaim: DI
+         }, OO.pack.packageId))), QO && (0, EO.jsx)("div", {
+           className: "NewPlayerDealUnder",
+           children: (0, EO.jsx)(uO.b, {
+             level: 2,
+             as: "span",
+             className: "NewPlayerDealLimit",
+             children: gO("newPlayerDeal:limit")
+           })
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3656` → after: `L14117-L14161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14117-L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14117-L14161) · [Before (L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3656)

```diff
-     }));
+     }
+   },
+   39098: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => UO,
+       f: () => AO
+     });
+     MO(39094);
+     var TO = MO(4636),
+       SO = MO(1960),
+       HO = MO(4626),
+       IO = MO(4674),
+       uO = MO(4737),
+       kO = MO(4654),
+       aO = MO(1489),
+       QO = MO(1804),
+ ... (29 more added lines; see GitHub link above)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3660-L3661` → after: `L14165-L14166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14165-L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14165-L14166) · [Before (L3660-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3660-L3661)

```diff
-         side: JI,
-         fill: iI
+         gems: DO,
+         close: MO
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3663-L3672` → after: `L14168-L14330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14168-L14330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14168-L14330) · [Before (L3663-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3663-L3672)

```diff
-       return (0, yI.jsx)("span", {
-         className: qI()("SeasonPassTrackRoadHalf", {
-           SeasonPassTrackRoadLeft: "left" === JI,
-           SeasonPassTrackRoadRight: "right" === JI,
-           SeasonPassTrackRoadFilled: iI >= 1
-         }),
-         children: iI > 0 && iI < 1 && (0, yI.jsx)("span", {
-           className: "SeasonPassTrackRoadProgress",
-           style: {
-             "--seasonPassRoadFill": iI
+       const {
+         t: TO
+       } = (0, aO.E)();
+       return (0, CO.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, CO.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, CO.jsx)(zO.b, {
+             name: "circle-check"
+           }), (0, CO.jsx)(EO.j, {
+             amount: DO
+           }), (0, CO.jsx)("span", {
+             children: TO("newPlayerDeal:added")
+           })]
+         }), (0, CO.jsx)(gO.m, {
+           className: "NewPlayerDealAddedOk",
+ ... (147 more added lines; see GitHub link above)
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3678-L3679` → after: `L14336-L14338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14336-L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14336-L14338) · [Before (L3678-L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3678-L3679)

```diff
-     function kE(II, JI) {
-       return II ? null : "claimed" === JI ? "bolt" : "padlock"
+     function UO() {
+       const OO = (0, HO.i)("matchReplay");
+       return null !== OO && (0, zO.d)(OO.key) ? null : OO
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3684-L3692` → after: `L14343-L14344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14343-L14344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14343-L14344) · [Before (L3684-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3684-L3692)

```diff
-         tier: JI,
-         track: iI,
-         reward: pI,
-         tileState: rI,
-         claiming: mI,
-         ownedSuperGems: EI,
-         hyperMark: gI,
-         final: wI,
-         onClaim: MI
+         offer: DO,
+         close: MO
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3696-L3707` → after: `L14348-L14358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14348-L14358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14348-L14358) · [Before (L3696-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3696-L3707)

```diff
-       } = (0, xI.D)();
-       return pI ? (0, yI.jsx)("div", {
-         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${iI}`,
-         children: (0, yI.jsx)(Um.c, {
-           reward: pI,
-           tileState: rI,
-           track: iI,
-           size: "large",
-           onClaim: () => {
-             MI({
-               tier: JI,
-               track: iI
+       } = (0, aO.E)();
+       return (0, pO.jsxs)(IO.b, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== DO.play && (0, pO.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, pO.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: TO("postMatch:playOfTheGame", {
+               name: DO.play.name
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3710-L3717` → after: `L14370-L14371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14370-L14371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14370-L14371) · [Before (L3710-L3717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3710-L3717)

```diff
-           claiming: mI,
-           hyperMark: gI,
-           ownedSuperGems: EI,
-           onPreview: () => {
-             (0, zm.n)(pI, {
-               tier: JI,
-               track: iI
-             })
+           analyticsClick: {
+             id: "post_match.watch_replay"
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3719-L3725` → after: `L14373-L14476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14373-L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14373-L14476) · [Before (L3719-L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3719-L3725)

```diff
-           children: wI && (0, yI.jsx)("span", {
-             className: "SeasonPassTrackFinalRibbon",
-             children: uI("seasonPass:finalReward")
-           })
-         })
-       }) : (0, yI.jsx)("div", {
-         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${iI}`
+           touchPressOn: "pointerup",
+           children: [(0, pO.jsx)(kO.b, {
+             name: "play"
+           }), " ", null !== DO.play ? TO("postMatch:watch") : TO("postMatch:watchMatch")]
+         }), void 0 !== MO && (0, pO.jsx)(uO.k, {
+           className: "MatchReplayCardClose",
+           onClick: MO,
+           touchPressOn: "pointerup"
+         })]
+       })
+     }
+   },
+   38781: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => zO
+     });
+ ... (88 more added lines; see GitHub link above)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3728-L3730` → after: `L14479-L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14479-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14479-L14491) · [Before (L3728-L3730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3728-L3730)

```diff
-     var PE = iI(5422),
-       DE = iI(39388),
-       LE = iI(39403);
+   },
+   38970: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => gO
+     });
+     var TO = MO(1564),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(1960),
+       uO = MO(1957),
+       kO = MO(2768),
+       aO = MO(2558),
+       QO = MO(1386);
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3733-L3744` → after: `L14494-L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14494-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14494-L14501) · [Before (L3733-L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3733-L3744)

```diff
-       let {
-         show: JI
-       } = II;
-       const {
-         keys: iI,
-         shownKey: pI
-       } = (0, EE.e)(JI);
-       return (0, yI.jsx)(yI.Fragment, {
-         children: iI.map((II => (0, yI.jsx)(HE, {
-           show: II === pI
-         }, II)))
-       })
+       return Array.isArray(OO) ? OO.map((OO => "object" === typeof OO && "style" in OO && OO.style ? {
+         ...OO,
+         style: {
+           ...OO.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : OO)) : OO
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3749` → after: `L14507-L14512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14507-L14512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14507-L14512) · [Before (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3749)

```diff
-         show: JI
+         title: SO,
+         buttonText: gO,
+         onClick: zO,
+         analyticsClick: EO,
+         touchPressOn: PO,
+         compact: xO = !1
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3751-L3770` → after: `L14514-L14534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14514-L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14514-L14534) · [Before (L3751-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3751-L3770)

```diff
-       const {
-         t: iI
-       } = (0, xI.D)(), rI = (0, iJ.d)();
-       (0, pI.useEffect)((() => JI ? zm.h : void 0), [JI]);
-       const [mI, EI] = (0, Sm.d)((II => {
-         (0, YI.reportAnalyticsClick)({
-           id: "season_pass.open",
-           value: II
-         })
-       })), {
-         userContext: gI
-       } = (0, fI.b)(), wI = "loaded" === rI.status ? rI.view : "noSeason" === rI.status ? null : (0, dm.e)(gI.getPlayerRanks().includes("hyper"));
-       return (0, yI.jsxs)("div", {
-         className: "SeasonPassScreen",
-         style: JI ? void 0 : EE.d,
-         children: [null === wI && "loading" === rI.status && (0, yI.jsx)(LJ.d, {}), null === wI && "error" === rI.status && (0, yI.jsx)(qE, {}), "noSeason" === rI.status && (0, yI.jsx)("div", {
- ... (4 more removed lines; see GitHub link above)
+       return (0, QO.jsxs)(TO.b, {
+         level: 2,
+         className: HO()("ShopHyperOffer", {
+           Compact: xO
+         }),
+         "data-pad-focusable": !0,
+         ...(0, IO.getAnalyticsClickAttributes)(EO),
+         ...PO ? (0, uO.d)(zO, PO) : {
+           onClick: zO
+         },
+         children: [(0, QO.jsx)(kO.e, {
+           className: "ShopHyperOfferLogo"
+         }), (0, QO.jsx)("div", {
+           className: "ShopHyperOfferTitle",
+           children: (0, QO.jsx)(aO.d, {
+             text: null !== (DO = LO(SO)) && void 0 !== DO ? DO : ""
+ ... (5 more added lines; see GitHub link above)
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3783` → after: `L14553-L14560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14553-L14560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14553-L14560) · [Before (L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3783)

```diff
-     function qE() {
+     function QO(OO) {
+       return SO.featureFlags.useLogin && (null !== OO.loggedInInfo || OO.isLoggedIn())
+     }
+ 
+     function LO(OO) {
+       let {
+         className: DO
+       } = OO;
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3786-L3792` → after: `L14563-L14578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14563-L14578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14563-L14578) · [Before (L3786-L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3786-L3792)

```diff
-       } = (0, xI.D)();
-       return (0, yI.jsx)(LE.d, {
-         message: II("seasonPass:errorLoad"),
-         onRetry: () => {
-           iJ.c.retry()
-         }
-       })
+       } = (0, TO.E)(), {
+         userContext: SO
+       } = (0, IO.d)();
+       return QO(SO) ? (0, aO.jsxs)(uO.R, {
+         onClick: () => {
+           (0, HO.h)(SO.whamm)
+         },
+         analyticsClick: {
+           id: "auth.sign_out",
+           value: SO.type
+         },
+         className: DO,
+         children: [(0, aO.jsx)(kO.b, {
+           name: "right-from-bracket"
+         }), MO("auth:signOut")]
+       }) : null
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3794` → after: `L14580-L14622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14580-L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14580-L14622) · [Before (L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3794)

```diff
-     const hE = new Set;
+   },
+   38789: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => XO
+     });
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(7081),
+       IO = MO(1489),
+       uO = MO(1844),
+       kO = MO(1940),
+       aO = MO(1989),
+       QO = MO(1804),
+       LO = MO(4389),
+       gO = MO(1564),
+       zO = MO(1386);
+ ... (27 more added lines; see GitHub link above)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3798-L3803` → after: `L14626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14626) · [Before (L3798-L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3798-L3803)

```diff
-         show: JI,
-         view: iI,
-         claimingKeys: rI,
-         loadFailed: mI,
-         tab: EI,
-         onTabChange: gI
+         platform: DO
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3805-L3839` → after: `L14628-L14631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14628-L14631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14628-L14631) · [Before (L3805-L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3805-L3839)

```diff
-       const wI = iI.config.gifting,
-         MI = null !== wI && "gifting" === EI,
-         uI = iI.config.tiers.filter((II => "needsHyper" === iI.tileState({
-           tier: II.tier,
-           track: "hyper"
-         }))).length,
-         xI = rI.size > 0,
-         kI = (0, PE.x)(),
-         eI = (0, pI.useRef)({
-           view: iI,
-           itemsEnabled: kI
-         });
-       eI.current = {
-         view: iI,
-         itemsEnabled: kI
-       };
- ... (19 more removed lines; see GitHub link above)
+       const MO = "youtube" === DO;
+       return (0, zO.jsxs)("span", {
+         className: SO()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: MO
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3841-L3874` → after: `L14633-L14638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14633-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14633-L14638) · [Before (L3841-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3841-L3874)

```diff
-         children: [(0, yI.jsx)(Qm, {
-           view: iI,
-           claiming: xI,
-           tabs: null !== wI ? {
-             value: EI,
-             onChange: gI
-           } : null
-         }), MI && (0, yI.jsx)(DE.d, {
-           seasonId: iI.state.seasonId,
-           config: wI,
-           accruing: (0, Tm.s)(iI)
-         }, iI.state.seasonId), !MI && mI && (0, yI.jsx)(qE, {}), DI.map((II => {
-           const mI = !JI || II !== LI;
-           return (0, yI.jsxs)(pI.Fragment, {
-             children: [(0, yI.jsx)(wE, {
-               view: iI,
- ... (18 more removed lines; see GitHub link above)
+         children: [MO && (0, zO.jsx)(LO.d, {
+           variant: "white"
+         }), !MO && (0, zO.jsx)(uO.b, {
+           name: EO[DO].icon,
+           kit: "brands"
+         })]
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3877-L3916` → after: `L14641-L14655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14641-L14655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14641-L14655) · [Before (L3877-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3877-L3916)

```diff
-     const KE = () => Promise.all([iI.e(271), iI.e(315), iI.e(269), iI.e(321), iI.e(358), iI.e(366), iI.e(359)]).then((() => iI(46256))),
-       yE = (0, JJ.c)() ? {
-         Label: (0, pI.lazy)((() => KE().then((II => ({
-           default: II.LegacyAchievementsTabLabel
-         }))))),
-         Shown: (0, pI.lazy)((() => KE().then((II => ({
-           default: II.LegacyAchievementsTabShown
-         }))))),
-         Body: (0, pI.lazy)(KE)
-       } : null,
-       cE = II => {
-         let {
-           action: JI,
-           padAction: iI
-         } = II;
-         const {
- ... (24 more removed lines; see GitHub link above)
+ 
+     function xO(OO) {
+       let {
+         platform: DO,
+         link: MO,
+         editable: TO,
+         userContext: SO,
+         onLinksUpdated: LO
+       } = OO;
+       const {
+         t: xO
+       } = (0, IO.E)(), XO = EO[DO];
+       if (!MO && !TO) return null;
+ 
+       function pO() {
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3918-L3969` → after: `L14657-L14662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14657-L14662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14657-L14662) · [Before (L3918-L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3918-L3969)

```diff
-         MJ = gJ, (0, pI.useLayoutEffect)((() => {
-           const II = null === MJ || void 0 === MJ ? void 0 : MJ.parentElement,
-             JI = null === II || void 0 === II ? void 0 : II.querySelector(":scope > .EverythingMenuTabListButtonContainerStart");
-           if (!MJ || !II || !JI) return;
-           const iI = [JI, MJ],
-             pI = () => {
-               for (const JI of iI) JI.style.removeProperty("zoom");
-               const II = MJ.scrollWidth - MJ.clientWidth;
-               if (II > 1) {
-                 const pI = JI.offsetWidth + MJ.clientWidth;
-                 for (const JI of iI) JI.style.setProperty("zoom", String(pI / (pI + II)))
-               }
-             };
-           pI();
-           const rI = new ResizeObserver(pI);
-           for (const EI of [II, ...II.children]) EI !== MJ && rI.observe(EI);
- ... (36 more removed lines; see GitHub link above)
+         if (!SO || !LO) return;
+         QO.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: XO.name
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L3972-L4027` → after: `L14665-L14677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14665-L14677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14665-L14677) · [Before (L3972-L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L3972-L4027)

```diff
-           kJ = yE && (0, yI.jsx)("div", {
-             ...xJ(DI.A),
-             "data-pad-tab": !0,
-             "data-pad-selected": hI === DI.A ? "true" : void 0,
-             className: qI()("EverythingMenuTab EverythingMenuTabAchievements", {
-               EverythingMenuTabActive: hI === DI.A
-             }),
-             children: (0, yI.jsx)(pI.Suspense, {
-               fallback: null,
-               children: (0, yI.jsx)(yE.Label, {})
-             })
-           }),
-           eJ = null !== hI;
-         (0, pI.useEffect)((() => {
-           hI === DI.r.CUSTOMISATION ? (0, YI.reportAnalyticsClick)({
-             id: "customise.open",
- ... (40 more removed lines; see GitHub link above)
+           prefixText: HO.v[DO],
+           placeholderText: "playBloxd",
+           initialValue: null !== (OO = null === MO || void 0 === MO ? void 0 : MO.handle) && void 0 !== OO ? OO : "",
+           maxLength: 30,
+           submitText: "general:save",
+           secondaryButtonText: MO ? "general:remove" : void 0
+         }).getResult().then((async OO => {
+           if ("notificationTornDown" !== OO && null !== OO) try {
+             "submit" === OO.type ? await aO.d.setSocialLink(SO, DO, OO.value) : await aO.d.clearSocialLink(SO, DO), LO()
+           } catch (MO) {
+             console.error("Failed to update social link", MO), QO.NotificationProvider.showAlertPopup({
+               title: MO.errorMessageForUser,
+               confirmText: "general:ok"
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4030-L4214` → after: `L14680-L14703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14680-L14703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L14680-L14703) · [Before (L4030-L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L4030-L4214)

```diff
-         }), [yJ]);
-         const nJ = (0, pI.useRef)(null),
-           CJ = ZJ && !(0, rJ.f)(hI) && "inGame" === JI;
-         (0, zI.g)(nJ, CJ, ".EverythingMenuBackButton", "leave"), (0, zI.g)(nJ, CJ, ".EverythingMenuBody", "menu");
-         const FJ = (0, yI.jsx)("div", {
-           className: qI()("EverythingMenuCloseButtonClickZone", {
-             EverythingMenuCloseButtonInSlot: null !== dI
-           }),
-           onClick: qJ,
-           children: (0, yI.jsx)(EI.l, {
-             className: "EverythingMenuCloseButton"
-           })
-         });
-         return (0, yI.jsx)(MI.e, {
-           showing: eJ,
-           globallyUniqueKey: mJ.b,
- ... (169 more removed lines; see GitHub link above)
+         }))
+       }
+       if (MO) {
+         const OO = `@${MO.handle}`;
+         return (0, zO.jsxs)(gO.b, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": XO.color
+           },
+           href: MO.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, zO.jsxs)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4221` → after: `L15014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R15014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L15014) · [Before (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L4221)

```diff
-   12978: (II, JI, iI) => {
+   38787: (OO, DO, MO) => {
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4225` → after: `L15018-L15019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R15018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L15018-L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L15018-L15019) · [Before (L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L4225)

```diff
-       h: () => ZI
+       k: () => PO,
+       l: () => EO
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4227-L4236` → after: `L15021-L15025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R15021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L15021-L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L15021-L15025) · [Before (L4227-L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L4227-L4236)

```diff
-     var pI = iI(2679),
-       rI = iI(2734),
-       mI = iI(4429),
-       EI = iI(4370),
-       gI = iI(4437),
-       wI = iI(4511),
-       MI = iI(4366),
-       uI = iI(4394),
-       xI = iI(4376),
-       kI = iI(4433);
+     var TO = MO(662),
+       SO = MO(1552),
+       HO = MO(1501),
+       IO = MO(1415),
+       uO = MO(2332);
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4238-L4268` → after: `L15027-L15134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R15027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L15027-L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L15027-L15134) · [Before (L4238-L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L4238-L4268)

```diff
-         ...MI.s,
-         hudId: "tasks"
-       },
-       PI = {
-         ...MI.f,
-         hudId: "cosmetics"
-       },
-       DI = {
-         ...MI.n,
-         hudId: "scoreboard"
-       },
-       LI = {
-         ...MI.h,
-         hudId: "emotes"
-       },
-       XI = {
- ... (15 more removed lines; see GitHub link above)
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
+ 
+     function aO(OO) {
+       return kO[OO]
+     }
+ 
+     function QO(OO) {
+       return (0, uO.d)(OO) ? "outdated" : OO instanceof TO.b ? 429 === OO.httpCode ? "busy" : "server" : "offline"
+     }
+ 
+     function LO(OO, DO, MO) {
+       return (0, IO.postJsonWithMetricsCookiesAndJsonResponse)(`${HO.clientSideServerUrls.indexUrl}${DO}`, MO, {
+ ... (92 more added lines; see GitHub link above)
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4271-L4281` → after: `L15137-L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R15137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L15137-L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L15137-L15138) · [Before (L4271-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L4271-L4281)

```diff
-       return function(II, JI) {
-         const iI = [...II, ...JI];
-         return (0, wI.L)(gI.I).flatMap((II => iI.filter((JI => JI.hudId === II))))
-       }(function() {
-         const II = !!(0, xI.m)("canCustomiseChar"),
-           JI = [];
-         return (0, MI.y)() && JI.push(eI), II && JI.push(PI), JI.push(DI, LI), JI
-       }(), function() {
-         const II = (0, rI.l)("connectedGame", kI.e);
-         return (0, mI.d)() ? [XI] : II ? [HI] : []
-       }())
+       var OO;
+       return null === (OO = TO.e.get("showDistantNametags")) || void 0 === OO || OO
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4285-L4286` → after: `L15142-L15147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R15142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L15142-L15147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L15142-L15147) · [Before (L4285-L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L4285-L4286)

```diff
-       const II = hI();
-       return gI.I.filter((JI => !wI.q.has(JI) || II.some((II => II.hudId === JI))))
+       var OO;
+       return null !== (OO = function() {
+         const OO = new URLSearchParams(window.location.search).get(HO),
+           DO = null === OO || "" === OO ? NaN : Number(OO);
+         return Number.isFinite(DO) && DO >= 0 ? Math.min(DO, IO) : null
+       }()) && void 0 !== OO ? OO : uO() ? 0 : SO
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4291-L4292` → after: `L15415-L15416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R15415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L15415-L15416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L15415-L15416) · [Before (L4291-L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L4291-L4292)

```diff
-         rightOfCamera: (0, uI.b)() ? MI.r : null,
-         leftEnd: null === (0, MI.u)() ? null : qI
+         threshold: Number(DO),
+         suffix: MO
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4295` → after: `L15494-L15495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R15494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L15494-L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/258.js#L15494-L15495) · [Before (L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/258.js#L4295)

```diff
-   }
+   },
+   39094: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L891) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/259.js#L4)

```diff
-   13119: (II, JI, iI) => {
+   43714: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => zD
+     });
+     MO(7846), MO(9531), MO(9512);
+     var TO = MO(63),
+       SO = MO(1489),
+       HO = MO(7753),
+       IO = MO(1844),
+       uO = MO(1951),
+       kO = MO(2005),
+       aO = MO(1940),
+       QO = MO(2028),
+       LO = MO(9523),
+       gO = MO(7836),
+       zO = MO(9543),
+ ... (872 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L6-L7` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/259.js#L893) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/259.js#L6-L7)

```diff
-       c: () => rI,
-       f: () => mI
+       e: () => HO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L9-L1526` → after: `L895-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L895-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/259.js#L895-L908) · [Before (L9-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/259.js#L9-L1526)

```diff
-     var pI = iI(13038);
-     const rI = "Air",
-       mI = Object.freeze(new pI.g(rI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   30886: II => {
-     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
-   37298: II => {
-     II.exports = "data:model/gltf-binary;base64,Z2xURgIAAADsSwAAtDQAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlw … [truncated]
-   },
-   37303: II => {
-     II.exports = "data:model/gltf-binary;base64,Z2xURgIAAABkWAAACBEAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiZXh0cmFzIjp7ImJsb3hkQnVpbGRIYXNoIjoiZDk5YzM4OTQifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyNSwi … [truncated]
-   },
-   30888: II => {
-     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
- ... (1502 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(2136);
+ 
+     function HO() {
+       const [OO, DO] = (0, TO.useState)(!1);
+       return (0, TO.useLayoutEffect)((() => {
+         let OO = !0;
+         return (0, SO.d)().then((() => {
+           OO && DO(!0)
+         })), () => {
+           OO = !1
+         }
+       }), []), OO
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4-L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/260.js#L4-L2114) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/260.js#L4)

```diff
-   38508: (II, JI, iI) => {
+   13239: (OO, DO) => {
+     DO.discordURLBuilder = function(OO) {
+       var DO;
+       const MO = (null === (DO = null === window || void 0 === window ? void 0 : window.location) || void 0 === DO ? void 0 : DO.hostname) || "localhost",
+         TO = OO.hostname.split("."),
+         SO = !OO.hostname.includes("trycloudflare.com") && !OO.hostname.includes("discordsays.com") && TO.length > 2 ? `/${TO[0]}` : "";
+       return OO.pathname.startsWith("/.proxy") ? `${OO.protocol}//${MO}${SO}${OO.pathname}${OO.search}` : `${OO.protocol}//${MO}/.proxy/colyseus${SO}${OO.pathname}${OO.search}`
+     }
+   },
+   13229: (OO, DO, MO) => {
+     var TO, SO, HO, IO, uO = MO(13127),
+       kO = MO(13232),
+       aO = MO(13199);
+     TO = new WeakMap, SO = new WeakMap, HO = new WeakMap, IO = new WeakMap, DO.Auth = class {
+       constructor(OO) {
+         this.http = OO, this.settings = {
+ ... (2095 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L6-L8` → after: `L2116-L4666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L2116-L4666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/260.js#L2116-L4666) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/260.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => pI,
-       textureAnimationData: () => rI.n,
-       textureNameToIndex: () => rI.o
+       $changes: () => PO,
+       $childType: () => xO,
+       $decoder: () => QO,
+       $deleteByIndex: () => zO,
+       $encoder: () => aO,
+       $filter: () => LO,
+       $getByIndex: () => gO,
+       $numFields: () => RO,
+       $refId: () => uO,
+       $track: () => kO,
+       $values: () => ZO,
+       ArraySchema: () => MT,
+       Callbacks: () => MS,
+       ChangeTree: () => yM,
+       CollectionSchema: () => HT,
+       Decoder: () => oT,
+ ... (2535 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L10-L11` → after: `L4668-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4668-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/260.js#L4668-L7240) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/260.js#L10-L11)

```diff
-     const pI = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((II => [II, `${II}_block`])));
-     var rI = iI(12989)
+     class HT {
+       [PO];
+       [uO];
+       [xO];
+       $items = new Map;
+       deletedItems = {};
+       $refId = 0;
+       _stream;
+       get maxPerTick() {
+         return this._stream?.maxPerTick ?? 32
+       }
+       set maxPerTick(OO) {
+         (this._stream ??= AD()).maxPerTick = OO
+       }
+       get priority() {
+         return this._stream?.priority
+ ... (2557 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L13-L16` → after: `L7242-L7276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L7242-L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/260.js#L7242-L7276) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/260.js#L13-L16)

```diff
-   13119: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => rI,
-       f: () => mI
+   13127: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       __addDisposableResource: () => lO,
+       __assign: () => HO,
+       __asyncDelegator: () => AO,
+       __asyncGenerator: () => sO,
+       __asyncValues: () => RO,
+       __await: () => UO,
+       __awaiter: () => EO,
+       __classPrivateFieldGet: () => WO,
+       __classPrivateFieldIn: () => NO,
+       __classPrivateFieldSet: () => fO,
+       __createBinding: () => xO,
+       __decorate: () => uO,
+       __disposeResources: () => qO,
+       __esDecorate: () => aO,
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L18-L20` → after: `L7278-L7785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L7278-L7785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/260.js#L7278-L7785) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/260.js#L18-L20)

```diff
-     var pI = iI(13038);
-     const rI = "Air",
-       mI = Object.freeze(new pI.g(rI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     var TO = function(OO, DO) {
+       return TO = Object.setPrototypeOf || {
+         __proto__: []
+       }
+       instanceof Array && function(OO, DO) {
+         OO.__proto__ = DO
+       } || function(OO, DO) {
+         for (var MO in DO) Object.prototype.hasOwnProperty.call(DO, MO) && (OO[MO] = DO[MO])
+       }, TO(OO, DO)
+     };
+ 
+     function SO(OO, DO) {
+       if ("function" !== typeof DO && null !== DO) throw new TypeError("Class extends value " + String(DO) + " is not a constructor or null");
+ 
+       function MO() {
+         this.constructor = OO
+ ... (492 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4-L378` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/261.js#L4-L17) · [Before (L4-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/261.js#L4-L378)

```diff
-   43403: (II, JI, iI) => {
-     var pI = iI(43405);
- 
-     function rI(II) {
-       for (var JI, iI, rI = 0, mI = II.length, EI = 0; EI < II.length;) {
-         for (JI = II[EI], iI = 0; EI < mI && II[EI] === JI;) ++EI, ++iI;
-         rI += pI.log2(iI) / 7 | 0, rI += pI.log2(JI >>> 0) / 7 | 0, rI += 2
-       }
-       return rI
-     }
-     JI.size = rI, JI.encode = function(II, JI) {
-       JI || (JI = new Uint8Array(rI(II)));
-       for (var iI, pI, mI = 0, EI = JI.length, gI = 0; gI < II.length;) {
-         for (iI = II[gI], pI = 0; gI < II.length && II[gI] === iI;) ++gI, ++pI;
-         for (; mI < EI && pI >= 128;) JI[mI++] = 128 + (127 & pI), pI >>>= 7;
-         if (mI >= EI) throw new Error("RLE buffer overflow");
- ... (359 more removed lines; see GitHub link above)
+   13250: (OO, DO, MO) => {
+     MO.r(DO);
+     var TO = MO(7799),
+       SO = MO(13258),
+       HO = MO(13260),
+       IO = MO(2229);
+     let uO = null;
+     (0, IO.b)((OO => {
+       uO ??= new TO.Howl({
+         src: [...(0, HO.x)("uiClick").src]
+       });
+       const DO = uO.play(SO.e);
+       (0, SO.h)(uO, .5 * OO, DO)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L6647` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L4) · [Before (L4-L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L6647)

```diff
-   42278: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => nI
-     });
-     var pI = iI(66),
-       rI = iI(1427),
-       mI = iI.n(rI),
-       EI = iI(5687),
-       gI = iI(19),
-       wI = iI(3205),
-       MI = iI(5489),
-       uI = iI(2730),
-       xI = iI(12),
-       kI = iI(2640),
-       eI = iI(42286),
-       PI = iI(4122),
- ... (6628 more removed lines; see GitHub link above)
+   13260: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L6932-L6945` → after: `L10-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L10-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L10-L71) · [Before (L6932-L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L6932-L6945)

```diff
-       q: () => VI,
-       t: () => nI,
-       x: () => jI
-     });
-     var pI = iI(32);
-     const rI = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       mI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       EI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       gI = mI.filter((II => "docsButton" !== II)),
-       wI = EI.filter((II => "aiHelperButton" !== II)),
-       MI = "codeEditorTutorials",
+       s: () => PD,
+       u: () => zD,
+       v: () => ZD,
+       x: () => gD,
+       B: () => XD
+     });
+     const TO = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       SO = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       HO = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       IO = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       uO = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       kO = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       aO = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       QO = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       LO = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       gO = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+ ... (46 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L6947-L6948` → after: `L73-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L73-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L73-L126) · [Before (L6947-L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L6947-L6948)

```diff
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
+         ambient: TO,
+         cars: SO,
+         crowd: HO,
+         customGame_horror: IO,
+         dig: uO,
+         fire: kO,
+         fishing: aO,
+         gameStart: QO,
+         gunMisc: LO,
+         gunPistol: gO,
+         gunRifle: zO,
+         gunSemiAutomatic: EO,
+         gunShotgun: PO,
+         gunSubmachineGun: xO,
+         liquid: XO,
+         mobBear: pO,
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L6950-L6979` → after: `L128-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L128-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L128-L142) · [Before (L6950-L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L6950-L6979)

```diff
-       xI = {
-         welcome: "welcomeComplete",
-         docsOverview: "docsOverviewComplete",
-         aiHelperOverview: "aiHelperOverviewComplete"
-       };
-     let kI = null,
-       eI = null;
-     const PI = new Set,
-       DI = new Set;
-     let LI = null;
-     const XI = new Set,
-       HI = new Set;
- 
-     function qI() {
-       HI.forEach((II => {
-         II()
- ... (14 more removed lines; see GitHub link above)
+       kD = new Map;
+     for (const [KD, {
+         sounds: UD
+       }] of Object.entries(uD))
+       for (const [OO, DO] of Object.entries(UD)) {
+         const MO = kD.get(OO);
+         if (void 0 !== MO) throw new Error(`duplicate sound name ${OO} in ${MO.group} and ${KD}`);
+         const TO = DO.src.map((OO => HD.clientSideServerUrls.staticUrl + OO));
+         kD.set(OO, {
+           group: KD,
+           file: {
+             ...DO,
+             src: TO
+           }
+         })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L6981-L6982` → after: `L144-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L144-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L144-L147) · [Before (L6981-L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L6981-L6982)

```diff
-       return kI
-     }
+     const aD = new Map([...ID].map((OO => {
+       const DO = Object.keys(uD).filter((DO => DO.startsWith(OO) && /^[A-Z]/.test(DO.slice(OO.length))));
+       return [OO, DO]
+     })));
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L6985-L6989` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L150-L152) · [Before (L6985-L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L6985-L6989)

```diff
-       const JI = hI();
-       JI[II] || (kI = {
-         ...JI,
-         [II]: !0
-       }, pI.g.setItem(MI, kI))
+       const DO = kD.get(OO);
+       if (void 0 === DO) throw new Error(`Invalid sound name ${OO} (not in any sound group)`);
+       return DO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L6993` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L156) · [Before (L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L6993)

```diff
-       return "docsOverview" === II ? mI : "aiHelperOverview" === II ? EI : eI ? rI[eI] : []
+       return QD(OO).group
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L6997` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L160) · [Before (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L6997)

```diff
-       return ("worldCodeButton" !== II || !hI().worldCodeIntroShown) && !XI.has(II)
+       return QD(OO).file
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7001-L7002` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L164) · [Before (L7001-L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7001-L7002)

```diff
-       var JI;
-       return (null === (JI = LI) || void 0 === JI ? void 0 : JI.name) === II ? LI.stepsDone : PI
+       return kD.has(OO)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7006-L7011` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L168) · [Before (L7006-L7011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7006-L7011)

```diff
-       if (! function(II) {
-           return LI ? LI.name === II : "welcome" === II
-         }(II) || !yI(JI) || cI(II).has(JI)) return !1;
-       if (LI) return !0;
-       const iI = uI[JI];
-       return iI ? !hI()[iI] || DI.has(JI) : !hI()[xI[II]]
+       return PD(OO).includes(DO)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7015-L7016` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L172-L173) · [Before (L7015-L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7015-L7016)

```diff
-       var JI;
-       return null !== (JI = KI(II).find((JI => nI(II, JI)))) && void 0 !== JI ? JI : null
+       if (!(OO in uD)) throw new Error(`Invalid sound group ${OO}`);
+       return Object.keys(uD[OO].sounds)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7020-L7021` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L178-L179) · [Before (L7020-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7020-L7021)

```diff
-       var JI;
-       ZI(xI[II]), (null === (JI = LI) || void 0 === JI ? void 0 : JI.name) === II && (LI = null)
+       let DO = xD.get(OO);
+       return void 0 === DO && (DO = [...kD.keys()].filter((DO => DO.startsWith(OO))), xD.set(OO, DO)), DO
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7034-L7073` → after: `L186-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L186-L195) · [Before (L7034-L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7034-L7073)

```diff
-         pI = cI(II);
-       for (let rI = iI.indexOf(JI) - 1; rI >= 0; rI--)
-         if (pI.has(iI[rI]) && yI(iI[rI])) return iI[rI];
-       return null
-     }
- 
-     function VI(II, JI) {
-       return null !== AI(II, JI)
-     }
- 
-     function bI(II, JI) {
-       const iI = AI(II, JI);
-       iI && (cI(II).delete(iI), qI())
-     }
- 
-     function WI(II) {
- ... (24 more removed lines; see GitHub link above)
+         MO = DO[Math.floor(Math.random() * DO.length)];
+       if (DO.length > 1) {
+         const DO = function(OO, DO) {
+           const MO = `${DO}\n${OO}`;
+           let TO = wD.get(MO);
+           return void 0 === TO && (TO = XD(OO).filter((OO => kD.get(OO).group === DO)), wD.set(MO, TO)), TO
+         }(OO, kD.get(MO).group);
+         DO.length > 1 ? pD.set(MO, DO) : pD.delete(MO)
+       }
+       return MO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7077-L7079` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L199) · [Before (L7077-L7079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7077-L7079)

```diff
-       return HI.add(II), () => {
-         HI.delete(II)
-       }
+       return pD.get(OO)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7082` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L202) · [Before (L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7082)

```diff
-   41729: (II, JI, iI) => {
+   13258: (OO, DO, MO) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7089-L7097` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L206) · [Before (L7089-L7097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7089-L7097)

```diff
-       j: () => hI,
-       l: () => kI,
-       o: () => KI,
-       q: () => mI,
-       r: () => uI,
-       t: () => xI,
-       w: () => qI,
-       y: () => XI,
-       z: () => HI
+       k: () => IO
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7099-L7137` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L208) · [Before (L7099-L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7099-L7137)

```diff
-     var pI = iI(2632);
-     const rI = [{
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
- ... (23 more removed lines; see GitHub link above)
+     const TO = "__default";
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7140-L7205` → after: `L211-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L211-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L211-L215) · [Before (L7140-L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7140-L7205)

```diff
-       const pI = uI(II, JI),
-         {
-           numLines: mI,
-           charsPerLine: EI
-         } = rI[iI];
-       return {
-         numLines: Math.max(1, Math.floor(mI / gI * pI.height)),
-         charsPerLine: Math.max(1, Math.floor(EI * pI.width))
-       }
-     }
- 
-     function kI(II, JI, iI, pI) {
-       const {
-         numLines: rI,
-         charsPerLine: mI
-       } = xI(iI, pI, JI);
- ... (50 more removed lines; see GitHub link above)
+       OO.volume(DO, MO);
+       if (!(DO >= 0 && DO <= 1)) return;
+       if (!("loaded" !== OO.state() || OO._playLock)) return;
+       const TO = OO._soundById(MO);
+       TO && (TO._volume = DO)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7221-L7317` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L220-L225) · [Before (L7221-L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7221-L7317)

```diff
-       return null === II || null === JI ? II === JI : II[0] === JI[0] && II[1] === JI[1] && II[2] === JI[2]
-     }
- 
-     function rI(II) {
-       return [II[0] + .5, II[1] + .5, II[2] + .5]
-     }
-     iI.d(JI, {
-       e: () => rI,
-       i: () => pI
-     })
-   },
-   42622: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => wI,
-       i: () => gI
-     });
- ... (81 more removed lines; see GitHub link above)
+       const MO = () => {
+         if (function(OO) {
+             return "loaded" === OO.state() && !OO.playing() && !OO._playLock
+           }(OO)) {
+           for (const DO of HO) OO.off(DO, MO);
+           OO.unload(), null === DO || void 0 === DO || DO()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7320-L7412` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L228-L229) · [Before (L7320-L7412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7320-L7412)

```diff
- 
-     function wI(II) {
-       const JI = [],
-         iI = new Set,
-         pI = II => {
-           if (iI.has(II)) return;
-           const rI = gI[II];
-           if (rI) {
-             iI.add(II);
-             for (const II of rI.dependencies) pI(II);
-             JI.push(II)
-           }
-         };
-       for (const rI of II) pI(rI);
-       return JI
-     }
- ... (77 more removed lines; see GitHub link above)
+       for (const TO of HO) OO.on(TO, MO);
+       MO()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L7414-L7419` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/262.js#L231) · [Before (L7414-L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/262.js#L7414-L7419)

```diff
- 
-     function wI(II) {
-       return Object.fromEntries(Object.keys(II).map((II => [II, mI])))
-     }
-   },
-   42311: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [263];
+ export const ids = [263, 264];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/263.js#L4)

```diff
-   38307: (II, JI, iI) => {
+   13267: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/263.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/263.js#L6-L7)

```diff
-       getLatestPublishedUpdateLog: () => gI,
-       updateLogsData: () => EI
+       openRankBenefitPopup: () => rO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L9-L2928` → after: `L8-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L8-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/263.js#L8-L230) · [Before (L9-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/263.js#L9-L2928)

```diff
-     var pI = iI(196),
-       rI = iI(453);
-     const mI = "\xa0\xa0\xa0\xa0",
-       EI = [{
-         author: "Slushie",
-         date: new Date("2026-12-16T15:45:00Z"),
-         title: "SuperGem Gift Cards \ud83c\udf81",
-         description: "Give SuperGems to any Bloxd player with a gift card!\n\n\ud83c\udf81 Anyone can buy one at bloxd.io/gift-card, no account needed\n\u26a1 The code arrives in seconds\n\ud83d\udc8e Got a code? Redeem it from the Store",
-         image: "gift_cards.jpg",
-         onClickImage: {
-           type: "custom",
-           id: "giftCards"
-         },
-         callToAction: {
-           color: "gold",
-           label: "See gift cards",
- ... (2904 more removed lines; see GitHub link above)
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(63),
+       IO = MO(4133),
+       uO = MO(4636),
+       kO = MO(647),
+       aO = MO(2056),
+       QO = MO(1960),
+       LO = MO(2685),
+       gO = MO(4792),
+       zO = MO(1609),
+       EO = MO(1489),
+       PO = MO(1804),
+       xO = MO(4571),
+       XO = MO(1809),
+       pO = MO(4645),
+ ... (207 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L2931-L2934` → after: `L233-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L233-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/263.js#L233-L273) · [Before (L2931-L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/263.js#L2931-L2934)

```diff
-       const JI = Date.now();
-       let iI = null;
-       for (const pI of EI) pI.date.getTime() > JI || void 0 !== pI.showIf || II && !II(pI) || (!iI || pI.date.getTime() > iI.date.getTime()) && (iI = pI);
-       return iI
+       if ("object" !== typeof OO || null === OO) return null;
+       const {
+         benefit: DO,
+         titleKey: MO,
+         textKey: TO,
+         params: IO,
+         lapsed: kO,
+         textKeyNoPurchase: aO,
+         details: QO,
+         noteKey: LO,
+         onlyWhereSold: gO,
+         limitLine: zO
+       } = OO;
+       if (EO = DO, !SO.includes(EO) || "string" !== typeof MO || "string" !== typeof TO || "boolean" !== typeof kO) return null;
+       var EO;
+       const PO = {};
+ ... (25 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/264.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/264.js#L2)

```diff
- export const ids = [264, 265];
+ export const ids = [264];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/264.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/264.js#L4)

```diff
-   38311: (II, JI, iI) => {
+   13267: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/264.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/264.js#L6)

```diff
-       logProfilePictureLayerFailure: () => mI
+       openRankBenefitPopup: () => rO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8-L9` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/264.js#L8-L42) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/264.js#L8-L9)

```diff
-     var pI = iI(1696),
-       rI = iI(38317);
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(63),
+       IO = MO(4133),
+       uO = MO(4636),
+       kO = MO(647),
+       aO = MO(2056),
+       QO = MO(1960),
+       LO = MO(2685),
+       gO = MO(4792),
+       zO = MO(1609),
+       EO = MO(1489),
+       PO = MO(1804),
+       xO = MO(4571),
+       XO = MO(1809),
+       pO = MO(4645),
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L11-L18` → after: `L44-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L44-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/264.js#L44-L165) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/264.js#L11-L18)

```diff
-     function mI(II, JI, iI, mI) {
-       (0, pI.logClientLineFromEveryPage)("profile picture layer failed to load", {
-         site: "profilePicture",
-         layer: II,
-         src: JI,
-         outcome: iI,
-         failures: String(mI),
-         ...(0, rI.deviceLogFields)()
+     function hO(OO) {
+       var DO, MO;
+       let {
+         popup: TO,
+         placement: yO,
+         closePopup: iO
+       } = OO;
+       const {
+         t: YO
+       } = (0, EO.E)(), {
+         userContext: WO
+       } = (0, ZO.d)(), NO = (0, sO.f)(), hO = WO.getPlayerRanks().includes(kO.d.rank), rO = (0, HO.useRef)(hO), [cO, JO] = (0, HO.useState)(LO.subscriptionsSold), BO = NO && (0, LO.subscriptionsSold)() && cO, mO = null !== (DO = TO.noteKey) && void 0 !== DO ? DO : NO ? function(O … [truncated]
+         return "homes" !== OO.benefit ? null : "rankBenefit:homeLockedTitle" === OO.titleKey ? "rankBenefit:homeLockedHint" : OO.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
+       }(TO) : null, FO = NO && (0, aO.i)(kO.d.id, Date.now()), tO = (0, UO.j)(FO && BO), oO = (0, UO.f)(NO), vO = function(OO, DO) {
+         return null === DO ? `rankBenefitPopup:${OO}` : `rankBenefitPopup:${OO}:${DO}`
+       }(TO.benefit, yO), VO = NO ? BO || !FO ? "cancel" : "content" : "confirm";
+ ... (106 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L30-L39` → after: `L170-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L170-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/264.js#L170-L217) · [Before (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/264.js#L30-L39)

```diff
-       return "number" === typeof II && Number.isFinite(II) && II > 0 ? String(II) : "unknown"
-     }
- 
-     function EI() {
-       var II;
-       return {
-         gpu: null !== (II = (0, rI.r)()) && void 0 !== II ? II : "unknown",
-         deviceMemory: mI((0, pI.v)()),
-         cores: mI(navigator.hardwareConcurrency)
-       }
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const MO = function(OO, DO, MO) {
+         return null !== DO || OO.onlyWhereSold && !MO() ? void 0 !== OO.limitLine && DO !== OO.benefit ? {
+           kind: "line",
+           line: OO.limitLine
+         } : {
+           kind: "drop"
+         } : {
+           kind: "open"
+         }
+       }(OO, NO, sO.b);
+       if ("open" !== MO.kind) return void("line" === MO.kind && function(OO) {
+         var DO;
+         YO.d.addMessage({
+           content: [OO]
+         });
+ ... (32 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L12` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L25) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L12)

```diff
-   38317: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       deviceLogFields: () => EI
-     });
-     var pI = iI(3174),
-       rI = iI(991);
- 
-     function mI(II) {
-       return "number" === typeof II && Number.isFinite(II) && II > 0 ? String(II) : "unknown"
+   42227: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => pO,
+       i: () => XO,
+       l: () => PO,
+       m: () => xO
+     });
+     var TO = MO(42234);
+     const SO = "Plugin|SeasonPass|RewardsCredited",
+       HO = 40;
+     const IO = "Plugin|CreatorPurchases";
+     var uO = MO(13275),
+       kO = MO(42236),
+       aO = MO(4418),
+       QO = MO(2601),
+       LO = MO(1779),
+ ... (6 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L18-L20` → after: `L176-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L176-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/265.js#L176-L195) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/265.js#L18-L20)

```diff
-         gpu: null !== (II = (0, rI.r)()) && void 0 !== II ? II : "unknown",
-         deviceMemory: mI((0, pI.v)()),
-         cores: mI(navigator.hardwareConcurrency)
+         benefit: DO,
+         titleKey: MO,
+         textKey: TO,
+         params: PO,
+         lapsed: kO,
+         ..."string" === typeof aO ? {
+           textKeyNoPurchase: aO
+         } : {},
+         ...xO.length > 0 ? {
+           details: xO
+         } : {},
+         ..."string" === typeof LO ? {
+           noteKey: LO
+         } : {},
+         ...!0 === gO ? {
+           onlyWhereSold: gO
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L2)

```diff
- export const ids = [265, 266];
+ export const ids = [266];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L6)

```diff
-   56098: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       CharacterPreview: () => KI
+   41874: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => AO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L8` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L8-L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L8)

```diff
-     var pI = iI(1427),
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L10-L22` → after: `L11-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L11-L28) · [Before (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L10-L22)

```diff
-       mI = iI(66),
-       EI = iI(5779),
-       gI = iI(813),
-       wI = iI(4702),
-       MI = iI(4984),
-       uI = iI(39196),
-       xI = iI(5735),
-       kI = iI(4891),
-       eI = iI(1696),
-       PI = iI(4977),
-       DI = iI(4991),
-       LI = iI(38317),
-       XI = iI(1453);
+       IO = MO(5498),
+       uO = MO(18),
+       kO = MO(3119),
+       aO = MO(5316),
+       QO = MO(2650),
+       LO = MO(13),
+       gO = MO(2558),
+       zO = MO(41879),
+       EO = MO(3994),
+       PO = MO(5443),
+       xO = MO(4872),
+       XO = MO(4860),
+       pO = MO(4853),
+       wO = MO(6593),
+       CO = MO(41887),
+       ZO = MO(3096),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L24` → after: `L30-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L30-L39) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L24)

```diff
-     function HI(II, JI, iI, pI) {
+     function sO(OO) {
+       for (let MO = OO.length - 1; MO >= 0; MO--) {
+         const TO = "string" === typeof(DO = OO[MO]) ? DO : "str" in DO && "string" === typeof DO.str ? DO.str : "";
+         if ("" !== TO.trim()) return TO
+       }
+       var DO;
+       return ""
+     }
+ 
+     function AO(OO) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L26-L27` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L41-L42) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L26-L27)

```diff
-         framing: rI,
-         owner: mI
+         messages: DO,
+         reportedPlayers: MO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L29-L40` → after: `L44-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L44-L49) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L29-L40)

```diff
-       try {
-         (0, eI.logClientErrorFromEveryPage)(JI, {
-           site: "characterPreview",
-           step: II,
-           framing: rI,
-           owner: mI,
-           client: uI.g.client(),
-           ...null === pI || void 0 === pI ? void 0 : pI()
-         })
-       } catch (EI) {
-         console.warn("Failed to log the character preview's failure", EI)
-       }
+       return (0, UO.jsx)(UO.Fragment, {
+         children: DO.map((OO => (0, UO.jsx)(RO, {
+           message: OO,
+           reportedPlayers: MO
+         }, OO.clientChatMsgId)))
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L42-L173` → after: `L51-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L51-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L51-L104) · [Before (L42-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L42-L173)

```diff
-     const qI = new Set;
-     let hI = null;
-     const ZI = [],
-       KI = (0, mI.memo)((0, mI.forwardRef)((function(II, JI) {
-         let {
-           onReady: iI,
-           onDrawn: pI,
-           onLateDrawn: eI,
-           onSetupFailed: KI,
-           owner: yI = "other",
-           framing: cI = "player",
-           forcedCosmetics: nI,
-           ag: CI,
-           emotePlaySeq: FI,
-           turntableFromYaw: NI = null,
-           nametag: AI,
- ... (116 more removed lines; see GitHub link above)
+     const RO = (0, TO.memo)((function(OO) {
+       var DO;
+       let {
+         message: MO,
+         reportedPlayers: SO
+       } = OO;
+       const AO = (0, TO.useRef)(null),
+         [RO] = (0, TO.useState)(ZO.k),
+         {
+           author: jO
+         } = MO,
+         eO = null === jO || void 0 === jO ? void 0 : jO.id,
+         yO = null !== (DO = null === jO || void 0 === jO ? void 0 : jO.name) && void 0 !== DO ? DO : void 0,
+         iO = (0, QO.e)(yO),
+         YO = null !== jO && void 0 !== jO && jO.profileEffect ? EO.f[jO.profileEffect] : void 0,
+         WO = null !== jO && !jO.local,
+ ... (38 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L175-L177` → after: `L106-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L106-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L106-L152) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L175-L177)

```diff
-             resetCamera() {
-               var II;
-               null === (II = tI.current) || void 0 === II || II.resetCamera()
+             serverChatMsgId: fO
+           })
+         }
+       });
+       const cO = WO && void 0 !== yO ? (0, wO.d)(dO, yO, lO) : [];
+       return (0, UO.jsxs)("div", {
+         ref: AO,
+         className: HO()("MessageWrapper", {
+           ChatMsgSelectWrapper: eO,
+           Still: RO
+         }),
+         "data-replay-hidden": MO.hiddenFromReplay ? "" : void 0,
+         onContextMenu: NO ? OO => {
+           (0, xO.h)(AO, OO, {
+             ...(0, PO.j)(eO, yO),
+             showLocation: !1,
+ ... (31 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L179-L181` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L154-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L154-L156) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L179-L181)

```diff
-             setOrbit(II) {
-               var JI;
-               null === (JI = tI.current) || void 0 === JI || JI.setOrbit(II)
+             analyticsClick: {
+               id: "social.add_friend",
+               value: "chat"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L183-L189` → after: `L158-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L158-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L158-L221) · [Before (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L183-L189)

```diff
-             turnCamera(II) {
-               var JI;
-               const iI = MI.e[cI];
-               null === (JI = tI.current) || void 0 === JI || JI.setOrbit({
-                 ...iI,
-                 yaw: iI.yaw + II
-               })
+             show: NO && "blocked" !== dO
+           }]
+         }), (0, UO.jsx)(gO.d, {
+           text: MO.content,
+           friendBadgeFor: iO ? yO : void 0
+         }, MO.clientChatMsgId)]
+       }, MO.clientChatMsgId)
+     }))
+   },
+   42218: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       CodeEditor: () => IS
+     });
+     var TO = MO(63),
+       SO = MO(18),
+       HO = MO(1926),
+ ... (48 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L191-L193` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L223-L224) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L191-L193)

```diff
-             async ensureReadyForCapture(II) {
-               var JI;
-               await (null === (JI = tI.current) || void 0 === JI ? void 0 : JI.untilDrawn(II))
+             onMouseEnter: () => {
+               SO(OO.playerId)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L195-L197` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L226-L227) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L195-L197)

```diff
-             getDevTools() {
-               var II;
-               return null !== (II = tI.current) && void 0 !== II && II.isReady() ? tI.current.dev : null
+             onMouseLeave: () => {
+               SO(null)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L199-L267` → after: `L229-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L229-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L229-L293) · [Before (L199-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L199-L267)

```diff
-             hideNametag() {
-               var II;
-               return iJ.current++, null === (II = tI.current) || void 0 === II || II.setNametag(null), () => {
-                 var II, JI;
-                 (iJ.current--, 0 === iJ.current) && (null === (II = tI.current) || void 0 === II || II.setNametag(null !== (JI = BI.current) && void 0 !== JI ? JI : null))
-               }
-             }
-           }
-         }), [nI, cI, hJ]), (0, mI.useEffect)((() => {
-           const II = xI.d.register(yI);
-           let JI = !0;
-           const iI = II => {
-             const iI = tI.current,
-               pI = uI.g.openCharacter(jI.current, cI);
-             if (tI.current = pI, hI = pI, iI) {
-               iI.close();
- ... (53 more removed lines; see GitHub link above)
+             children: [(0, NO.jsx)(fO.e, {
+               cosmetics: IO
+             }), MO === OO.playerId && (0, NO.jsx)("div", {
+               className: "PresenceTooltip",
+               style: {
+                 backgroundColor: OO.colour
+               },
+               children: OO.playerName
+             })]
+           }, OO.playerId)
+         }))
+       })
+     }
+     var dO = MO(1086),
+       qO = MO(42248),
+       hO = MO(41879),
+ ... (49 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L269-L280` → after: `L295-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L295-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L295-L317) · [Before (L269-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L269-L280)

```diff
-           TI.current = {
-             ...nI
-           }, pJ.current = !0, hJ()
-         }), [nI, dI, hJ]), (0, mI.useEffect)((() => {
-           YI && tI.current.playEmote(null !== CI && void 0 !== CI ? CI : null)
-         }), [CI, FI, YI]), (0, mI.useEffect)((() => {
-           YI && 0 === iJ.current && tI.current.setNametag(null !== AI && void 0 !== AI ? AI : null)
-         }), [AI, YI]), (0, mI.useEffect)((() => {
-           if (!xJ) return;
-           const II = window.setTimeout(eJ, 500);
-           return () => {
-             window.clearTimeout(II)
+           OO.files.push(IO)
+         }
+         const SO = [];
+         OO.includes(DO) && SO.push({
+           kind: "file",
+           path: DO,
+           name: JO(DO),
+           depth: 0
+         });
+         const HO = (OO, DO) => {
+           const TO = [...OO.folders.entries()].sort(((OO, DO) => {
+             let [MO] = OO, [TO] = DO;
+             return MO.localeCompare(TO)
+           }));
+           for (const [IO, uO] of TO) {
+             const OO = MO.has(IO);
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L282-L306` → after: `L319-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L319-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L319-L346) · [Before (L282-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L282-L306)

```diff
-         }), [xJ, eJ]), (0, mI.useEffect)((() => {
-           if (!YI || null === NI || wJ) return;
-           const II = tI.current,
-             {
-               pitch: JI,
-               radius: iI
-             } = MI.e[cI];
-           if (II.setOrbit({
-               yaw: (0, DI.o)(NI),
-               pitch: JI,
-               radius: iI
-             }), (0, kI.b)()) return () => {
-             hI === II && II.resetCamera()
-           };
-           const pI = performance.now();
-           let rI = 0;
- ... (9 more removed lines; see GitHub link above)
+           OO.files.sort(((OO, DO) => OO.localeCompare(DO)));
+           for (const MO of OO.files) SO.push({
+             kind: "file",
+             path: MO,
+             name: JO(MO),
+             depth: DO
+           })
+         };
+         return HO(TO, 0), SO
+       }(UO, ZO, jO);
+       (0, TO.useEffect)((() => {
+         yO((OO => {
+           const DO = new Set(OO);
+           let MO = !1;
+           for (const TO of cO(SO)) MO = DO.delete(TO) || MO;
+           return MO ? DO : OO
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L308-L320` → after: `L348-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L348-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L348-L521) · [Before (L308-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L308-L320)

```diff
-         }), [YI, NI, wJ]), (0, XI.jsx)("div", {
-           className: rI()("CharCustomisationPreview", {
-             CharCustomisationPreviewLoading: wJ,
-             CharCustomisationPreviewJsCanvas: HJ
-           }),
-           ref: jI,
-           children: (wJ || xJ) && (0, XI.jsx)(PI.e, {
-             framing: cI,
-             turntableFromYaw: NI,
-             zoom: WI,
-             outfit: XJ,
-             leaving: !wJ,
-             onGone: eJ
+           return null
+         },
+         dO = OO => {
+           WO.NotificationProvider.showInputPopup({
+             title: "codeEditor:newFile",
+             subtitle: "codeEditor:newFilePathHint",
+             placeholderText: "lib/util.js",
+             initialValue: void 0 === OO ? void 0 : `${OO}/`,
+             submitText: "general:create",
+             secondaryButtonText: "general:cancel",
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${BO.c}`,
+             validate: OO => lO(OO)
+           }).getResult().then((OO => {
+             "notificationTornDown" !== OO && null !== OO && "submit" === OO.type && gO(OO.value)
+           }))
+         },
+ ... (158 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L322-L330` → after: `L523-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L523-L525) · [Before (L322-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L322-L330)

```diff
-         })
-       })))
-   },
-   38317: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       deviceLogFields: () => EI
-     });
-     var pI = iI(3174),
-       rI = iI(991);
+         })]
+       })
+     }));
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L333` → after: `L528-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L528-L536) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L333)

```diff
-       return "number" === typeof II && Number.isFinite(II) && II > 0 ? String(II) : "unknown"
+       return OO > 0 ? {
+         className: "Indented",
+         style: {
+           "--tree-depth": OO
+         }
+       } : {
+         className: void 0,
+         style: void 0
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L336-L342` → after: `L539-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L539-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L539-L552) · [Before (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L336-L342)

```diff
-     function EI() {
-       var II;
-       return {
-         gpu: null !== (II = (0, rI.r)()) && void 0 !== II ? II : "unknown",
-         deviceMemory: mI((0, pI.v)()),
-         cores: mI(navigator.hardwareConcurrency)
-       }
+     function tO(OO) {
+       let {
+         depth: DO
+       } = OO;
+       return (0, NO.jsx)(NO.Fragment, {
+         children: Array.from({
+           length: DO
+         }, ((OO, DO) => (0, NO.jsx)("span", {
+           className: "FileTreeIndentGuide",
+           style: {
+             "--guide-level": DO
+           }
+         }, DO)))
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L355-L359` → after: `L556-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L556-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L556-L677) · [Before (L355-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L355-L359)

```diff
-       var JI;
-       return {
-         ...rI.e.store,
-         yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
-       }
+       let {
+         path: DO,
+         name: MO,
+         depth: TO,
+         collapsed: SO,
+         onToggle: HO,
+         canCreate: IO,
+         canRename: uO,
+         onCreate: kO,
+         onRename: aO
+       } = OO;
+       const QO = [];
+       IO && QO.push({
+         icon: "plus",
+         text: "codeEditor:newFile",
+         onPointerDown: () => {
+ ... (106 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L363-L365` → after: `L692-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L692-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L692-L697) · [Before (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L363-L365)

```diff
-       II instanceof Promise ? II.then(JI).catch((II => {
-         console.error("Couldn't open the preview", II)
-       })) : JI(II)
+       const MO = Object.keys(OO),
+         TO = Object.keys(DO);
+       if (MO.length !== TO.length) return !1;
+       for (const SO of MO)
+         if (!(SO in DO) || OO[SO] !== DO[SO]) return !1;
+       return !0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L367-L375` → after: `L699-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L699-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L699-L709) · [Before (L367-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L367-L375)

```diff
-     class wI {
-       constructor(II) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, gI(II, (II => {
-           this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
-         }))
-       }
-       show(II) {
-         var JI;
-         this.view = II, null === (JI = this.opened) || void 0 === JI || JI.show(II)
+ 
+     function MD(OO, DO) {
+       const MO = [],
+         TO = [],
+         SO = [];
+       for (const HO of Object.keys(DO)) HO in OO ? OO[HO] !== DO[HO] && SO.push(HO) : MO.push(HO);
+       for (const HO of Object.keys(OO)) HO in DO || TO.push(HO);
+       return MO.sort(), TO.sort(), SO.sort(), {
+         creates: MO,
+         deletes: TO,
+         updates: SO
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L377` → after: `L711-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L711-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L711-L722) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L377)

```diff
-       resize(II, JI) {
+     }
+ 
+     function TD(OO, DO) {
+       var MO;
+       const TO = {
+           ...OO
+         },
+         SO = (0, RO.d)(DO),
+         HO = (0, RO.d)(TO);
+       if (sO.d in TO && sO.h in TO) {
+         const OO = null !== SO && void 0 !== SO ? SO : sO.h,
+           MO = OO === sO.d ? sO.h : sO.d;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L379-L382` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L724-L725) · [Before (L379-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L379-L382)

```diff
-         this.size = {
-           width: II,
-           height: JI
-         }, null === (iI = this.opened) || void 0 === iI || iI.resize(II, JI)
+         if (!(OO in TO)) TO[OO] = null !== (IO = DO[OO]) && void 0 !== IO ? IO : "";
+         return delete TO[MO], TO
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L384-L386` → after: `L727-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L727-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L727-L747) · [Before (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L384-L386)

```diff
-       close() {
-         var II;
-         this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
+       var uO;
+       return SO && !(SO in TO) ? (HO || (TO[SO] = null !== (uO = DO[SO]) && void 0 !== uO ? uO : ""), TO) : (HO || SO || (TO[sO.d] = null !== (MO = TO[sO.d]) && void 0 !== MO ? MO : "", delete TO[sO.h]), TO)
+     }
+ 
+     function SD(OO, DO) {
+       const MO = (0, RO.d)(DO),
+         TO = sO.d in DO && sO.h in DO;
+       return OO.filter((OO => !(0, RO.i)(OO) || (!!TO || MO !== OO)))
+     }
+     async function HD(OO, DO, TO) {
+       const SO = OO.getLobbyFiles(),
+         HO = (0, eO.o)(TO, (0, RO.o)(SO, DO)),
+         IO = await OO.ensureJoined(DO),
+         kO = (0, AO.z)(IO.docKey);
+       if (IO.doc === HO) return;
+       for (let MO = 0; MO < 100; MO++) {
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L391-L398` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L781) · [Before (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L391-L398)

```diff
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), gI(II, (II => {
-           if (this.closed) II.close();
-           else {
-             this.opened = II, null !== this.size && II.resize(...this.size);
-             for (const [JI, iI] of this.cosmetics) II.setCosmetic(JI, iI);
-             null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.parked && II.setParked(!0)
-           }
-         }))
+         this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, t … [truncated]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L400-L409` → after: `L783-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L783-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L783-L817) · [Before (L400-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L400-L409)

```diff
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var II, JI;
-         return null !== (II = null === (JI = this.opened) || void 0 === JI ? void 0 : JI.isReady()) && void 0 !== II && II
-       }
-       setCosmetic(II, JI) {
-         var iI;
-         this.cosmetics.set(II, JI), null === (iI = this.opened) || void 0 === iI || iI.setCosmetic(II, JI)
+       async writeLobbyFiles(OO) {
+         const DO = {
+             ...this.bridge.getLobbyFiles()
+           },
+           MO = {
+             ...DO
+           };
+         for (const {
+             path: HO,
+             text: IO
+           }
+           of OO) MO[HO] = IO;
+         if (!OO.every((OO => {
+             let {
+               path: DO,
+               text: TO
+ ... (19 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L411-L413` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L819-L820) · [Before (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L411-L413)

```diff
-       setNametag(II) {
-         var JI;
-         null === (JI = this.opened) || void 0 === JI || JI.setNametag(II)
+       isLinked() {
+         return this.linked
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L415-L417` → after: `L822-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L822-L825) · [Before (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L415-L417)

```diff
-       playEmote(II) {
-         var JI;
-         null === (JI = this.opened) || void 0 === JI || JI.playEmote(II)
+       async linkFolder() {
+         if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
+         const OO = await (0, GO.w)(this.bridge.getStorageKey());
+         return !!OO && (this.handle = OO, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(OO), !0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L419-L421` → after: `L827-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L827-L829) · [Before (L419-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L419-L421)

```diff
-       setArmour(II) {
-         var JI;
-         this.armour = II, null === (JI = this.opened) || void 0 === JI || JI.setArmour(II)
+       async unlinkFolder() {
+         const OO = this.bridge.getStorageKey();
+         this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, GO.c)(OO), this.bridge.onUnlinked()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L423-L425` → after: `L831-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L831-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L831-L834) · [Before (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L423-L425)

```diff
-       setParked(II) {
-         var JI;
-         this.parked = II, null === (JI = this.opened) || void 0 === JI || JI.setParked(II)
+       async tryRestoreHandle() {
+         const OO = this.bridge.getStorageKey(),
+           DO = await (0, GO.v)(OO);
+         return !!DO && (!!await (0, GO.k)(DO, "readwrite") && (this.handle = DO, this.linked = !0, await (0, GO.J)(OO, DO), await this.scaffoldLocalTypes(DO), !0))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L427-L429` → after: `L836-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L836-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L836-L853) · [Before (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L427-L429)

```diff
-       setStill(II) {
-         var JI;
-         this.still = II, null === (JI = this.opened) || void 0 === JI || JI.setStill(II)
+       scaffoldLocalTypes(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
+         return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
+           try {
+             const TO = (await bO(DO)).map((OO => qO.e[OO])),
+               SO = TO.map((OO => {
+                 var DO;
+                 return `${OO.name}:${Object.keys(null!==(DO=null===OO||void 0===OO?void 0:OO.files)&&void 0!==DO?DO:{}).sort().join(",")}`
+               })).join("\0");
+             if (this.scaffoldedPluginNamesKey === SO) return;
+             const {
+               ensureLocalBloxdTypes: HO
+             } = await Promise.all([MO.e(123), MO.e(369), MO.e(375)]).then((() => MO(55886)));
+             await HO(OO, TO), this.scaffoldedPluginNamesKey = SO
+           } catch (TO) {
+             console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", TO)
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L431-L433` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L855-L856) · [Before (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L431-L433)

```diff
-       setOrbit(II) {
-         var JI;
-         null === (JI = this.opened) || void 0 === JI || JI.setOrbit(II)
+       async startWhenReady() {
+         this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L435-L437` → after: `L858-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L858-L859) · [Before (L435-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L435-L437)

```diff
-       resetCamera() {
-         var II;
-         null === (II = this.opened) || void 0 === II || II.resetCamera()
+       stopContinuousSync() {
+         this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L439-L441` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L861-L862) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L439-L441)

```diff
-       setZoom(II) {
-         var JI;
-         null === (JI = this.opened) || void 0 === JI || JI.setZoom(II)
+       async onLobbyFilesChanged(OO) {
+         this.handle && await this.scaffoldLocalTypes(this.handle, OO), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(OO)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L443-L445` → after: `L864-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L864-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L864-L870) · [Before (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L443-L445)

```diff
-       async untilDrawn(II) {
-         var JI;
-         await this.ready, await (null === (JI = this.opened) || void 0 === JI ? void 0 : JI.untilDrawn(II))
+       async onDocTextChanged(OO, DO) {
+         if (!this.handle) return;
+         const MO = [this.scaffoldLocalTypes(this.handle, {
+           ...this.bridge.getLobbyFiles(),
+           [OO]: DO
+         })];
+         this.running && (this.pendingDocText.set(OO, DO), MO.push(this.flushDocTextToDisk())), await Promise.all(MO)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L447-L451` → after: `L872-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L872-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L872-L889) · [Before (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L447-L451)

```diff
-       drawWaitState() {
-         var II, JI, iI;
-         return null === this.opened ? {
-           opened: "false"
-         } : null !== (II = null === (JI = (iI = this.opened).drawWaitState) || void 0 === JI ? void 0 : JI.call(iI)) && void 0 !== II ? II : {}
+       async flushDocTextToDisk() {
+         if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
+         const OO = this.handle;
+         this.flushingDocText = !0, this.applying = !0;
+         try {
+           for (; this.pendingDocText.size > 0;) {
+             const DO = [...this.pendingDocText];
+             this.pendingDocText.clear();
+             for (const [MO, TO] of DO) this.lastSynced[MO] !== TO && (await (0, GO.S)(OO, MO, TO), this.lastSynced = {
+               ...this.lastSynced,
+               [MO]: TO
+             })
+           }
+         } catch (DO) {
+           console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", DO), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
+         } finally {
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L453-L455` → after: `L891-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L891-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L891-L892) · [Before (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L453-L455)

```diff
-       cantDraw() {
-         var II, JI, iI;
-         return null !== (II = null === (JI = this.opened) || void 0 === JI || null === (iI = JI.cantDraw) || void 0 === iI ? void 0 : iI.call(JI)) && void 0 !== II && II
+       settleAfterApplying() {
+         this.flushDocTextToDisk(), this.recheckDiskFiles()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L457-L459` → after: `L894-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L894-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L894-L904) · [Before (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L457-L459)

```diff
-       resize() {
-         for (var II, JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
-         this.size = iI, null === (II = this.opened) || void 0 === II || II.resize(...iI)
+       async recheckDiskFiles() {
+         if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
+           this.recheckingDisk = !0;
+           try {
+             await this.onDiskFilesChanged(await (0, GO.z)(this.handle))
+           } catch (OO) {
+             console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", OO)
+           } finally {
+             this.recheckingDisk = !1
+           }
+         }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L461-L463` → after: `L906-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L906-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L906-L950) · [Before (L461-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L461-L463)

```diff
-       close() {
-         var II;
-         this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
+       async runInitialReconcileAndSync() {
+         if (this.handle && !this.reconcileInFlight) {
+           this.reconcileInFlight = !0;
+           try {
+             if (!await (0, GO.k)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
+             await this.bridge.pullLobbyFiles();
+             const DO = this.bridge.getLobbyFiles(),
+               MO = await (0, GO.z)(this.handle);
+             for (const OO of Object.keys(DO).filter(rO.b)) {
+               if (MO[OO] === GO.r) return void this.bridge.setMessage(`Move ${OO} outside the linked folder before syncing its placeholder.`, "warning");
+               MO[OO] = rO.o
+             }
+             if (DD(MO, DO)) {
+               for (const OO of Object.keys(DO).filter(rO.b)) await (0, GO.S)(this.handle, OO, rO.o);
+               return this.lastSynced = {
+                 ...MO
+ ... (29 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L465-L468` → after: `L952-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L952-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L952-L1014) · [Before (L465-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L465-L468)

```diff
-     }
-     const uI = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
+       async promptReconcile(OO) {
+         return await new Promise((DO => {
+           const MO = [{
+               choice: "local",
+               Button: xO.f,
+               labelKey: "directorySyncUseLocal",
+               descriptionKey: "directorySyncUseLocalDescription"
+             }, {
+               choice: "live",
+               Button: xO.f,
+               labelKey: "directorySyncUseLive",
+               descriptionKey: "directorySyncUseLiveDescription"
+             }, {
+               choice: "unlink",
+               Button: xO.f,
+               labelKey: "directorySyncUseUnlink",
+ ... (47 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L470-L471` → after: `L1016-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1016-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1016-L1021) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L470-L471)

```diff
-       setHost(II) {
-         this.host = II
+       beginWatch() {
+         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, GO.M)(this.handle, (OO => {
+           this.onDiskFilesChanged(OO)
+         })), this.lobbyPollTimer = setInterval((() => {
+           this.pollRemoteLobbyFiles()
+         }), 2e3))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L473-L474` → after: `L1023-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1023-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1023-L1028) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L473-L474)

```diff
-       setDefaultHost(II) {
-         this.makeDefault = II
+       async pollRemoteLobbyFiles() {
+         if (this.running && !this.applying) try {
+           await this.bridge.pullLobbyFiles()
+         } catch (OO) {
+           console.error("[WorldCodeDirectorySync] Lobby poll failed", OO)
+         }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L476-L479` → after: `L1030-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1030-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1030-L1061) · [Before (L476-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L476-L479)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+       async onDiskFilesChanged(OO) {
+         if (!this.running || !this.handle || this.applying) return;
+         if (!this.bridge.canEditCode()) return;
+         const DO = this.bridge.getLobbyFiles();
+         let MO = TD(OO, this.lastSynced);
+         for (const HO in DO)
+           if ((0, rO.b)(HO) && MO[HO] === GO.r) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
+         const TO = Object.keys(MO).filter((OO => (0, rO.b)(OO) && !(OO in DO)));
+         TO.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
+         for (const HO of Object.keys(DO).filter(rO.b))(HO in MO || TO.length > 0 || !(HO in this.lastSynced)) && (MO[HO] = rO.o);
+         if (!DD(MO, OO)) {
+           this.applying = !0;
+           try {
+             await this.persistEntryRepair(OO, MO), MO = TD(await (0, GO.z)(this.handle), this.lastSynced)
+           } finally {
+             this.applying = !1
+ ... (16 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L483-L484` → after: `L1064-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1064-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1064-L1068) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L483-L484)

```diff
-       openMob(II) {
-         return new wI(this.current().openMob(II))
+       async persistEntryRepair(OO, DO) {
+         if (this.handle) {
+           for (const MO of Object.keys(OO)) MO in DO || await (0, GO.C)(this.handle, MO);
+           for (const [MO, TO] of Object.entries(DO)) OO[MO] !== TO && await (0, GO.S)(this.handle, MO, TO)
+         }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L486-L487` → after: `L1070-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1070-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1070-L1106) · [Before (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L486-L487)

```diff
-       openPet(II) {
-         return new wI(this.current().openPet(II))
+       async applyRemoteTreeToDisk(OO) {
+         if (!this.handle) return;
+         const DO = this.lastLobbySeen;
+         if (null === DO) return void(this.lastLobbySeen = {
+           ...OO
+         });
+         const MO = Object.keys(OO).filter((MO => DO[MO] !== OO[MO])),
+           TO = Object.keys(DO).filter((DO => !(DO in OO)));
+         if (0 !== MO.length || 0 !== TO.length) {
+           this.applying = !0;
+           try {
+             for (const DO of [...TO, ...MO]) try {
+               if (DO in OO) await (0, GO.S)(this.handle, DO, OO[DO]), this.lastSynced = {
+                 ...this.lastSynced,
+                 [DO]: OO[DO]
+               }, this.lastLobbySeen = {
+ ... (21 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L489-L490` → after: `L1108-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1108-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1108-L1117) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L489-L490)

```diff
-       openMobLineup(II) {
-         return new wI(this.current().openMobLineup(II))
+       async renameLobbyEntryIfSwitched(OO, DO) {
+         const MO = function(OO, DO) {
+           const MO = (0, RO.d)(OO),
+             TO = (0, RO.d)(DO);
+           return MO && TO && MO !== TO ? {
+             from: MO,
+             to: TO
+           } : null
+         }(OO, DO);
+         return !!MO && (this.bridge.renameFile(MO.from, MO.to), await this.bridge.waitForLobbyPath(MO.to, !0), !0)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L492-L493` → after: `L1119-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1119-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1119-L1287) · [Before (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L492-L493)

```diff
-       client() {
-         return this.current().client
+       async applyLocalTreeToLobby(OO) {
+         var DO;
+         const MO = this.bridge.getActivePath();
+         await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), OO);
+         const TO = this.bridge.getLobbyFiles(),
+           SO = MD(TO, OO),
+           HO = SD(SO.deletes, TO);
+         for (const aO of SO.creates)(0, rO.b)(aO) || (this.bridge.createFile(aO, {
+           focus: !1
+         }), await this.bridge.waitForLobbyPath(aO, !0));
+         for (const aO of HO)(0, rO.b)(aO) || (this.bridge.deleteFile(aO), await this.bridge.waitForLobbyPath(aO, !1));
+         if (!(0, RO.d)(this.bridge.getLobbyFiles()) && !(0, RO.d)(OO)) {
+           if (this.bridge.createFile(sO.d, {
+               focus: !1
+             }), await this.bridge.waitForLobbyPath(sO.d, !0), !this.handle) return;
+           await (0, GO.S)(this.handle, sO.d, ""), OO = {
+ ... (153 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L495-L496` → after: `L1289-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1289-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1289-L1477) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L495-L496)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       return (0, NO.jsxs)("div", {
+         className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
+         children: [(0, NO.jsx)(OD.b, {
+           children: IO ? "New schematic" : LO ? "Rename schematic" : "Schematic"
+         }), ZO && (0, NO.jsx)("div", {
+           className: "InputGenericPopupError SmallTextLight",
+           role: "alert",
+           children: ZO
+         }), !uO && !ZO && (0, NO.jsx)("div", {
+           className: "SmallTextLight",
+           children: "Loading schematic\u2026"
+         }), (0, NO.jsxs)("fieldset", {
+           disabled: YO,
+           children: [IO || LO ? (0, NO.jsxs)("label", {
+             className: "SchematicField",
+             children: [(0, NO.jsx)("span", {
+ ... (173 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L498-L499` → after: `L1479-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1479-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1479-L1573) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L498-L499)

```diff
-       openCharacter(II, JI) {
-         return new MI(this.current().openCharacter(II, JI))
+     }
+ 
+     function XD(OO) {
+       let {
+         length: DO,
+         worldCodeOtherFilesLength: MO
+       } = OO;
+       const {
+         t: TO,
+         selectedLanguage: SO
+       } = (0, KO.E)(), HO = void 0 !== MO, IO = HO ? (kO = MO, (uO = DO) >= (0, eO.G)(kO) ? "full" : uO + kO >= 48e4 ? "counter" : "none") : function(OO) {
+         return OO >= eO.f ? "full" : OO >= 3e4 ? "counter" : "none"
+       }(DO);
+       var uO, kO;
+       const aO = "full" === IO ? HO ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
+         QO = (0, KO.q)(SO.code, aO),
+ ... (79 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L502-L513` → after: `L1582-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1582-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1582-L1605) · [Before (L502-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L502-L513)

```diff
-     (0, mI.e)((() => uI.client()))
-   },
-   39196: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => pI.c,
-       c: () => EI,
-       g: () => pI.f
-     });
-     var pI = iI(39205);
-     class rI {
-       constructor(II) {
-         this.load = II, this.loaded = null, this.loading = null
+ 
+     function dD(OO) {
+       return "left" === OO || "right" === OO
+     }
+ 
+     function qD(OO, DO) {
+       return fD.find((MO => OO[MO].some((OO => OO.ids.includes(DO)))))
+     }
+ 
+     function hD(OO, DO) {
+       return OO[qD(OO, DO)].find((OO => OO.ids.includes(DO)))
+     }
+ 
+     function rD(OO, DO) {
+       return Object.fromEntries(fD.map((MO => [MO, OO[MO].map(DO).filter((OO => OO.ids.length > 0))])))
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L515-L518` → after: `L1607-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1607-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1607-L1861) · [Before (L515-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L515-L518)

```diff
-       run(II) {
-         return null !== this.loaded ? II(this.loaded) : (this.loading ??= this.load().then((II => (this.loaded = II, II)), (II => {
-           throw this.loading = null, II
-         })), this.loading.then(II))
+     }
+ 
+     function JD(OO, DO, MO) {
+       if ("join" in MO) return MO.join === DO ? OO : rD(OO, (OO => {
+         const TO = cD(OO, DO);
+         return TO.ids.includes(MO.join) ? {
+           ids: [...TO.ids, DO],
+           active: DO
+         } : TO
+       }));
+       const TO = rD(OO, (OO => cD(OO, DO)));
+       return TO[MO.dock].push(ND(DO)), TO
+     }
+ 
+     function BD(OO, DO) {
+       return hD(OO, DO).active === DO ? OO : rD(OO, (OO => OO.ids.includes(DO) ? {
+ ... (239 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L521-L523` → after: `L1864-L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1864-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1864-L1992) · [Before (L521-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L521-L523)

```diff
-     class mI {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new rI((() => Promise.all([iI.e(137), iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(365), iI.e(340), iI.e(339), iI.e(110), iI.e(253), iI.e(135), iI.e(325), iI.e(259), iI.e(167), iI.e(3 … [truncated]
+ 
+     function HM(OO, DO) {
+       const {
+         left: MO,
+         top: TO,
+         width: SO,
+         height: HO
+       } = OO;
+       return DO ? {
+         left: MO,
+         top: TO + HO / 2,
+         width: SO,
+         height: HO / 2
+       } : {
+         left: MO + SO / 2,
+         top: TO,
+ ... (113 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L525-L526` → after: `L1994-L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1994-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L1994-L2040) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L525-L526)

```diff
-       openMob(II) {
-         return this.mobScene.run((JI => JI.openMobPreview(II)))
+       for (const wO of HO) {
+         const OO = TO.groups[wO];
+         if (OO) {
+           const [DO, MO] = TM(OO);
+           gO.push({
+             key: `tab-${wO}`,
+             kind: "tab",
+             arrow: null,
+             x: DO,
+             y: MO,
+             place: {
+               join: wO
+             },
+             preview: OO,
+             keepsCodeRoom: !1
+           })
+ ... (31 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L528-L529` → after: `L2042-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L2042-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L2042-L2143) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L528-L529)

```diff
-       openPet(II) {
-         return this.mobScene.run((JI => JI.openPetPreview(II)))
+     };
+ 
+     function gM(OO) {
+       let {
+         drag: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, KO.E)(), {
+         main: TO,
+         guides: SO,
+         target: HO
+       } = DO, IO = OO => ({
+         left: OO.left - TO.left,
+         top: OO.top - TO.top,
+         width: OO.width,
+ ... (86 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L531-L532` → after: `L2145-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L2145-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L2145-L2244) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L531-L532)

```diff
-       openMobLineup(II) {
-         return this.mobScene.run((JI => JI.openMobLineupPreview(II)))
+     }
+ 
+     function pM(OO) {
+       var DO, MO;
+       const TO = XM(OO.querySelector(".CodeEditorCentreRow")),
+         SO = {
+           main: XM(OO),
+           centre: XM(OO.querySelector(".CodeEditorCentre")),
+           code: TO,
+           codeWidth: TO.width - (null !== (DO = null === (MO = OO.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === MO ? void 0 : MO.getBoundingClientRect().width) && void 0 !== DO ? DO : 0),
+           docks: {},
+           groups: {}
+         };
+       for (const HO of OO.querySelectorAll("[data-dock]")) SO.docks[HO.dataset.dock] = XM(HO);
+       for (const HO of OO.querySelectorAll("[data-group-front]")) SO.groups[HO.dataset.groupFront] = XM(HO);
+       return SO
+ ... (84 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L534-L535` → after: `L2246-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L2246-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L2246-L2259) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L534-L535)

```diff
-       openCharacter(II, JI) {
-         return this.characterScene.run((iI => iI.openCharacterPreview(II, JI)))
+     }
+ 
+     function CM() {
+       const OO = (0, eD.r)(yD.c),
+         [DO, MO] = (0, AD.t)(tD),
+         TO = OO ? lD : DO,
+         SO = FD(TO, lD) ? null : () => {
+           MO(lD)
+         };
+       return {
+         narrow: OO,
+         layout: TO,
+         setLayout: MO,
+         reset: SO
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L540` → after: `L2264-L2633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R2264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L2264-L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L2264-L2633) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L540)

```diff
-       return pI.f.openMobLineup(II)
+       const {
+         layout: DO
+       } = CM();
+       return function(OO, DO) {
+         const MO = mD(OO, DO);
+         return fD.flatMap((OO => MO[OO].map((OO => OO.active))))
+       }(DO, OO)
+     }
+ 
+     function KM(OO) {
+       let {
+         panels: DO,
+         worldExpanded: MO,
+         children: SO
+       } = OO;
+       const {
+ ... (354 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L542-L543` → after: `L2635-L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L2635-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/266.js#L2635-L7667) · [Before (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/266.js#L542-L543)

```diff
-     pI.f.setDefaultHost((() => new mI))
-   }
+     const lM = "winterGameJamPopupShown",
+       dM = ["welcome", "docsOverview", "aiHelperOverview"];
+ 
+     function qM(OO) {
+       let {
+         onExport: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, KO.E)(), SO = (0, TO.useRef)(null), HO = (0, TO.useRef)(DO);
+       HO.current = DO;
+       const IO = () => {
+         fM.g.setItem(lM, !0), SO.current = function(OO) {
+           let {
+             onPublish: DO
+           } = OO;
+ ... (5017 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (108 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4-L5541` → after: `L4-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L4-L46) · [Before (L4-L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L4-L5541)

```diff
-   38323: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(II, JI, iI) {
-               II.exports = iI(7588)
-             },
-             5036: function(II, JI, iI) {
-               iI(1719), iI(5677), iI(6394), iI(5334), iI(6969), iI(2021), iI(8328), iI(2129);
-               var pI = iI(1287);
-               II.exports = pI.Promise
-             },
-             2582: function(II, JI, iI) {
-               iI(1646), iI(6394), iI(2004), iI(462), iI(8407), iI(2429), iI(1172), iI(8288), iI(1274), iI(8201), iI(6626), iI(3211), iI(9952), iI(15), iI(9831), iI(7521), iI(2972), iI(6956), iI(5222), iI(2257);
-               var pI = iI(1287);
- ... (5522 more removed lines; see GitHub link above)
+   38433: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       getLatestPublishedUpdateLog: () => uO,
+       updateLogsData: () => IO
+     });
+     var TO = MO(173),
+       SO = MO(383);
+     const HO = "\xa0\xa0\xa0\xa0",
+       IO = [{
+         author: "Slushie",
+         date: new Date("2026-12-16T15:45:00Z"),
+         title: "SuperGem Gift Cards \ud83c\udf81",
+         description: "Give SuperGems to any Bloxd player with a gift card!\n\n\ud83c\udf81 Anyone can buy one at bloxd.io/gift-card, no account needed\n\u26a1 The code arrives in seconds\n\ud83d\udc8e Got a code? Redeem it from the Store",
+         image: "gift_cards.jpg",
+         onClickImage: {
+           type: "custom",
+ ... (27 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5543-L5654` → after: `L48-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L48-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L48-L86) · [Before (L5543-L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5543-L5654)

```diff
- 
-           function FI(II, iI, pI) {
-             var rI, mI = iI.show,
-               wI = void 0 === mI || mI,
-               MI = iI.position,
-               uI = void 0 === MI ? {
-                 x: 0,
-                 y: 0
-               } : MI,
-               xI = {
-                 hasMoved: !1,
-                 x: 0,
-                 y: 0,
-                 startX: 0,
-                 startY: 0,
-                 endX: 0,
- ... (96 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["Xander", "pegasys"],
+         date: new Date("2026-12-11T15:00:00Z"),
+         title: "Snowball Forts \u2744\ufe0f",
+         description: "Team Ice vs Team Snow! Freeze the other team with snowballs to push the line, build ice and snow walls and thaw your friends.\n\n\ud83c\udf81 Win 10 rounds before 4pm (UK time) on 26 December to earn the Christmas Trousers + Shoes\n\ud83c\udf84 They go with  … [truncated]
+         image: "snowball_forts_jolly_jim.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "snowballForts"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now",
+           action: {
+             type: "playGame",
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5656-L5746` → after: `L88-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L88-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L88-L104) · [Before (L5656-L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5656-L5746)

```diff
- 
-           function bI(II, iI, pI) {
-             var rI = iI.pluginId,
-               mI = void 0 === rI ? "" : rI,
-               gI = iI.fixedHeight,
-               wI = void 0 !== gI && gI,
-               MI = iI.actived,
-               uI = void 0 !== MI && MI,
-               xI = iI.content,
-               kI = void 0 === xI ? void 0 : xI,
-               eI = void 0,
-               PI = void 0;
-             return II.$$set = function(II) {
-               "pluginId" in II && pI(0, mI = II.pluginId), "fixedHeight" in II && pI(1, wI = II.fixedHeight), "actived" in II && pI(2, uI = II.actived), "content" in II && pI(4, kI = II.content)
-             }, II.$$.update = function() {
-               57 & II.$$.GV && PI !== mI && kI && eI && (pI(5, PI = mI), pI(3, eI.innerHTML = "", eI), (0, JI.HD)(kI) ? pI(3, eI.innerHTML = kI, eI) : (0, JI.kK)(kI) && eI.appendChild(kI))
- ... (75 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["Oliver", "Harry", "AnxietreeDev"],
+         date: new Date("2026-12-04T11:00:00Z"),
+         title: "Gifting leaderboard \ud83c\udf81",
+         image: "season_gifting_leaderboard_top10.jpg",
+         onClickImage: {
+           type: "custom",
+           id: "seasonGifting"
+         },
+         description: "Spend money or SuperGems on gifts for anyone this Christmas and climb the new gifting leaderboard!\n\n\ud83c\udf81 Unlock Holly at 2,000, the Nutcracker at 5,000 and the Spectral Reindeer at 10,000 SuperGems gifted\n\ud83c\udfc6 The top 10 gifters win the Gi … [truncated]
+         callToAction: {
+           color: "gold",
+           label: "View leaderboard",
+           action: {
+             type: "custom",
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5748-L5751` → after: `L106-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L106-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L106-L146) · [Before (L5748-L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5748-L5751)

```diff
- 
-           function aI(II, JI, iI) {
-             var pI = II.slice();
-             return pI[43] = JI[iI], pI[45] = iI, pI
+         }
+       }, {
+         author: "Slushie",
+         date: new Date("2026-12-02T15:00:00Z"),
+         title: "Achievements are here!\ud83c\udfc6",
+         description: "Earn achievements as you play games on Bloxd. Claim Block Pass XP for them depending on difficulty and display the cool icons on your profile! More achievements are coming soon, and there are secret achievements to unlock too. Can you get them all?",
+         image: "achievements.jpg"
+       }, {
+         author: ["pegasys", "AnxietreeDev", "Oliver"],
+         date: new Date("2026-12-02T14:00:00Z"),
+         title: "Win a Christmas Jumper \ud83c\udf84",
+         description: "Finish top 3 in 10 games of Secret Santa before 4pm (UK time) on 26 December to earn the Christmas Jumper!\n\n\ud83c\udf81 Find your giftee in the busy Christmas market and give them a present before your own Secret Santa finds you\n\ud83c\udfc6 Climb the ev … [truncated]
+         image: "christmas_jumper_event_top3.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "secretSanta"
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5753-L5756` → after: `L148-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L148-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L148-L164) · [Before (L5753-L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5753-L5756)

```diff
- 
-           function OI(II, JI, iI) {
-             var pI = II.slice();
-             return pI[39] = JI[iI][0], pI[40] = JI[iI][1], pI
+         }
+       }, {
+         author: ["ellie", "Harry"],
+         date: new Date("2026-11-27T16:00:00Z"),
+         title: "Greenville: The City Grows!",
+         description: "Greenville has been rebuilt from the ground up!\n\n\ud83d\uddfa\ufe0f Explore a completely new map with addresses and a minimap\n\u26cf\ufe0f Take jobs at the reworked Quarry, Farm, Lumber Mill, Market Street and Demolition Yard!\n\ud83d\ude97 Save up for yo … [truncated]
+         image: "greenville_v2.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "greenville"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5758-L5761` → after: `L166-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L166-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L166-L182) · [Before (L5758-L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5758-L5761)

```diff
- 
-           function YI(II, JI, iI) {
-             var pI = II.slice();
-             return pI[39] = JI[iI][0], pI[40] = JI[iI][1], pI
+         }
+       }, {
+         author: ["Oliver", "Harry"],
+         date: new Date("2026-11-17T16:00:00Z"),
+         title: "\u2728Characters are back in the Store!\u2728",
+         description: "Every character from the Y2K, Spring and Astro packs is back, and you can now buy each one on its own!\n\n\ud83d\udcbf Y2K: Alice, Roy, Ela and Tilly\n\ud83c\udf37 Spring: Hazel, Gnorman, Poppy and Daisy\n\ud83d\ude80 Astro: Zara, Nova, Rex and Vex\n\nAlread … [truncated]
+         image: "CosmeticPacks.jpg",
+         onClickImage: {
+           type: "openMenu",
+           menu: SO.s.COSMETIC_SHOP
+         },
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Store!",
+           action: {
+             type: "openMenu",
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5763-L5766` → after: `L184-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L184-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L184-L204) · [Before (L5763-L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5763-L5766)

```diff
- 
-           function RI(II, JI, iI) {
-             var pI = II.slice();
-             return pI[43] = JI[iI], pI[45] = iI, pI
+         }
+       }, {
+         author: ["pegasys", "Harry"],
+         date: new Date("2026-11-12T14:00:00Z"),
+         title: "Build a Factory 2: Nuclear Expansion \u2622\ufe0f",
+         description: "Power your Core into the Atomic tiers and build a Nuclear Reactor!\n\n Keep it cool with Cryo from the Coolant Mixer, smash particles in the Collider, catch Isotope comets and suit up in Nova gear with a Jetpack. Then head down to the Wilds and test an Atomi … [truncated]
+         image: "build_a_factory_2_nuclear.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "buildAFactory2"
+         },
+         mobileNotification: {
+           title: "Build a Factory 2: Nuclear Expansion \u2622\ufe0f",
+           body: "Build a Nuclear Reactor, fly with a Jetpack and test an Atomic Bomb!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5768-L5771` → after: `L206-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L206-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L206-L222) · [Before (L5768-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5768-L5771)

```diff
- 
-           function QI(II, JI, iI) {
-             var pI = II.slice();
-             return pI[39] = JI[iI][0], pI[40] = JI[iI][1], pI
+         }
+       }, {
+         author: "Tom",
+         date: new Date("2026-11-11T10:00:00Z"),
+         title: "New Shader Packs Page! \ud83c\udfa8",
+         description: "Players using WebGPU can browse and share shaders!",
+         image: "shader_packs.jpg",
+         onClickImage: {
+           type: "navigate",
+           to: "/shader-packs"
+         },
+         callToAction: {
+           color: "blue",
+           label: "shaderPackListing:browse",
+           action: {
+             type: "navigate",
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5773-L5793` → after: `L224-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L224-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L224-L244) · [Before (L5773-L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5773-L5793)

```diff
- 
-           function UI(II) {
-             var JI, iI, pI, rI, mI, gI = II[40].name + "";
- 
-             function wI() {
-               return II[25](II[40])
-             }
-             return {
-               c: function() {
-                 JI = (0, EI.bGB)("a"), iI = (0, EI.fLW)(gI), (0, EI.Ljt)(JI, "class", "vc-tab"), (0, EI.Ljt)(JI, "id", pI = "__vc_tab_" + II[40].id), (0, EI.VHj)(JI, "vc-actived", II[40].id === II[2])
-               },
-               m: function(II, pI) {
-                 (0, EI.$Tr)(II, JI, pI), (0, EI.R3I)(JI, iI), rI || (mI = (0, EI.oLt)(JI, "click", wI), rI = !0)
-               },
-               p: function(rI, mI) {
-                 II = rI, 8 & mI[0] && gI !== (gI = II[40].name + "") && (0, EI.rTO)(iI, gI), 8 & mI[0] && pI !== (pI = "__vc_tab_" + II[40].id) && (0, EI.Ljt)(JI, "id", pI), 12 & mI[0] && (0, EI.VHj)(JI, "vc-actived", II[40].id === II[2])
- ... (5 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["pegasys", "AnxietreeDev"],
+         date: new Date("2026-11-04T12:00:00Z"),
+         title: "New Lucky Bedwars Map: Snowdrift! \u2744\ufe0f",
+         description: "Battle across frozen islands and icy towers in Snowdrift - play now in Lucky Bedwars!",
+         image: "lucky_bedwars_snowdrift.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "luckyBedwars"
+         },
+         mobileNotification: {
+           title: "New Lucky Bedwars Map: Snowdrift! \u2744\ufe0f",
+           body: "Play the new Lucky Bedwars map - Snowdrift!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5795-L5811` → after: `L246-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L246-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L246-L262) · [Before (L5795-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5795-L5811)

```diff
- 
-           function lI(II) {
-             var JI, iI = II[40].hasTabPanel && UI(II);
-             return {
-               c: function() {
-                 iI && iI.c(), JI = (0, EI.cSb)()
-               },
-               m: function(II, pI) {
-                 iI && iI.m(II, pI), (0, EI.$Tr)(II, JI, pI)
-               },
-               p: function(II, pI) {
-                 II[40].hasTabPanel ? iI ? iI.p(II, pI) : ((iI = UI(II)).c(), iI.m(JI.parentNode, JI)) : iI && (iI.d(1), iI = null)
-               },
-               d: function(II) {
-                 iI && iI.d(II), II && (0, EI.ogt)(JI)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "ellie",
+         date: TO.h,
+         title: "Skyblock: Wild Infernos! \ud83d\udd25",
+         description: "A fire mage has vanished into the Wild Infernos, and Emberwatch Outpost needs your help!\n\n Climb the Tower of Doom, escape the Shuffling Crypt and earn the Magmaward, the only armour that survives the volcano. Finish Lorenzo's combat lessons in the Hub and … [truncated]
+         image: "skyblock_wild_infernos.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "skyblock"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Brave the Infernos",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5813-L5834` → after: `L264-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L264-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L264-L290) · [Before (L5813-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5813-L5834)

```diff
- 
-           function vI(II) {
-             var JI, iI, pI, rI, mI, gI = II[43].name + "";
- 
-             function wI() {
-               for (var JI, iI = arguments.length, pI = new Array(iI), rI = 0; rI < iI; rI++) pI[rI] = arguments[rI];
-               return (JI = II)[26].apply(JI, [II[40], II[45]].concat(pI))
-             }
-             return {
-               c: function() {
-                 JI = (0, EI.bGB)("i"), iI = (0, EI.fLW)(gI), (0, EI.Ljt)(JI, "class", pI = "vc-toptab vc-topbar-" + II[40].id + " " + II[43].className), (0, EI.VHj)(JI, "vc-toggle", II[40].id === II[2]), (0, EI.VHj)(JI, "vc-actived", II[43].actived)
-               },
-               m: function(II, pI) {
-                 (0, EI.$Tr)(II, JI, pI), (0, EI.R3I)(JI, iI), rI || (mI = (0, EI.oLt)(JI, "click", wI), rI = !0)
-               },
-               p: function(rI, mI) {
- ... (6 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["pegasys", "Oliver", "Xander"],
+         date: new Date("2026-10-28T12:00:00Z"),
+         title: "New Game: Trick or Treat \ud83c\udf83",
+         description: "Race around a haunted town grabbing glowing jack o'lanterns!\n\n Knock on doors for treats, throw tricks at your rivals, hunt down the Great Pumpkin and run from the crones. Whoever holds the most treats at midnight wins!\n\n The event has ended. Everyone wh … [truncated]
+         image: "trick_or_treat.jpg",
+         mobileNotification: {
+           title: "New Game: Trick or Treat \ud83c\udf83",
+           body: "Race a haunted town for treats and earn the new Halloween profile effect!"
+         }
+       }, {
+         author: ["januaryboy", "Oliver"],
+         date: new Date("2026-10-27T12:00:00Z"),
+         title: "New Texture Pack: January 16x16 \ud83c\udfa8",
+         description: "A brand new 16x16 texture pack by januaryboy, giving every block, crop and model a fresh, crisp look!\n\n Pick it in Settings > Texture Pack.",
+ ... (11 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5836-L5862` → after: `L292-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L292-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L292-L312) · [Before (L5836-L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5836-L5862)

```diff
- 
-           function zI(II) {
-             for (var JI, iI = II[40].topbarList, pI = [], rI = 0; rI < iI.length; rI += 1) pI[rI] = vI(RI(II, iI, rI));
-             return {
-               c: function() {
-                 for (var II = 0; II < pI.length; II += 1) pI[II].c();
-                 JI = (0, EI.cSb)()
-               },
-               m: function(II, iI) {
-                 for (var rI = 0; rI < pI.length; rI += 1) pI[rI].m(II, iI);
-                 (0, EI.$Tr)(II, JI, iI)
-               },
-               p: function(II, rI) {
-                 if (8204 & rI[0]) {
-                   var mI;
-                   for (iI = II[40].topbarList, mI = 0; mI < iI.length; mI += 1) {
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "pegasys",
+         date: new Date("2026-10-22T12:00:00Z"),
+         title: "New Game: Build a Factory 2 \ud83c\udfed",
+         description: "Your own floating island, your own factory!\n\n Mine ore in the Wilds below, automate it with machines and conveyor belts, and power up your Core to unlock new tech.",
+         image: "build_a_factory_2.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "buildAFactory2"
+         },
+         mobileNotification: {
+           title: "New Game: Build a Factory 2 \ud83c\udfed",
+           body: "Build machines on your own floating island and watch them work!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5864-L5908` → after: `L314-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L314-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L314-L325) · [Before (L5864-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5864-L5908)

```diff
- 
-           function BI(II) {
-             var JI, iI, pI, rI = GI;
- 
-             function mI(II) {
-               var JI;
-               return {
-                 props: {
-                   pluginId: II[40].id,
-                   fixedHeight: null == (JI = II[40].tabOptions) ? void 0 : JI.fixedHeight,
-                   actived: II[40].id === II[2],
-                   content: II[40].content
-                 }
-               }
-             }
-             return rI && (JI = new rI(mI(II))), {
- ... (29 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-10-21T13:00:00Z"),
+         title: "Skyblock Official Trailer",
+         description: "We have released the official trailer for Bloxd Skyblock!",
+         youtubeVideoId: "A2LktM6_YFM",
+         callToAction: {
+           color: "blue",
+           label: "Watch on YouTube",
+           action: {
+             type: "openUrl",
+             url: "https://www.youtube.com/watch?v=A2LktM6_YFM"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5910-L5931` → after: `L327-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L327-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L327-L343) · [Before (L5910-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5910-L5931)

```diff
- 
-           function IJ(II) {
-             var JI, iI, pI, rI, mI, gI = II[43].name + "";
- 
-             function wI() {
-               for (var JI, iI = arguments.length, pI = new Array(iI), rI = 0; rI < iI; rI++) pI[rI] = arguments[rI];
-               return (JI = II)[28].apply(JI, [II[40], II[45]].concat(pI))
-             }
-             return {
-               c: function() {
-                 JI = (0, EI.bGB)("i"), iI = (0, EI.fLW)(gI), (0, EI.Ljt)(JI, "class", pI = "vc-tool vc-tool-" + II[40].id), (0, EI.VHj)(JI, "vc-global-tool", II[43].global), (0, EI.VHj)(JI, "vc-toggle", II[40].id === II[2])
-               },
-               m: function(II, pI) {
-                 (0, EI.$Tr)(II, JI, pI), (0, EI.R3I)(JI, iI), rI || (mI = (0, EI.oLt)(JI, "click", wI), rI = !0)
-               },
-               p: function(rI, mI) {
- ... (6 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["Dirty Flea Sack", "ellie", "Harry"],
+         date: TO.e,
+         title: "Skyblock: Cragrock Mines! \u26cf\ufe0f",
+         description: "A meteor has struck Cragrock Mines, and the dwarves need your help!\n\n Ride a cannon over a lava lake, drive a gold-mining drill and earn the trust of the wary Elder Crag. Finish Ruby's mining lessons in the Hub and she'll show you the way.",
+         image: "skyblock_cragrock_mines.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "skyblock"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Explore the mines",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5933-L5959` → after: `L345-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L345-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L345-L379) · [Before (L5933-L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5933-L5959)

```diff
- 
-           function JJ(II) {
-             for (var JI, iI = II[40].toolbarList, pI = [], rI = 0; rI < iI.length; rI += 1) pI[rI] = IJ(aI(II, iI, rI));
-             return {
-               c: function() {
-                 for (var II = 0; II < pI.length; II += 1) pI[II].c();
-                 JI = (0, EI.cSb)()
-               },
-               m: function(II, iI) {
-                 for (var rI = 0; rI < pI.length; rI += 1) pI[rI].m(II, iI);
-                 (0, EI.$Tr)(II, JI, iI)
-               },
-               p: function(II, rI) {
-                 if (16396 & rI[0]) {
-                   var mI;
-                   for (iI = II[40].toolbarList, mI = 0; mI < iI.length; mI += 1) {
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "Oliver",
+         date: new Date("2026-10-14T12:00:00Z"),
+         title: "Invite Your Friends! \ud83d\udce8",
+         description: "Invite a friend to your game or party from their profile, and they'll get a notification to join you.\n\n Missed one? Your invites wait in the Social menu until they expire.",
+         callToAction: {
+           color: "blue",
+           label: "Open Social",
+           action: {
+             type: "openMenu",
+             menu: SO.s.SOCIAL
+           }
+         },
+         showPopupOnLoad: !1
+       }, {
+ ... (19 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L5961-L6079` → after: `L381-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L381-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L381-L401) · [Before (L5961-L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L5961-L6079)

```diff
- 
-           function iJ(II) {
-             var JI, iI, pI, rI, mI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI, XI, HI, qI, hI, ZI, KI;
- 
-             function yI(JI) {
-               II[23](JI)
-             }
- 
-             function cI(JI) {
-               II[24](JI)
-             }
-             var nI = {};
-             void 0 !== II[0] && (nI.show = II[0]), void 0 !== II[1] && (nI.position = II[1]), iI = new AI({
-               props: nI
-             }), EI.VnY.push((function() {
-               return (0, EI.akz)(iI, "show", yI)
- ... (103 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "pegasys",
+         date: new Date("2026-10-09T12:00:00Z"),
+         title: "Lucky Bedwars: New Armour & Weapons! \u2694\ufe0f",
+         description: "Open Super Armour and Super Weapon lucky blocks to loot powerful new gear sets, each with its own special ability:\n \u2022 Spectral Armour - stand still to turn invisible.\n \u2022 Astral Armour - jump higher.\n \u2022 Magmasteel Weapons - set the ground un … [truncated]
+         image: "lucky_bedwars_gear_sets.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "luckyBedwars"
+         },
+         mobileNotification: {
+           title: "Lucky Bedwars: New Armour & Weapons! \u2694\ufe0f",
+           body: "Loot new armour and weapon sets with special abilities - turn invisible, set enemies on fire and more!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6081-L6451` → after: `L403-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L403-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L403-L419) · [Before (L6081-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6081-L6451)

```diff
- 
-           function pJ(II, iI, pI) {
-             var rI, mI, wI = iI.theme,
-               MI = void 0 === wI ? "" : wI,
-               uI = iI.disableScrolling,
-               xI = void 0 !== uI && uI,
-               kI = iI.show,
-               eI = void 0 !== kI && kI,
-               PI = iI.showSwitchButton,
-               DI = void 0 === PI || PI,
-               LI = iI.switchButtonPosition,
-               XI = void 0 === LI ? {
-                 x: 0,
-                 y: 0
-               } : LI,
-               HI = iI.activedPluginId,
- ... (355 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["Dirty Flea Sack", "ellie", "Harry", "AnxietreeDev"],
+         date: new Date("2026-10-07T08:00:00Z"),
+         title: "New Game: Skyblock!",
+         description: "Your Skyblock adventure begins! Complete quests, explore new islands and conquer dungeons in our new questing RPG!",
+         image: "skyblock_thumbnail_large.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "skyblock"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Start your adventure",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6453-L6547` → after: `L421-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L421-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L421-L441) · [Before (L6453-L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6453-L6547)

```diff
- 
-           function kJ(II, iI, pI) {
-             var rI = iI.content,
-               mI = void 0 === rI ? "" : rI,
-               EI = iI.handler,
-               gI = void 0 === EI ? void 0 : EI,
-               wI = {
-                 target: document.documentElement
-               },
-               MI = !1;
-             return II.$$set = function(II) {
-               "content" in II && pI(2, mI = II.content), "handler" in II && pI(3, gI = II.handler)
-             }, [MI, function(II) {
-               (function(II, JI) {
-                 var iI = (void 0 === JI ? {} : JI).target,
-                   pI = void 0 === iI ? document.body : iI,
- ... (79 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "AnxietreeDev",
+         date: new Date("2026-10-02T12:00:00Z"),
+         title: "New Lucky Bedwars Map: Turtles! \ud83d\udc22",
+         description: "Turtles have come to the table to serve up chaos - play now in Lucky Bedwars!",
+         image: "lucky_bedwars_turtles.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "luckyBedwars"
+         },
+         mobileNotification: {
+           title: "New Lucky Bedwars Map: Turtles! \ud83d\udc22",
+           body: "Play the new Lucky Bedwars map - Turtles!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6549-L6568` → after: `L443-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L443-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L443-L463) · [Before (L6549-L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6549-L6568)

```diff
- 
-           function KJ(II) {
-             var JI, iI, pI, rI, mI = void 0 !== II[1] && ZJ(II);
-             return {
-               c: function() {
-                 mI && mI.c(), JI = (0, EI.DhX)(), iI = (0, EI.bGB)("i"), pI = (0, EI.fLW)(II[3]), (0, EI.Ljt)(iI, "class", rI = "vc-log-val vc-log-val-" + II[4]), (0, EI.Ljt)(iI, "style", II[0]), (0, EI.VHj)(iI, "vc-log-val-haskey", void 0 !== II[1])
-               },
-               m: function(II, rI) {
-                 mI && mI.m(II, rI), (0, EI.$Tr)(II, JI, rI), (0, EI.$Tr)(II, iI, rI), (0, EI.R3I)(iI, pI)
-               },
-               p: function(II, gI) {
-                 var wI = gI[0];
-                 void 0 !== II[1] ? mI ? mI.p(II, wI) : ((mI = ZJ(II)).c(), mI.m(JI.parentNode, JI)) : mI && (mI.d(1), mI = null), 8 & wI && (0, EI.rTO)(pI, II[3]), 16 & wI && rI !== (rI = "vc-log-val vc-log-val-" + II[4]) && (0, EI.Ljt)(iI, "class", rI), 1 & wI && (0, EI.Ljt)(iI, … [truncated]
-               },
-               i: EI.ZTd,
-               o: EI.ZTd,
- ... (4 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "pegasys",
+         date: new Date("2026-09-30T12:00:00Z"),
+         title: "New Game: Lucky Bedwars \ud83c\udf40",
+         description: "Open lucky blocks, upgrade your gear and break enemy beds.\nLast team standing wins!",
+         image: "lucky_bedwars.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "luckyBedwars"
+         },
+         mobileNotification: {
+           title: "New Game: Lucky Bedwars \ud83c\udf40",
+           body: "Open lucky blocks, upgrade your gear and break enemy beds. Last team standing wins!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6570-L6663` → after: `L465-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L465-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L465-L483) · [Before (L6570-L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6570-L6663)

```diff
- 
-           function yJ(II, JI, iI) {
-             var pI = JI.origData,
-               rI = JI.style,
-               mI = void 0 === rI ? "" : rI,
-               EI = JI.dataKey,
-               wI = void 0 === EI ? void 0 : EI,
-               MI = JI.keyType,
-               uI = void 0 === MI ? "" : MI,
-               xI = "",
-               kI = "",
-               eI = !1;
-             return (0, gI.H3)((function() {
-               hJ.use()
-             })), (0, gI.ev)((function() {
-               hJ.unuse()
- ... (78 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "Slushie",
+         date: new Date("2026-09-29T12:00:00Z"),
+         title: "Stairs!!!",
+         description: "At long last, stairs are finally here!\nThey have collision, just like stairs should do!\nDid you know, slabs also have half-block collision?\nUse them in your builds!",
+         image: "stairs.jpg"
+       }, {
+         author: ["JBL", "AnxietreeDev"],
+         date: new Date("2026-09-24T16:00:00Z"),
+         title: "New Game: Horror Hotel",
+         description: "An infinite series of rooms?\n Check out the new game, but beware... you might not be the only one checking in at the Horror Hotel",
+         image: "horror_hotel.jpg",
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6665-L6668` → after: `L485-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L485-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L485-L500) · [Before (L6665-L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6665-L6668)

```diff
- 
-           function GJ(II, JI, iI) {
-             var pI = II.slice();
-             return pI[19] = JI[iI], pI
+         }
+       }, {
+         date: new Date("2026-09-23T12:00:00Z"),
+         title: "Parkour Place!",
+         description: "Discover a hand-picked collection of parkour games in Parkour Place!",
+         image: "parkour_place.jpg",
+         onClickImage: {
+           type: "navigate",
+           to: "/place/parkourPlace"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Go to Parkour Place",
+           action: {
+             type: "navigate",
+             to: "/place/parkourPlace"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6670-L6673` → after: `L502-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L502-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L502-L514) · [Before (L6670-L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6670-L6673)

```diff
- 
-           function jJ(II, JI, iI) {
-             var pI = II.slice();
-             return pI[19] = JI[iI], pI[21] = iI, pI
+         }
+       }, {
+         date: new Date("2026-09-22T12:00:00Z"),
+         title: "Oasis Biome",
+         image: "oasis_biome.jpg",
+         author: "Slushie",
+         description: "Discover a new oasis biome in Sandbox, with big palm trees, and lakes surrounded by lush grass!\n \u2022 Hop across lily pads that you can stand on!\n \u2022 Tame and saddle a camel, then bring a friend along for the ride! Two people can ride on a camel.\n \ … [truncated]
+         callToAction: {
+           color: "blue",
+           label: "Explore Survival",
+           action: {
+             type: "playGame",
+             game: "classic_survival"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6675-L6746` → after: `L516-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L516-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L516-L532) · [Before (L6675-L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6675-L6746)

```diff
- 
-           function oJ(II) {
-             for (var JI, iI, pI, rI, mI, gI, wI, MI = [], uI = new Map, xI = [], kI = new Map, eI = [], PI = new Map, DI = II[7], LI = function(II) {
-                 return II[19]
-               }, XI = 0; XI < DI.length; XI += 1) {
-               var HI = jJ(II, DI, XI),
-                 qI = LI(HI);
-               uI.set(qI, MI[XI] = sJ(qI, HI))
-             }
-             for (var hI = II[11] < II[7].length && tJ(II), ZI = II[9], KI = function(II) {
-                 return II[19]
-               }, yI = 0; yI < ZI.length; yI += 1) {
-               var cI = GJ(II, ZI, yI),
-                 nI = KI(cI);
-               kI.set(nI, xI[yI] = SJ(nI, cI))
-             }
- ... (56 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-09-18T12:00:00Z"),
+         title: "New Bedwars Map: Pine! \ud83c\udf32",
+         description: "Play now in Solos and Duos",
+         image: "bedwars_pine.jpg",
+         author: "Harry",
+         mobileNotification: {
+           title: "New Bedwars Map: Pine! \ud83c\udf32",
+           body: "Play the new Bedwars map - Pine!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6748-L6778` → after: `L534-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L534-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L534-L550) · [Before (L6748-L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6748-L6778)

```diff
- 
-           function fJ(II) {
-             var JI, iI;
-             return JI = new QJ({
-               props: {
-                 origData: II[16](II[19]),
-                 dataKey: II[19],
-                 keyPath: II[3] + "." + II[19],
-                 toggle: II[0]
-               }
-             }), {
-               c: function() {
-                 (0, EI.YCL)(JI.$$.fragment)
-               },
-               m: function(II, pI) {
-                 (0, EI.yef)(JI, II, pI), iI = !0
- ... (15 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-09-10T12:00:00Z"),
+         title: "New Bedwars Map: Blossom! \ud83c\udf38",
+         description: "Redesigned, revamped and rebalanced! Back from its brief spotlight as a permanent addition - play now in Squads and Trios!",
+         image: "bedwars_blossom.jpg",
+         author: "AnxietreeDev",
+         mobileNotification: {
+           title: "New Bedwars Map: Blossom! \ud83c\udf38",
+           body: "Redesigned, revamped and rebalanced - play the new Bedwars map, Blossom!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6780-L6806` → after: `L552-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L552-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L552-L564) · [Before (L6780-L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6780-L6806)

```diff
- 
-           function sJ(II, JI) {
-             var iI, pI, rI, mI = JI[21] < JI[11] && fJ(JI);
-             return {
-               key: II,
-               first: null,
-               c: function() {
-                 iI = (0, EI.cSb)(), mI && mI.c(), pI = (0, EI.cSb)(), this.first = iI
-               },
-               m: function(II, JI) {
-                 (0, EI.$Tr)(II, iI, JI), mI && mI.m(II, JI), (0, EI.$Tr)(II, pI, JI), rI = !0
-               },
-               p: function(II, iI) {
-                 (JI = II)[21] < JI[11] ? mI ? (mI.p(JI, iI), 2176 & iI && (0, EI.Ui)(mI, 1)) : ((mI = fJ(JI)).c(), (0, EI.Ui)(mI, 1), mI.m(pI.parentNode, pI)) : mI && ((0, EI.dvw)(), (0, EI.etI)(mI, 1, 1, (function() {
-                   mI = null
-                 })), (0, EI.gbL)())
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-09-09T12:00:00Z"),
+         title: "Featured Game: The Dark!",
+         description: "We are featuring The Dark as a really cool custom game we like! Play it to see what all the hype is about!",
+         image: "the_dark.jpg",
+         author: "Harry",
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+             game: "classic_playerSchematic|BJF_uwRKR8FMGAS5xRGy6"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6808-L6824` → after: `L566-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L566-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L566-L582) · [Before (L6808-L6824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6808-L6824)

```diff
- 
-           function tJ(II) {
-             var JI, iI, pI, rI, mI = II[14](II[7].length - II[11]) + "";
-             return {
-               c: function() {
-                 JI = (0, EI.bGB)("div"), iI = (0, EI.fLW)(mI), (0, EI.Ljt)(JI, "class", "vc-log-tree-loadmore")
-               },
-               m: function(mI, gI) {
-                 (0, EI.$Tr)(mI, JI, gI), (0, EI.R3I)(JI, iI), pI || (rI = (0, EI.oLt)(JI, "click", II[17]), pI = !0)
-               },
-               p: function(II, JI) {
-                 2176 & JI && mI !== (mI = II[14](II[7].length - II[11]) + "") && (0, EI.rTO)(iI, mI)
-               },
-               d: function(II) {
-                 II && (0, EI.ogt)(JI), pI = !1, rI()
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-09-04T12:00:00Z"),
+         title: "Bedwars Arena Collapse! \ud83d\udd25",
+         description: "No more late game stalling - towards the end of the match the arena will now start collapsing from the edges inwards until only the void is left.\n \u2022 Beds, generators and shops caught by the collapse are destroyed\n \u2022 Watch the countdown and stay i … [truncated]
+         image: "bedwars_arena_collapse.jpg",
+         author: "pegasys",
+         mobileNotification: {
+           title: "Bedwars Arena Collapse! \ud83d\udd25",
+           body: "Late game, the arena now collapses from the edges - no more stalling!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6826-L6860` → after: `L584-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L584-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L584-L600) · [Before (L6826-L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6826-L6860)

```diff
- 
-           function SJ(II, JI) {
-             var iI, pI, rI;
-             return pI = new QJ({
-               props: {
-                 origData: JI[16](JI[19]),
-                 dataKey: String(JI[19]),
-                 keyType: "symbol",
-                 keyPath: JI[3] + "[" + String(JI[19]) + "]",
-                 toggle: JI[0]
-               }
-             }), {
-               key: II,
-               first: null,
-               c: function() {
-                 iI = (0, EI.cSb)(), (0, EI.YCL)(pI.$$.fragment), this.first = iI
- ... (19 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-08-27T12:00:00Z"),
+         title: "New Bedwars Map: Enchanted! \u2728",
+         description: "Play now in Squads and Trios",
+         image: "bedwars_enchanted.jpg",
+         author: "Harry",
+         mobileNotification: {
+           title: "New Bedwars Map: Enchanted! \u2728",
+           body: "Play the new Bedwars map - Enchanted!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6862-L6893` → after: `L602-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L602-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L602-L618) · [Before (L6862-L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6862-L6893)

```diff
- 
-           function TJ(II) {
-             var JI, iI;
-             return JI = new QJ({
-               props: {
-                 origData: II[16](II[19]),
-                 dataKey: II[19],
-                 keyType: "private",
-                 keyPath: II[3] + "." + II[19],
-                 toggle: II[0]
-               }
-             }), {
-               c: function() {
-                 (0, EI.YCL)(JI.$$.fragment)
-               },
-               m: function(II, pI) {
- ... (16 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-08-21T12:00:00Z"),
+         title: "Bedwars Mutations! \ud83e\uddec",
+         description: "Four new Bedwars mutations, picked on the map vote:\n \u2022 Treasure Guardians - Guardians protect the Diamond and Moonstone generators.\n \u2022 Weapon Roulette - every respawn rolls you a new random weapon.\n \u2022 Specialists - your chosen role grants r … [truncated]
+         image: "bedwars_mutations.jpg",
+         author: "pegasys",
+         mobileNotification: {
+           title: "Bedwars Mutations! \ud83e\uddec",
+           body: "Four new mutations - Guardians, random weapons, role perks and faster ores!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6895-L6921` → after: `L620-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L620-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L620-L632) · [Before (L6895-L6921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6895-L6921)

```diff
- 
-           function dJ(II, JI) {
-             var iI, pI, rI, mI = JI[21] < JI[12] && TJ(JI);
-             return {
-               key: II,
-               first: null,
-               c: function() {
-                 iI = (0, EI.cSb)(), mI && mI.c(), pI = (0, EI.cSb)(), this.first = iI
-               },
-               m: function(II, JI) {
-                 (0, EI.$Tr)(II, iI, JI), mI && mI.m(II, JI), (0, EI.$Tr)(II, pI, JI), rI = !0
-               },
-               p: function(II, iI) {
-                 (JI = II)[21] < JI[12] ? mI ? (mI.p(JI, iI), 4352 & iI && (0, EI.Ui)(mI, 1)) : ((mI = TJ(JI)).c(), (0, EI.Ui)(mI, 1), mI.m(pI.parentNode, pI)) : mI && ((0, EI.dvw)(), (0, EI.etI)(mI, 1, 1, (function() {
-                   mI = null
-                 })), (0, EI.gbL)())
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-08-14T12:00:00Z"),
+         title: "Miner's Delight! \u26cf\ufe0f \n Bedwars",
+         description: "A new Bedwars mutation!\n\n Ores respawn twice as fast, and have a 50% chance of dropping double.\n\n Look for it on the map vote.",
+         image: "bedwars_miners_delight.png",
+         author: "pegasys",
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+             game: "bedwars_4v4v4v4"
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6923-L6939` → after: `L634-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L634-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L634-L645) · [Before (L6923-L6939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6923-L6939)

```diff
- 
-           function aJ(II) {
-             var JI, iI, pI, rI, mI = II[14](II[8].length - II[12]) + "";
-             return {
-               c: function() {
-                 JI = (0, EI.bGB)("div"), iI = (0, EI.fLW)(mI), (0, EI.Ljt)(JI, "class", "vc-log-tree-loadmore")
-               },
-               m: function(mI, gI) {
-                 (0, EI.$Tr)(mI, JI, gI), (0, EI.R3I)(JI, iI), pI || (rI = (0, EI.oLt)(JI, "click", II[18]), pI = !0)
-               },
-               p: function(II, JI) {
-                 4352 & JI && mI !== (mI = II[14](II[8].length - II[12]) + "") && (0, EI.rTO)(iI, mI)
-               },
-               d: function(II) {
-                 II && (0, EI.ogt)(JI), pI = !1, rI()
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-08-11T12:00:00Z"),
+         title: "Bloxd Mobile Trailer",
+         description: "We have released the mobile trailer for Bloxd!",
+         youtubeVideoId: "icITize2H3g",
+         callToAction: {
+           color: "blue",
+           label: "Watch on YouTube",
+           action: {
+             type: "openUrl",
+             url: "https://www.youtube.com/shorts/icITize2H3g"
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6941-L6972` → after: `L647-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L647-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L647-L658) · [Before (L6941-L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6941-L6972)

```diff
- 
-           function OJ(II) {
-             var JI, iI;
-             return JI = new QJ({
-               props: {
-                 origData: II[16]("__proto__"),
-                 dataKey: "__proto__",
-                 keyType: "private",
-                 keyPath: II[3] + ".__proto__",
-                 toggle: II[0]
-               }
-             }), {
-               c: function() {
-                 (0, EI.YCL)(JI.$$.fragment)
-               },
-               m: function(II, pI) {
- ... (16 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-28T12:00:00Z"),
+         title: "Bloxd Official Trailer",
+         description: "We have released the official trailer for Bloxd!",
+         youtubeVideoId: "2N4m-PXYZqM",
+         callToAction: {
+           color: "blue",
+           label: "Watch on YouTube",
+           action: {
+             type: "openUrl",
+             url: "https://www.youtube.com/watch?v=2N4m-PXYZqM"
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6974-L7008` → after: `L660-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L660-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L660-L676) · [Before (L6974-L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L6974-L7008)

```diff
- 
-           function YJ(II) {
-             var JI, iI, pI, rI, mI, gI, wI;
-             pI = new nJ({
-               props: {
-                 origData: II[1],
-                 dataKey: II[2],
-                 keyType: II[4]
-               }
-             });
-             var MI = II[6] && II[5] && oJ(II);
-             return {
-               c: function() {
-                 JI = (0, EI.bGB)("div"), iI = (0, EI.bGB)("div"), (0, EI.YCL)(pI.$$.fragment), rI = (0, EI.DhX)(), MI && MI.c(), (0, EI.Ljt)(iI, "class", "vc-log-tree-node"), (0, EI.Ljt)(JI, "class", "vc-log-tree"), (0, EI.Ljt)(JI, "data-keypath", II[3]), (0, EI.VHj)(JI, "vc-togg … [truncated]
-               },
-               m: function(uI, xI) {
- ... (19 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-21T13:00:00Z"),
+         title: "Frontline - Missile Silo! \ud83d\ude80",
+         image: "missile_silo_map.jpg",
+         description: "The front has a second battlefield - a hidden mountain missile facility!\n \u2022 Maps now rotate every round: Shipment and Missile Silo back to back\n \u2022 Play with your friends in parties or solo\n \u2022 Earn brand new kits, like the Demon Ripper and W … [truncated]
+         author: ["Harry", "ellie"],
+         mobileNotification: {
+           title: "The new Missile Silo map for Frontline is here!",
+           body: "Fight it out on a brand new map!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Storm the frontline!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L7010-L7132` → after: `L678-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L678-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L678-L694) · [Before (L7010-L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L7010-L7132)

```diff
- 
-           function RJ(II, iI, pI) {
-             var rI, mI, EI, wI = iI.origData,
-               MI = iI.dataKey,
-               uI = void 0 === MI ? void 0 : MI,
-               xI = iI.keyPath,
-               kI = void 0 === xI ? "" : xI,
-               eI = iI.keyType,
-               PI = void 0 === eI ? "" : eI,
-               DI = iI.toggle,
-               LI = void 0 === DI ? {} : DI,
-               XI = !1,
-               HI = !1,
-               qI = !1,
-               hI = 50,
-               ZI = 50;
- ... (107 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-20T13:00:00Z"),
+         title: "Slimes and Night are in Survival! \ud83c\udf19",
+         image: "day_night_slime.jpg",
+         description: "Will tamed slimes help you survive the night?\n \u2022 Day & Night is now enabled by default in survival\n \u2022 New rare slime mobs with bright slime trails\n \u2022 New mob settings for custom game devs",
+         author: ["Harry", "Tom"],
+         mobileNotification: {
+           title: "Slimes and Day & Night in Survival!",
+           body: "Survival is bigger than ever!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L7134-L7137` → after: `L696-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L696-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L696-L712) · [Before (L7134-L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L7134-L7137)

```diff
- 
-           function ri(II, JI, iI) {
-             var pI = II.slice();
-             return pI[12] = JI[iI], pI
+         }
+       }, {
+         date: new Date("2026-07-15T09:00:00Z"),
+         title: "Containment Breach - New Anomalies! \ud83e\uddea",
+         image: "containmentBreachBroodfather.jpg",
+         description: 'Two new anomalies just breached containment:\n \u2022 ANOM-0808 "Broodfather" \ud83e\udddf - spawns zombies faster than you can kill them, and the corpses explode. Don\'t stand near the bodies!\n \u2022 ANOM-1033 "Deadlock" \ud83d\udca3 - the room is rigged  … [truncated]
+         author: "ellie",
+         mobileNotification: {
+           title: "Containment Breach update \ud83e\uddea",
+           body: "Face the Broodfather & Deadlock, and build your perfect loadout!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Fight the new anomalies!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L7139-L7181` → after: `L714-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L714-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/267.js#L714-L730) · [Before (L7139-L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/267.js#L7139-L7181)

```diff
- 
-           function mi(II) {
-             for (var JI, iI, pI, rI, mI, gI, wI, MI, uI, xI, kI, eI, PI, DI = [], LI = new Map, XI = II[0].groupLevel && Ei(II), HI = II[2] > 0 && wi(), qI = II[1] && Mi(II), hI = II[0].repeated && ui(II), ZI = II[0].data, KI = function(II) {
-                 return II[11]
-               }, yI = 0; yI < ZI.length; yI += 1) {
-               var cI = ii(II, ZI, yI),
-                 nI = KI(cI);
-               LI.set(nI, DI[yI] = ei(nI, cI))
-             }
-             return uI = new PJ({
-               props: {
-                 handler: II[6]
-               }
-             }), {
-               c: function() {
-                 JI = (0, EI.bGB)("div"), XI && XI.c(), iI = (0, EI.DhX)(), HI && HI.c(), pI = (0, EI.DhX)(), qI && qI.c(), rI = (0, EI.DhX)(), hI && hI.c(), mI = (0, EI.DhX)(), gI = (0, EI.bGB)("div");
- ... (27 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-08T09:00:00Z"),
+         title: "Bedwars ranked 1v1 and new 4v4 map",
+         image: "4v4_interchange.jpg",
+         description: "New ranked Bedwars mode for 1v1! \u2694\ufe0f\nSmaller map and faster pace, no teammates to blame now.\n\nAnd try out the new 4v4 map, Interchange! \ud83d\ude97\n\nAlso includes quality of life changes:\n \u2022 Win streak system\n \u2022 MVP system\n \u2022 … [truncated]
+         author: ["Harry", "jasninus", "pixelbaker"],
+         mobileNotification: {
+           title: "Play 1v1 Bedwars now!",
+           body: "Also try out new 4v4 Map: Interchange! \u2694\ufe0f"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play 1v1 now!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```
