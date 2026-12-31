# Changed — Bundle Modifications Report (Part 056 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `56 / 100` (**393** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 055](part-055.md) · [Part 057 →](part-057.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (332 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2)

#### 194. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2721-L2726` → after: `L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2790) · [Before (L2721-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2721-L2726)

```diff
-             !ED.following && function(DD, ED) {
-               return Math.abs(DD) > 8 && Math.abs(DD) > Math.abs(ED)
-             }(aD, DD.clientY - ED.y) && (ED.following = !0, ED.direction = aD < 0 ? "Forward" : "Back", DD.currentTarget.setPointerCapture(DD.pointerId)), null !== ED.direction && (ED.speed.add(DD.clientX, DD.timeStamp), rc(nD.current[ED.direction], function(DD, ED, aD, cD) {
-               const mD = aD * Nc("Forward" === DD ? 0 : cD) + ED;
-               return Ga.c.clamp(Gc(mD / aD), 0, cD)
-             }(ED.direction, VD(ED, ED.direction, aD), ED.width, ID)))
+             !pU.following && kE(aU, UU.clientY - pU.y) && (pU.following = !0, pU.direction = aU < 0 ? "Forward" : "Back", UU.currentTarget.setPointerCapture(UU.pointerId)), null !== pU.direction && (pU.speed.add(UU.clientX, UU.timeStamp), dc(sU.current[pU.direction], Uc(pU.direct … [truncated]
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2736-L2744` → after: `L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2800) · [Before (L2736-L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2736-L2744)

```diff
-         };
-       return {
-         first: uD,
-         step: sD,
-         canGoBack: yD,
-         canGoForward: SD,
-         turnPage: jD,
-         leaves: nD,
-         pagesHandlers: bD
+         }
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2760` → after: `L2816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2816) · [Before (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2760)

```diff
-       } = (0, ID.H)(), vD = (0, nD.i)(qD, ED.getPages()), sD = (0, nD.i)(SE, aD.getGuide()), uD = vD.find((DD => DD.active)), SD = (CD = sD, FD = void 0 === uD ? null : uD.id, "active" === CD[0] && null === FD);
+       } = (0, DU.J)(), HU = (0, sU.e)(YU, pU.getPages()), hU = (0, sU.e)(Cp, aU.getGuide()), vU = HU.find((UU => UU.active)), nU = (MU = hU, KU = void 0 === vU ? null : vU.id, "active" === MU[0] && null === KU);
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2762` → after: `L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2818) · [Before (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2762)

```diff
-       const jD = (0, Cc.k)(Bc),
+       const VU = (0, NE.m)(sc),
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2771-L2774` → after: `L2827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2827) · [Before (L2771-L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2771-L2774)

```diff
-         } = qc(vD.length, jD, (() => function(DD) {
-           const ED = DD.findIndex((DD => DD.active));
-           return -1 !== ED ? ED : Math.max(0, DD.findIndex((DD => "open" === DD.state)))
-         }(vD)));
+         } = Hc(HU.length, VU, (() => uU(HU)));
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2788-L2789` → after: `L2841-L2842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2841-L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2841-L2842) · [Before (L2788-L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2788-L2789)

```diff
-       return (0, JD.jsx)(Sc.c, {
-         close: TD.r,
+       return (0, LU.jsx)(YE.e, {
+         close: dU.p,
```

#### 200. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2800` → after: `L2853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2853) · [Before (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2800)

```diff
-           children: [(0, JD.jsx)(yc.l, {
+           children: [(0, LU.jsx)(uE.f, {
```

#### 201. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2802` → after: `L2855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2855) · [Before (L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2802)

```diff
-             onClick: TD.r
+             onClick: dU.p
```

#### 202. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2848-L2852` → after: `L2901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2901) · [Before (L2848-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2848-L2852)

```diff
-       } = ED, sD = [ED.dir[0] / kD, ED.dir[1] / kD, ED.dir[2] / kD], ID = null === nD ? vD : Math.min(vD, function(DD, ED, aD) {
-         const cD = Xc(DD, ED, aD);
-         if (cD !== 1 / 0) return cD;
-         return (aD[0] + .5 - DD[0]) * ED[0] + (aD[1] + .5 - DD[1]) * ED[1] + (aD[2] + .5 - DD[2]) * ED[2]
-       }(TD, sD, nD) + .75);
+       } = pU, hU = [pU.dir[0] / XU, pU.dir[1] / XU, pU.dir[2] / XU], DU = null === sU ? HU : Math.min(HU, vc(dU, hU, sU) + .75);
```

#### 203. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2858` → after: `L2907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2907) · [Before (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2858)

```diff
-           kD = mD(CD) ? vD : ID;
+           XU = cU(MU) ? HU : DU;
```

#### 204. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2883` → after: `L2937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2937) · [Before (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2883)

```diff
-       return cD <= mD ? cD : 1 / 0
+       return EU <= cU ? EU : 1 / 0
```

#### 205. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2885-L2887` → after: `L2939-L2941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2939-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2939-L2941) · [Before (L2885-L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2885-L2887)

```diff
-     var oc = aD(43348),
-       Lc = aD(66227),
-       xc = aD(66229);
+     var nc = aU(43585),
+       Mc = aU(66599),
+       Kc = aU(66608);
```

#### 206. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2894` → after: `L2948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2948) · [Before (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2894)

```diff
-         if (!(0, oc.d)(DD, this.shown))
+         if (!(0, nc.e)(UU, this.shown))
```

#### 207. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2903-L2904` → after: `L2957-L2958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2957-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2957-L2958) · [Before (L2903-L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2903-L2904)

```diff
-           const ED = [Lc.e, Lc.e, Lc.e, 0, 0, 0];
-           this.meshes = [this.build([ED], Lc.h, DD), this.build((0, Lc.c)(), Lc.l, DD)]
+           const pU = [Mc.g, Mc.g, Mc.g, 0, 0, 0];
+           this.meshes = [this.build([pU], Mc.k, UU), this.build((0, Mc.c)(), Mc.n, UU)]
```

#### 208. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2908` → after: `L2962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2962) · [Before (L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2908)

```diff
-         for (const ED of null !== (DD = this.meshes) && void 0 !== DD ? DD : []) {
+         for (const pU of null !== (UU = this.meshes) && void 0 !== UU ? UU : []) {
```

#### 209. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2915` → after: `L2969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2969) · [Before (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2915)

```diff
-         return (0, xc.q)(this.api, DD, {
+         return (0, Kc.j)(this.api, UU, {
```

#### 210. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2924-L2925` → after: `L2978-L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2978-L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2978-L2999) · [Before (L2924-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2924-L2925)

```diff
-       const aD = ia.f.lC / 2;
-       return DD[0] < ED[0] + aD && DD[0] + 1 > ED[0] - aD && DD[1] < ED[1] + ia.f.hC && DD[1] + 1 > ED[1] && DD[2] < ED[2] + aD && DD[2] + 1 > ED[2] - aD
+       const aU = XE.f.eM / 2;
+       return UU[0] < pU[0] + aU && UU[0] + 1 > pU[0] - aU && UU[1] < pU[1] + XE.f.QM && UU[1] + 1 > pU[1] && UU[2] < pU[2] + aU && UU[2] + 1 > pU[2] - aU
+     }
+ 
+     function rc(UU, pU, aU, EU, cU, XU, dU) {
+       const HU = UU.rY(pU),
+         sU = null === HU || null === UU.blockNameToBlockId(HU.name, !0) ? null : HU.name,
+         hU = UU.getPositionView(pU),
+         {
+           origin: DU,
+           direction: vU
+         } = UU.getActionRay(),
+         AU = Dc(EU, {
+           from: DU,
+           dir: vU,
+           reach: Tc(UU, pU),
+ ... (6 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2946` → after: `L3037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3037) · [Before (L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2946)

```diff
-         return this.playerCells.splice(0, 1 / 0, ...Yc(ED)), this.next = this.pickFrom(null === DD ? [ED[0], ED[1] + 1, ED[2]] : (0, oc.c)(DD), (() => !1)), this.next
+         return this.playerCells.splice(0, 1 / 0, ...lc(pU)), this.next = this.pickFrom(null === UU ? [pU[0], pU[1] + 1, pU[2]] : (0, nc.b)(UU), (() => !1)), this.next
```

#### 212. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2950` → after: `L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3041) · [Before (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2950)

```diff
-           cD = [aD[0], aD[1] + ia.f.hC * ia.f.playerEyeToHeightRatio, aD[2]],
+           EU = [aU[0], aU[1] + XE.f.QM * XE.f.playerEyeToHeightRatio, aU[2]],
```

#### 213. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2956-L2967` → after: `L3047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3047) · [Before (L2956-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2956-L2967)

```diff
-           vD = function(DD, ED, aD, cD, mD, kD) {
-             let TD = -1,
-               vD = -1,
-               nD = 1 / 0;
-             for (let sD = 0; sD < DD.length; sD += ED) {
-               const ED = (kD(sD) ? 2 : 0) + (cD(sD) ? 1 : 0);
-               if (ED < vD || mD(sD)) continue;
-               const ID = (DD[sD] + .5 - aD[0]) ** 2 + (DD[sD + 1] + .5 - aD[1]) ** 2 + (DD[sD + 2] + .5 - aD[2]) ** 2;
-               (ED > vD || ID < nD) && (TD = sD, vD = ED, nD = ID)
-             }
-             return TD
-           }(kD, 4, DD, (DD => 1 === kD[DD + 3]), (DD => {
+           HU = fc(XU, 4, UU, (UU => 1 === XU[UU + 3]), (UU => {
```

#### 214. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2970-L2972` → after: `L3050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3050) · [Before (L2970-L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2970-L2972)

```diff
-           }), (DD => function(DD, ED, aD) {
-             return (ED[0] + .5 - DD[0]) ** 2 + (ED[1] + .5 - DD[1]) ** 2 + (ED[2] + .5 - DD[2]) ** 2 <= aD ** 2
-           }(cD, TD(DD), mD)));
+           }), (UU => Wc(EU, dU(UU), cU)));
```

#### 215. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2979-L2980` → after: `L3057-L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3057-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3057-L3058) · [Before (L2979-L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2979-L2980)

```diff
-       const mD = ia.f.lC / 2;
-       return [Math.floor(ED), Math.floor(aD), Math.floor(cD), Math.floor(ED - mD), Math.floor(ED + mD), Math.floor(aD + ia.f.hC), Math.floor(cD - mD), Math.floor(cD + mD)]
+       const cU = XE.f.eM / 2;
+       return [Math.floor(pU), Math.floor(aU), Math.floor(EU), Math.floor(pU - cU), Math.floor(pU + cU), Math.floor(aU + XE.f.QM), Math.floor(EU - cU), Math.floor(EU + cU)]
```

#### 216. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3000` → after: `L3078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3078) · [Before (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3000)

```diff
-         null !== DD && vD.push([TD, (0, oc.c)(DD)]), this.tap = {
+         null !== UU && HU.push([dU, (0, nc.b)(UU)]), this.tap = {
```

#### 217. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3014-L3015` → after: `L3092-L3093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3092-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3092-L3093) · [Before (L3014-L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3014-L3015)

```diff
-         const cD = (0, oc.c)(DD);
-         return (0, oc.d)(aD.next, DD) || aD.lines.some((DD => {
+         const EU = (0, nc.b)(UU);
+         return (0, nc.e)(aU.next, UU) || aU.lines.some((UU => {
```

#### 218. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3017-L3023` → after: `L3095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3095) · [Before (L3017-L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3017-L3023)

```diff
-           return function(DD, ED, aD) {
-             const cD = [aD[0] - ED[0], aD[1] - ED[1], aD[2] - ED[2]],
-               mD = [DD[0] - ED[0], DD[1] - ED[1], DD[2] - ED[2]],
-               kD = cD[0] ** 2 + cD[1] ** 2 + cD[2] ** 2,
-               TD = 0 === kD ? 0 : Math.min(1, Math.max(0, (mD[0] * cD[0] + mD[1] * cD[1] + mD[2] * cD[2]) / kD));
-             return Math.hypot(mD[0] - cD[0] * TD, mD[1] - cD[1] * TD, mD[2] - cD[2] * TD)
-           }(cD, ED, aD) <= .9
+           return Fc(EU, pU, aU) <= .9
```

#### 219. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3039` → after: `L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3111) · [Before (L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3039)

```diff
-         const aD = this.pickNext((0, oc.c)(ED.from), (DD => (0, oc.d)(DD, ED.from)));
+         const aU = this.pickNext((0, nc.b)(pU.from), (UU => (0, nc.e)(UU, pU.from)));
```

#### 220. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3045` → after: `L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3117) · [Before (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3045)

```diff
-         if (null !== cD && DD < cD.endMs && (0, oc.d)(cD.to, aD)) return;
+         if (null !== EU && UU < EU.endMs && (0, nc.e)(EU.to, aU)) return;
```

#### 221. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3061` → after: `L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3141) · [Before (L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3061)

```diff
-         this.api = DD, this.localPlayerId = ED, this.juice = aD, this.tracker = cD, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this … [truncated]
+         this.api = UU, this.localPlayerId = pU, this.juice = aU, this.tracker = EU, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this … [truncated]
```

#### 222. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3064` → after: `L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3144) · [Before (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3064)

```diff
-         const ED = "active" === DD[0] ? `${DD[1]}|${DD[3]}|${DD[4]}|${DD[5]}|${DD[6]}` : "";
+         const pU = "active" === UU[0] ? `${UU[1]}|${UU[3]}|${UU[4]}|${UU[5]}|${UU[6]}` : "";
```

#### 223. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3092` → after: `L3172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3172) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3092)

```diff
-         for (let mD = 0; mD < DD.length; mD += 4) ED.add(`${DD[mD]},${DD[mD+1]},${DD[mD+2]}`);
+         for (let cU = 0; cU < UU.length; cU += 4) pU.add(`${UU[cU]},${UU[cU+1]},${UU[cU+2]}`);
```

#### 224. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3098` → after: `L3178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3178) · [Before (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3098)

```diff
-           const DD = `${cD[mD]},${cD[mD+1]},${cD[mD+2]}`;
+           const UU = `${EU[cU]},${EU[cU+1]},${EU[cU+2]}`;
```

#### 225. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3111-L3112` → after: `L3191-L3192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3191-L3192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3191-L3192) · [Before (L3111-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3111-L3112)

```diff
-           const [aD, sD, ID, uD] = [DD[nD], DD[nD + 1], DD[nD + 2], DD[nD + 3]], yD = this.api.getBlockId(aD, sD, ID), SD = `${aD},${sD},${ID}`, CD = Ra(this.blockIds[uD], yD);
-           !CD && Xa(yD) ? cD.add(aD, sD, ID, La(ED[uD]), fa.f, (0, xa.f)(ED[uD])) : CD ? this.open.has(SD) && kD.push(this.filledCell(nD)) : cD.add(aD, sD, ID, fa.d, fa.c), CD || vD++, !CD && this.api.isBlockInLoadedChunk(aD, sD, ID) && (mD.add(SD), TD.push(aD, sD, ID, Xa(yD) ? 0 … [truncated]
+           const [aU, hU, DU, vU] = [UU[sU], UU[sU + 1], UU[sU + 2], UU[sU + 3]], AU = this.api.getBlockId(aU, hU, DU), nU = `${aU},${hU},${DU}`, MU = UE(this.blockIds[vU], AU);
+           !MU && pE(AU) ? EU.add(aU, hU, DU, EE(pU[vU]), HE.h, (0, cE.c)(pU[vU])) : MU ? this.open.has(nU) && XU.push(this.filledCell(sU)) : EU.add(aU, hU, DU, HE.f, HE.e), MU || HU++, !MU && this.api.isBlockInLoadedChunk(aU, hU, DU) && (cU.add(nU), dU.push(aU, hU, DU, pE(AU) ? 0 … [truncated]
```

#### 226. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3117` → after: `L3197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3197) · [Before (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3117)

```diff
-           Xa(this.api.getBlockId(DD, ED, mD)) || cD.add(DD, ED, mD, fa.d, fa.c)
+           pE(this.api.getBlockId(UU, pU, cU)) || EU.add(UU, pU, cU, HE.f, HE.e)
```

#### 227. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3144` → after: `L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3224) · [Before (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3144)

```diff
-         this.outline.show(null !== (DD = this.aimed) && void 0 !== DD ? DD : this.nextCell.OC(this.lastFilled))
+         this.outline.show(null !== (UU = this.aimed) && void 0 !== UU ? UU : this.nextCell.mM(this.lastFilled))
```

#### 228. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3150` → after: `L3230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3230) · [Before (L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3150)

```diff
-         this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === aD ? null : aD.position), this.outline.show(null !== (ED = this.aimed) && void 0 !== ED ? ED : this.nextCell.get())
+         this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === aU ? null : aU.position), this.outline.show(null !== (pU = this.aimed) && void 0 !== pU ? pU : this.nextCell.get())
```

#### 229. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3170-L3188` → after: `L3250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3250) · [Before (L3170-L3188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3170-L3188)

```diff
-         return function(DD, ED, aD, cD, mD, kD, TD) {
-           const vD = DD.gJ(ED),
-             nD = null === vD || null === DD.blockNameToBlockId(vD.name, !0) ? null : vD.name,
-             sD = DD.getPositionView(ED),
-             {
-               origin: ID,
-               direction: uD
-             } = DD.getActionRay(),
-             yD = Rc(cD, {
-               from: ID,
-               dir: uD,
-               reach: lc(DD, ED),
-               solid: aD
-             }, (ED => {
-               const aD = [cD[ED], cD[ED + 1], cD[ED + 2]];
-               return !Ra(mD[cD[ED + 3]], DD.getBlockId(...aD)) && !TD.has(aD.join()) && DD.isBlockInLoadedChunk(...aD) && !fc(aD, sD)
- ... (3 more removed lines; see GitHub link above)
+         return rc(this.api, this.localPlayerId, UU, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
```

#### 230. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3209` → after: `L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3271) · [Before (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3209)

```diff
-         this.sent || vD.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
+         this.sent || HU.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3212-L3213` → after: `L3274-L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3274-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3274-L3275) · [Before (L3212-L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3212-L3213)

```diff
-     var Oc = aD(4700),
-       dc = aD(66197);
+     var xc = aU(4816),
+       zc = aU(66559);
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3221-L3222` → after: `L3283-L3284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3283-L3284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3283-L3284) · [Before (L3221-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3221-L3222)

```diff
-         minLifeTime: .3 / dc.e,
-         maxLifeTime: .55 / dc.e,
+         minLifeTime: .3 / zc.c,
+         maxLifeTime: .55 / zc.c,
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3228` → after: `L3290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3290) · [Before (L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3228)

```diff
-         gravity: [0, -14 * dc.e * dc.e, 0],
+         gravity: [0, -14 * zc.c * zc.c, 0],
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3238` → after: `L3300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3300) · [Before (L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3238)

```diff
-         blendMode: Oc.d.Standard
+         blendMode: xc.e.Standard
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3245-L3246` → after: `L3307-L3308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3307-L3308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3307-L3308) · [Before (L3245-L3246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3245-L3246)

```diff
-       minLifeTime: .5 / dc.e,
-       maxLifeTime: .9 / dc.e,
+       minLifeTime: .5 / zc.c,
+       maxLifeTime: .9 / zc.c,
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3252` → after: `L3314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3314) · [Before (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3252)

```diff
-       gravity: [0, 2 * dc.e * dc.e, 0],
+       gravity: [0, 2 * zc.c * zc.c, 0],
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3261` → after: `L3323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3323) · [Before (L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3261)

```diff
-       blendMode: Oc.d.OneOne
+       blendMode: xc.e.OneOne
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3270` → after: `L3332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3332) · [Before (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3270)

```diff
-             const DD = `${mD},${kD},${TD}`;
+             const UU = `${cU},${XU},${dU}`;
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3312` → after: `L3374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3374) · [Before (L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3312)

```diff
-       const aD = (0, nD.i)(pa, ED.getView()),
+       const aU = (0, sU.e)(KE, pU.getView()),
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3315` → after: `L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3377) · [Before (L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3315)

```diff
-         } = (0, ID.H)(),
+         } = (0, DU.J)(),
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3318` → after: `L3380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3380) · [Before (L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3318)

```diff
-         } = (0, vD.n)(["isTouchScreen"]),
+         } = (0, HU.o)(["isTouchScreen"]),
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3322-L3327` → after: `L3384-L3385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3384-L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3384-L3385) · [Before (L3322-L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3322-L3327)

```diff
-       if ((0, bD.c)((DD => uD && !DD.repeat && !(0, WD.isTypingInInput)() && !(0, SD.t)() && !mD), (DD => {
-           const aD = function(DD, ED, aD) {
-             if (DD === km) return ED.stop;
-             if (DD === mm) return aD ? ED.build : sm;
-             return sD.C[cm].includes(DD) ? ED.rotate : null
-           }(DD.code, ED, CD);
+       if ((0, rU.c)((UU => hU && !UU.repeat && !(0, TU.isTypingInInput)() && !(0, nU.s)() && !cU), (UU => {
+           const aU = jc(UU.code, pU, vU);
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3331` → after: `L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3389) · [Before (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3331)

```diff
-       return aD.blocked ? jD = "plotsGame:placementOffPlot" : aD.toClear > 0 ? jD = "plotsGame:placementClear" : "placeSpot" !== TD.hint && "placeBuild" !== TD.hint || (jD = null), (0, JD.jsx)(FD.e, {
+       return aU.blocked ? MU = "plotsGame:placementOffPlot" : aU.toClear > 0 ? MU = "plotsGame:placementClear" : "placeSpot" !== dU.hint && "placeBuild" !== dU.hint || (MU = null), (0, LU.jsx)(KU.d, {
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3346` → after: `L3404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3404) · [Before (L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3346)

```diff
-             children: [(0, JD.jsxs)(yc.h, {
+             children: [(0, LU.jsxs)(uE.c, {
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3351` → after: `L3409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3409) · [Before (L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3351)

```diff
-             }), (0, JD.jsxs)(yc.R, {
+             }), (0, LU.jsxs)(uE.K, {
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3361` → after: `L3419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3419) · [Before (L3361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3361)

```diff
-               children: (0, JD.jsxs)(yc.m, {
+               children: (0, LU.jsxs)(uE.j, {
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3382-L3383` → after: `L3444-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3444-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3444-L3445) · [Before (L3382-L3383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3382-L3383)

```diff
-     var Im = aD(3769),
-       um = aD(7400),
+     var Qc = aU(3787),
+       tc = aU(7462),
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3385` → after: `L3447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3447) · [Before (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3385)

```diff
-       Sm = aD(1572);
+       yc = aU(1639);
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3396` → after: `L3458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3458) · [Before (L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3396)

```diff
-       const aD = (0, nD.i)(yE, ED.getPlot()),
+       const aU = (0, sU.e)(bp, pU.getPlot()),
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3398` → after: `L3460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3460) · [Before (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3398)

```diff
-         TD = (0, um.P)(cD);
+         dU = (0, tc.J)(EU);
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3412` → after: `L3474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3474) · [Before (L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3412)

```diff
-         }, `${vD},${sD}`)
+         }, `${HU},${hU}`)
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3428` → after: `L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3490) · [Before (L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3428)

```diff
-       } = (0, ID.H)(), uD = (0, ym.j)("hiddenPlayerNames"), SD = (0, ym.j)("players"), CD = null === TD ? null : null !== (ED = null === (aD = SD.byId[TD]) || void 0 === aD ? void 0 : aD.cosmetics) && void 0 !== ED ? ED : null, FD = sD("plotsGame:plotBannerCoords", {
+       } = (0, DU.J)(), vU = (0, Jc.l)("hiddenPlayerNames"), nU = (0, Jc.l)("players"), MU = null === dU ? null : null !== (pU = null === (aU = nU.byId[dU]) || void 0 === aU ? void 0 : aU.cosmetics) && void 0 !== pU ? pU : null, KU = hU("plotsGame:plotBannerCoords", {
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3445` → after: `L3507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3507) · [Before (L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3445)

```diff
-           }), null === CD && (0, JD.jsx)(jD.e, {
+           }), null === MU && (0, LU.jsx)(VU.d, {
```

#### 254. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3453` → after: `L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3515) · [Before (L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3453)

```diff
-               name: (0, Sm.f)(kD, uD)
+               name: (0, yc.d)(XU, vU)
```

#### 255. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3481` → after: `L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3543) · [Before (L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3481)

```diff
-           sD = new pc(DD, mD, nD, ED), ID = new Za(DD, mD), uD = new BD(DD, ID), yD = new uc(DD, mD, sD.nextCell), SD = new Zc(DD), CD.push((0, TD.S)((0, kD.createElement)(nc, {
+           hU = new Pc(UU, cU, sU, pU), DU = new bE(UU, cU), vU = new NU(UU, DU), AU = new BE(UU, cU, hU.nextCell), nU = new Zc(UU), MU.push((0, dU.R)((0, XU.createElement)(IE, {
```

#### 256. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3502-L3503` → after: `L3564-L3565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3564-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3564-L3565) · [Before (L3502-L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3502-L3503)

```diff
-         My: () => {
-           SD.My(), sD.My(), ID.My(), uD.My()
+         rA: () => {
+           nU.rA(), hU.rA(), DU.rA(), vU.rA()
```

#### 257. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3524-L3525` → after: `L3586-L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3586-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3586-L3587) · [Before (L3524-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3524-L3525)

```diff
-             sD.Wy(DD), ID.Wy(DD)
-           } else "plotsJournal" === DD ? uD.Wy(ED) : "plotsJournalOpen" === DD ? uD.openFromServer(ED) : "plotsPreviewEnd" === DD ? ID.endFromServer() : "plotsGuide" === DD ? vD.receiveGuide(ED) : "plotsGuideDone" === DD && vD.receiveGuideDone()
+             hU.bA(UU), DU.bA(UU)
+           } else "plotsJournal" === UU ? vU.bA(pU) : "plotsJournalOpen" === UU ? vU.openFromServer(pU) : "plotsPreviewEnd" === UU ? DU.endFromServer() : "plotsGuide" === UU ? HU.receiveGuide(pU) : "plotsGuideDone" === UU && HU.receiveGuideDone()
```

#### 258. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3530` → after: `L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3592) · [Before (L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3530)

```diff
-   66197: (DD, ED, aD) => {
+   66559: (UU, pU, aU) => {
```

#### 259. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3532-L3534` → after: `L3594-L3596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3594-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3594-L3596) · [Before (L3532-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3532-L3534)

```diff
-       e: () => cD,
-       h: () => vD,
-       l: () => mD
+       c: () => EU,
+       f: () => sU,
+       h: () => cU
```

#### 260. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3579` → after: `L3676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3676) · [Before (L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3579)

```diff
-         const kD = null !== (cD = this.particles) && void 0 !== cD ? cD : this.make(DD, ED, aD);
+         const XU = null !== (EU = this.particles) && void 0 !== EU ? EU : this.make(UU, pU, aU);
```

#### 261. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3584-L3617` → after: `L3681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3681) · [Before (L3584-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3584-L3617)

```diff
-         const mD = DD.createParticles(function(DD, ED) {
-           var aD, mD;
-           return {
-             texture: null !== (aD = DD.texture) && void 0 !== aD ? aD : DD.soft ? kD : "square_particle",
-             capacity: ED,
-             minLifeTime: DD.life[0] / cD,
-             maxLifeTime: DD.life[1] / cD,
-             minEmitPower: DD.power[0] * cD,
-             maxEmitPower: DD.power[1] * cD,
-             minSize: DD.size[0],
-             maxSize: DD.size[1],
-             emitRate: 0,
-             gravity: [0, DD.lift * cD * cD, 0],
-             dir1: [-DD.spread, 1, -DD.spread],
-             dir2: [DD.spread, 1, DD.spread],
-             colorGradients: DD.ramp ? (mD = DD.ramp, mD.map((DD => {
- ... (18 more removed lines; see GitHub link above)
+         const EU = UU.createParticles(dU(this.style, this.capacity), {
```

#### 262. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3632` → after: `L3696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3696) · [Before (L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3632)

```diff
-   43601: (DD, ED, aD) => {
+   43804: (UU, pU, aU) => {
```

#### 263. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3634-L3636` → after: `L3698-L3700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3698-L3700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3698-L3700) · [Before (L3634-L3636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3634-L3636)

```diff
-       d: () => TD,
-       f: () => vD,
-       g: () => nD
+       c: () => dU,
+       e: () => HU,
+       f: () => sU
```

#### 264. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3647` → after: `L3711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3711) · [Before (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3647)

```diff
-       return cD.set(DD, (null !== (ED = cD.get(DD)) && void 0 !== ED ? ED : 0) + 1), kD(), () => {
+       return EU.set(UU, (null !== (pU = EU.get(UU)) && void 0 !== pU ? pU : 0) + 1), XU(), () => {
```

#### 265. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3661` → after: `L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3725) · [Before (L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3661)

```diff
-   39829: (DD, ED, aD) => {
+   40095: (UU, pU, aU) => {
```

#### 266. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3663-L3665` → after: `L3727-L3729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3727-L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3727-L3729) · [Before (L3663-L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3663-L3665)

```diff
-       B: () => JD,
-       E: () => RD,
-       I: () => XD,
+       A: () => NU,
+       D: () => LU,
+       G: () => GU,
```

#### 267. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3667-L3669` → after: `L3731-L3732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3731-L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3731-L3732) · [Before (L3667-L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3667-L3669)

```diff
-       N: () => oD,
-       d: () => nD,
-       f: () => KD,
+       O: () => SU,
+       e: () => sU,
```

#### 268. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3671` → after: `L3734-L3736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3734-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3734-L3736) · [Before (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3671)

```diff
-       k: () => qD,
+       j: () => HU,
+       l: () => uU,
+       m: () => PU,
```

#### 269. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3675-L3676` → after: `L3739-L3740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3739-L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3739-L3740) · [Before (L3675-L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3675-L3676)

```diff
-       t: () => QD,
-       x: () => ND
+       u: () => zU,
+       y: () => FU
```

#### 270. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3678` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3742) · [Before (L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3678)

```diff
-     var cD = aD(44);
+     var EU = aU(43);
```

#### 271. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3713` → after: `L3777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3777) · [Before (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3713)

```diff
-         const DD = cD.h.getItem(sD);
+         const UU = EU.g.getItem(hU);
```

#### 272. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3720` → after: `L3784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3784) · [Before (L3720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3720)

```diff
-           ..."object" === typeof DD && null !== DD ? DD : {}
+           ..."object" === typeof UU && null !== UU ? UU : {}
```

#### 273. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3731` → after: `L3795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3795) · [Before (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3731)

```diff
-       }, cD.h.setItem(sD, yD))
+       }, EU.g.setItem(hU, AU))
```

#### 274. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3735` → after: `L3799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3799) · [Before (L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3735)

```diff
-       return "docsOverview" === DD ? kD : "aiHelperOverview" === DD ? TD : SD ? mD[SD] : []
+       return "docsOverview" === UU ? XU : "aiHelperOverview" === UU ? dU : nU ? cU[nU] : []
```

#### 275. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3748-L3750` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3816) · [Before (L3748-L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3748-L3750)

```diff
-       if (! function(DD) {
-           return jD ? jD.name === DD : "welcome" === DD
-         }(DD) || !AD(ED) || PD(DD).has(ED)) return !1;
+       if (!lU(UU) || !qU(pU) || RU(UU).has(pU)) return !1;
```

#### 276. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3758` → after: `L3824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3824) · [Before (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3758)

```diff
-       return null !== (ED = MD(DD).find((ED => ND(DD, ED)))) && void 0 !== ED ? ED : null
+       return null !== (pU = WU(UU).find((pU => FU(UU, pU)))) && void 0 !== pU ? pU : null
```

#### 277. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3810` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3876) · [Before (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3810)

```diff
-       const aD = ED ? DD : SD === DD ? null : SD;
+       const aU = pU ? UU : nU === UU ? null : nU;
```

#### 278. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3824` → after: `L3890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3890) · [Before (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3824)

```diff
-   66765: (DD, ED, aD) => {
+   67212: (UU, pU, aU) => {
```

#### 279. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3826-L3827` → after: `L3892-L3893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3892-L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3892-L3893) · [Before (L3826-L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3826-L3827)

```diff
-       d: () => TD,
-       f: () => uD
+       b: () => dU,
+       c: () => vU
```

#### 280. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3829-L3831` → after: `L3895-L3897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3895-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3895-L3897) · [Before (L3829-L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3829-L3831)

```diff
-     var cD = aD(10504),
-       mD = aD(10539),
-       kD = aD(10551);
+     var EU = aU(10610),
+       cU = aU(10639),
+       XU = aU(10663);
```

#### 281. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3833` → after: `L3899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3899) · [Before (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3833)

```diff
-       vD = (0, mD.d)([
+       HU = (0, cU.b)([
```

#### 282. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3836` → after: `L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3902) · [Before (L3836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3836)

```diff
-       nD = (0, mD.d)([
+       sU = (0, cU.b)([
```

#### 283. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3839` → after: `L3905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3905) · [Before (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3839)

```diff
-       sD = (0, mD.d)([
+       hU = (0, cU.b)([
```

#### 284. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3842` → after: `L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3908) · [Before (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3842)

```diff
-       ID = [0, 1, 2, 3].map((DD => (0, mD.d)((0, mD.n)([
+       DU = [0, 1, 2, 3].map((UU => (0, cU.b)((0, cU.o)([
```

#### 285. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3848` → after: `L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3914) · [Before (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3848)

```diff
-         oR: ED,
+         lN: pU,
```

#### 286. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3852-L3853` → after: `L3918-L3919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3918-L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3918-L3919) · [Before (L3852-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3852-L3853)

```diff
-       } = cD.m[DD];
-       return void 0 !== ED ? ED : "CentreCross" === aD ? vD : null !== mD && void 0 !== mD && mD.startsWith("torch") ? uD.halfblockPlacement === kD.d.side ? ID[uD.rot - 1] : uD.halfblockPlacement === kD.d.top ? sD : nD : TD
+       } = EU.l[UU];
+       return void 0 !== pU ? pU : "CentreCross" === aU ? HU : null !== cU && void 0 !== cU && cU.startsWith("torch") ? vU.halfblockPlacement === XU.b.side ? DU[vU.rot - 1] : vU.halfblockPlacement === XU.b.top ? hU : sU : dU
```

#### 287. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3856` → after: `L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3922) · [Before (L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3856)

```diff
-   66225: (DD, ED, aD) => {
+   66590: (UU, pU, aU) => {
```

#### 288. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3859` → after: `L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3925) · [Before (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3859)

```diff
-       f: () => vD
+       g: () => HU
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3861-L3863` → after: `L3927-L3929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3927-L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3927-L3929) · [Before (L3861-L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3861-L3863)

```diff
-     var cD = aD(10504),
-       mD = aD(10559),
-       kD = aD(10564);
+     var EU = aU(10610),
+       cU = aU(10666),
+       XU = aU(10673);
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3873-L3874` → after: `L3939-L3945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3939-L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3939-L3945) · [Before (L3873-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3873-L3874)

```diff
-       const ED = cD.m[DD];
-       return !!ED && DD !== cD.d && !ED.model && !ED.xy && !1 !== ED.solid && !ED.oR
+       const pU = EU.l[UU];
+       return !!pU && UU !== EU.e && !pU.model && !pU.YA && !1 !== pU.solid && !pU.lN
+     }
+ 
+     function sU(UU, pU) {
+       const aU = EU.l[UU];
+       return (0, XU.r)(aU) && (0, XU.p)(aU.meta.rot) === (0 !== cU.n[pU].dx)
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3881` → after: `L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3952) · [Before (L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3881)

```diff
-         const ED = cD.m[DD];
+         const pU = EU.l[UU];
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3885` → after: `L3956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3956) · [Before (L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3885)

```diff
-         return this.handles(DD) || vD(DD) || (0, kD.o)(cD.m[DD])
+         return this.handles(UU) || HU(UU) || (0, XU.r)(EU.l[UU])
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3888` → after: `L3959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3959) · [Before (L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3888)

```diff
-         let sD = this.handles(DD(ED, aD + 1, TD)) ? mD.j : 0;
+         let hU = this.handles(UU(pU, aU + 1, XU)) ? cU.i : 0;
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3895-L3899` → after: `L3966-L3967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3966-L3967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3966-L3967) · [Before (L3895-L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3895-L3899)

```diff
-           (this.handles(SD) || vD(SD) || function(DD, ED) {
-             const aD = cD.m[DD];
-             return (0, kD.o)(aD) && (0, kD.g)(aD.meta.rot) === (0 !== mD.n[ED].dx)
-           }(SD, ID)) && (sD |= 1 << ID)
-         })), (0, cD.q)((0, mD.m)(cD.m[nD].meta.rootName, sD))
+           (this.handles(vU) || HU(vU) || sU(vU, cU)) && (hU |= 1 << cU)
+         })), (0, EU.n)((0, cU.m)(EU.l[dU].meta.rootName, hU))
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3903` → after: `L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3971) · [Before (L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3903)

```diff
-   43348: (DD, ED, aD) => {
+   43585: (UU, pU, aU) => {
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3905` → after: `L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3973) · [Before (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3905)

```diff
-       return null === DD || null === ED ? DD === ED : DD[0] === ED[0] && DD[1] === ED[1] && DD[2] === ED[2]
+       return null === UU || null === pU ? UU === pU : UU[0] === pU[0] && UU[1] === pU[1] && UU[2] === pU[2]
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3912-L3913` → after: `L3980-L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3980-L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3980-L3981) · [Before (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3912-L3913)

```diff
-       c: () => mD,
-       d: () => cD
+       b: () => cU,
+       e: () => EU
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3916` → after: `L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3984) · [Before (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3916)

```diff
-   43416: (DD, ED, aD) => {
+   43643: (UU, pU, aU) => {
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3933` → after: `L4001-L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4001-L4002) · [Before (L3933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3933)

```diff
-       c: () => TD,
+       b: () => dU,
+       e: () => EU,
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3935-L3936` → after: `L4004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4004) · [Before (L3935-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3935-L3936)

```diff
-       k: () => kD,
-       o: () => mD
+       h: () => cU
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3939` → after: `L4007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4007) · [Before (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3939)

```diff
-   43408: (DD, ED, aD) => {
+   43639: (UU, pU, aU) => {
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3943-L3944` → after: `L4011-L4012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4011-L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4011-L4012) · [Before (L3943-L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3943-L3944)

```diff
-     var cD = aD(43416),
-       mD = aD(10504);
+     var EU = aU(43643),
+       cU = aU(10610);
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3953` → after: `L4021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4021) · [Before (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3953)

```diff
-       for (const kD of Object.keys(mD.r))(0, cD.g)(kD) ? DD.push(kD) : (0, cD.o)(kD) && ED.push(kD), (0, cD.k)(kD) && aD.push(kD), (kD.includes(" Bed Head") || kD.includes(" Strongbed Head")) && TD.push(kD);
+       for (const XU of Object.keys(cU.p))(0, EU.e)(XU) ? UU.push(XU) : (0, EU.h)(XU) && pU.push(XU), (0, EU.g)(XU) && aU.push(XU), (XU.includes(" Bed Head") || XU.includes(" Strongbed Head")) && dU.push(XU);
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3981` → after: `L4049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4049) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3981)

```diff
-   66204: (DD, ED, aD) => {
+   66568: (UU, pU, aU) => {
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3983-L3984` → after: `L4051-L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4051-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4051-L4053) · [Before (L3983-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3983-L3984)

```diff
-       C: () => WD,
-       e: () => SD,
+       B: () => fU,
+       c: () => MU,
+       f: () => vU,
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3986` → after: `L4055-L4056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4055-L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4055-L4056) · [Before (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3986)

```diff
-       k: () => yD,
+       l: () => KU,
+       m: () => bU,
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3988-L3989` → after: `L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4058) · [Before (L3988-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3988-L3989)

```diff
-       q: () => jD,
-       r: () => FD,
+       p: () => CU,
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3991-L3993` → after: `L4060-L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4060-L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4060-L4061) · [Before (L3991-L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3991-L3993)

```diff
-       t: () => eD,
-       u: () => ID,
-       y: () => bD
+       w: () => DU,
+       x: () => TU
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3995-L3998` → after: `L4063-L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4063-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4063-L4066) · [Before (L3995-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3995-L3998)

```diff
-     var cD = aD(10504),
-       mD = aD(10608),
-       kD = aD(10610),
-       TD = aD(10612);
+     var EU = aU(10610),
+       cU = aU(10713),
+       XU = aU(10720),
+       dU = aU(10728);
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4002` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4070) · [Before (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4002)

```diff
-       return 64 * (DD - 1 + Number(DD === kD.o && void 0 !== aD && (0, kD.Z)(ED, aD))) + ED
+       return 64 * (UU - 1 + Number(UU === XU.l && void 0 !== aU && (0, XU.Z)(pU, aU))) + pU
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4008` → after: `L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4076) · [Before (L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4008)

```diff
-       for (const mD of Object.keys(cD.m)) DD = Math.max(DD, cD.m[mD].id);
+       for (const cU of Object.keys(EU.l)) UU = Math.max(UU, EU.l[cU].id);
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4023-L4024` → after: `L4091-L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4091-L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4091-L4092) · [Before (L4023-L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4023-L4024)

```diff
-           const uD = (0, cD.q)(vD);
-           ED.paneAxisOf[uD] = mD, ED.paneRootOf[uD] = DD, mD === kD.o && (ED.paneArmsOf[uD] = TD & kD.d), ED.paneSheetOf[uD] = null !== ID && void 0 !== ID ? ID : 0, ED.lookOf[uD] = aD, sD && (ED.rootOf[uD] = DD, ED.maskOf[uD] = TD, ED.joinableOf[uD] = mD === kD.o ? 0 : (0, kD.L) … [truncated]
+           const vU = (0, EU.n)(HU);
+           pU.paneAxisOf[vU] = cU, pU.paneRootOf[vU] = UU, cU === XU.l && (pU.paneArmsOf[vU] = dU & XU.b), pU.paneSheetOf[vU] = null !== DU && void 0 !== DU ? DU : 0, pU.lookOf[vU] = aU, hU && (pU.rootOf[vU] = UU, pU.maskOf[vU] = dU, pU.joinableOf[vU] = cU === XU.l ? 0 : (0, XU.M) … [truncated]
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4029-L4030` → after: `L4097-L4098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4097-L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4097-L4098) · [Before (L4029-L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4029-L4030)

```diff
-           const vD = (0, kD.O)(cD);
-           for (const nD of (0, kD.ab)(cD) ? [vD, (0, kD.fb)(vD)] : [(0, kD.J)(cD)]) aD(DD, ED, kD.o, cD, (0, kD.V)(mD, kD.o, cD, nD), TD, nD)
+           const HU = (0, XU.Q)(EU);
+           for (const sU of (0, XU._)(EU) ? [HU, (0, XU.eb)(HU)] : [(0, XU.I)(EU)]) aU(UU, pU, XU.l, EU, (0, XU.Y)(cU, XU.l, EU, sU), dU, sU)
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4032-L4033` → after: `L4100-L4101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4100-L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4100-L4101) · [Before (L4032-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4032-L4033)

```diff
-       for (const TD of Object.keys(cD.m)) {
-         const DD = cD.m[TD];
+       for (const dU of Object.keys(EU.l)) {
+         const UU = EU.l[dU];
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4035` → after: `L4103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4103) · [Before (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4035)

```diff
-           if ((0, mD.q)(TD, cD.m)) {
+           if ((0, cU.s)(dU, EU.l)) {
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4038` → after: `L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4106) · [Before (L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4038)

```diff
-               const kD = (0, cD.q)((0, mD.o)(TD, aD));
+               const XU = (0, EU.n)((0, cU.r)(dU, aU));
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4042` → after: `L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4110) · [Before (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4042)

```diff
-             const nD = (0, cD.q)((0, kD.S)(TD), !0);
+             const sU = (0, EU.n)((0, XU.U)(dU), !0);
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4044-L4047` → after: `L4112-L4115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4112-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4112-L4115) · [Before (L4044-L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4044-L4047)

```diff
-               for (const ED of [kD.g, kD.e])
-                 for (const cD of (0, kD.Q)(ED)) aD(nD, DD.id, ED, cD, (0, kD.V)((0, kD.S)(TD), ED, cD), !0, ED);
-               for (const ED of kD.k)
-                 for (const aD of kD.u) sD(nD, DD.id, ED | aD, (0, kD.S)(TD), !0)
+               for (const pU of [XU.f, XU.e])
+                 for (const EU of (0, XU.T)(pU)) aU(sU, UU.id, pU, EU, (0, XU.Y)((0, XU.U)(dU), pU, EU), !0, pU);
+               for (const pU of XU.i)
+                 for (const aU of XU.s) hU(sU, UU.id, pU | aU, (0, XU.U)(dU), !0)
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4049-L4051` → after: `L4117-L4119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4117-L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4117-L4119) · [Before (L4049-L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4049-L4051)

```diff
-           } else if ((0, kD.bb)(TD)) {
-           const ED = (0, kD.S)(TD),
-             mD = (0, cD.q)(ED, !0);
+           } else if ((0, XU.$)(dU)) {
+           const pU = (0, XU.U)(dU),
+             cU = (0, EU.n)(pU, !0);
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4053-L4054` → after: `L4121-L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4121-L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4121-L4122) · [Before (L4053-L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4053-L4054)

```diff
-             for (const cD of [kD.g, kD.e]) aD(mD, DD.id, cD, 0, (0, kD.hb)(ED, cD), !1, cD);
-             for (const aD of kD.k) sD(mD, DD.id, aD, ED, !1)
+             for (const EU of [XU.f, XU.e]) aU(cU, UU.id, EU, 0, (0, XU.gb)(pU, EU), !1, EU);
+             for (const aU of XU.i) hU(cU, UU.id, aU, pU, !1)
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4058` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4126) · [Before (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4058)

```diff
-       for (const kD of Object.keys(cD.m)) {
+       for (const XU of Object.keys(EU.l)) {
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4060-L4062` → after: `L4128-L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4128-L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4128-L4130) · [Before (L4060-L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4060-L4062)

```diff
-         const DD = cD.m[kD];
-         if (!Number.isNaN(Number(kD)) || !0 !== DD.connectedTexture || !((0, TD.t)(kD) in cD.m)) continue;
-         const aD = (0, TD.o)(null !== (ID = DD.texturePerSide) && void 0 !== ID ? ID : []),
+         const UU = EU.l[XU];
+         if (!Number.isNaN(Number(XU)) || !0 !== UU.connectedTexture || !((0, dU.x)(XU) in EU.l)) continue;
+         const aU = (0, dU.p)(null !== (DU = UU.texturePerSide) && void 0 !== DU ? DU : []),
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4065-L4066` → after: `L4133-L4134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4133-L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4133-L4134) · [Before (L4065-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4065-L4066)

```diff
-           const sD = (0, TD.s)(aD, nD),
-             ID = (0, cD.q)((0, TD.u)(kD, sD, aD));
+           const hU = (0, dU.t)(aU, sU),
+             DU = (0, EU.n)((0, dU.z)(XU, hU, aU));
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4080` → after: `L4148-L4155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4148-L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4148-L4155) · [Before (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4080)

```diff
-       return null !== (ED = sD().maskOf[DD]) && void 0 !== ED ? ED : -1
+       return null !== (pU = hU().maskOf[UU]) && void 0 !== pU ? pU : -1
+     }
+ 
+     function AU(UU, pU) {
+       var aU;
+       const EU = null === (aU = hU().variants.get(UU)) || void 0 === aU ? void 0 : aU[pU];
+       if (void 0 === EU) throw new Error(`No connected glass variant of ${UU} with joins ${pU}`);
+       return EU
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4085` → after: `L4160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4160) · [Before (L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4085)

```diff
-       return null !== (ED = sD().joinableOf[DD]) && void 0 !== ED ? ED : 0
+       return null !== (pU = hU().joinableOf[UU]) && void 0 !== pU ? pU : 0
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4090` → after: `L4165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4165) · [Before (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4090)

```diff
-       return null !== (ED = sD().fixedOf[DD]) && void 0 !== ED ? ED : 0
+       return null !== (pU = hU().fixedOf[UU]) && void 0 !== pU ? pU : 0
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4095` → after: `L4170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4170) · [Before (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4095)

```diff
-       return null !== (ED = sD().paneAxisOf[DD]) && void 0 !== ED ? ED : 0
+       return null !== (pU = hU().paneAxisOf[UU]) && void 0 !== pU ? pU : 0
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4104` → after: `L4179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4179) · [Before (L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4104)

```diff
-       return null !== (ED = sD().paneArmsOf[DD]) && void 0 !== ED ? ED : 0
+       return null !== (pU = hU().paneArmsOf[UU]) && void 0 !== pU ? pU : 0
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4113-L4115` → after: `L4188-L4190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4188-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4188-L4190) · [Before (L4113-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4113-L4115)

```diff
-       if (ED === kD.o && (0, kD.ab)(aD) && void 0 === cD) throw new Error(`The L of ${DD} with joins ${aD} needs its sheet`);
-       const TD = 0 === (aD & ~(ED === kD.o ? 63 : (0, kD.L)(ED))) ? null === (mD = sD().paneVariants.get(DD)) || void 0 === mD ? void 0 : mD[nD(ED, aD, cD)] : void 0;
-       if (void 0 === TD) throw new Error(`No glass pane variant of ${DD} across ${ED} with joins ${aD}`);
+       if (pU === XU.l && (0, XU._)(aU) && void 0 === EU) throw new Error(`The L of ${UU} with joins ${aU} needs its sheet`);
+       const dU = 0 === (aU & ~(pU === XU.l ? 63 : (0, XU.M)(pU))) ? null === (cU = hU().paneVariants.get(UU)) || void 0 === cU ? void 0 : cU[sU(pU, aU, EU)] : void 0;
+       if (void 0 === dU) throw new Error(`No glass pane variant of ${UU} across ${pU} with joins ${aU}`);
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4122-L4128` → after: `L4197-L4198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4197-L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4197-L4198) · [Before (L4122-L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4122-L4128)

```diff
-       if (void 0 === aD) throw new Error(`${DD} is no connected glass`);
-       return 0 === cD ? function(DD, ED) {
-         var aD;
-         const cD = null === (aD = sD().variants.get(DD)) || void 0 === aD ? void 0 : aD[ED];
-         if (void 0 === cD) throw new Error(`No connected glass variant of ${DD} with joins ${ED}`);
-         return cD
-       }(aD, ED) : eD(aD, cD, ED, VD(DD))
+       if (void 0 === aU) throw new Error(`${UU} is no connected glass`);
+       return 0 === EU ? AU(aU, pU) : rU(aU, EU, pU, CU(UU))
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4134` → after: `L4204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4204) · [Before (L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4134)

```diff
-       return void 0 !== aD && cD !== kD.o && ID(ED) === aD && CD(ED) === cD
+       return void 0 !== aU && EU !== XU.l && DU(pU) === aU && KU(pU) === EU
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4137` → after: `L4207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4207) · [Before (L4137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4137)

```diff
-   66695: DD => {
+   67139: UU => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-f51da8c88e155ca83c1f2009e60354ea2996c43ac0e91343d9632e1fc652451a)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-f51da8c88e155ca83c1f2009e60354ea2996c43ac0e91343d9632e1fc652451aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-f51da8c88e155ca83c1f2009e60354ea2996c43ac0e91343d9632e1fc652451a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js#L4)

```diff
-   66838: (DD, ED, aD) => {
+   67286: (UU, pU, aU) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (283 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L4)

```diff
-   43128: (DD, ED, aD) => {
+   43370: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L6)

```diff
-       b: () => jD,
+       c: () => VU,
+       d: () => CU,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L8-L9` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L9-L10) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L8-L9)

```diff
-       f: () => SD,
-       i: () => WD,
+       g: () => TU,
+       j: () => AU,
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L11-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L11-L12)

```diff
-       o: () => bD,
-       q: () => VD
+       l: () => bU
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L14-L22) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L14-L22)

```diff
-     var cD = aD(40062),
-       mD = aD(4997),
-       kD = aD(5e3),
-       TD = aD(13602),
-       vD = aD(2e3),
-       nD = aD(7410),
-       sD = aD(70),
-       ID = aD(85),
-       uD = aD(1435);
+     var EU = aU(40325),
+       cU = aU(5128),
+       XU = aU(5131),
+       dU = aU(13782),
+       HU = aU(2010),
+       sU = aU(3955),
+       hU = aU(76),
+       DU = aU(89),
+       vU = aU(1455);
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L26-L27)

```diff
-       return (0, vD.i)(mD.g, (0, mD.D)()), (0, uD.jsx)(uD.Fragment, {
-         children: null === (DD = (0, mD.D)()) || void 0 === DD ? void 0 : DD.content
+       return (0, HU.e)(cU.h, (0, cU.B)()), (0, vU.jsx)(vU.Fragment, {
+         children: null === (UU = (0, cU.B)()) || void 0 === UU ? void 0 : UU.content
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L36-L37)

```diff
-       (0, vD.i)(mD.g, (0, mD.D)());
-       const nD = null === (ED = (0, mD.D)()) || void 0 === ED ? void 0 : ED.menu;
+       (0, HU.e)(cU.h, (0, cU.B)());
+       const sU = null === (pU = (0, cU.B)()) || void 0 === pU ? void 0 : pU.menu;
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L40-L41) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L40-L41)

```diff
-         aD || (null === nD || void 0 === nD || null === (DD = nD.onClose) || void 0 === DD || DD.call(nD), (0, kD.q)())
-       }), [aD, nD]), (0, sD.useEffect)((() => aD ? (0, TD.f)(kD.w, kD.e) : void 0), [aD]), (0, uD.jsx)(cD.e, {
+         aU || (null === sU || void 0 === sU || null === (UU = sU.onClose) || void 0 === UU || UU.call(sU), (0, XU.o)())
+       }), [aU, sU]), (0, hU.useEffect)((() => aU ? (0, dU.f)(XU.u, XU.h) : void 0), [aU]), (0, vU.jsx)(EU.c, {
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L51)

```diff
-       return ED || (ED = new nD.d, CD.set(DD, ED)), ED
+       return pU || (pU = new sU.b, MU.set(UU, pU)), pU
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L61)

```diff
-         id: `clientGameHud-${ED}`,
+         id: `clientGameHud-${pU}`,
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L69)

```diff
-       return (0, nD.h)(FD(DD))
+       return (0, sU.d)(KU(UU))
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L80)

```diff
-     const bD = new nD.d;
+     const rU = new sU.b;
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L83)

```diff
-       const DD = (0, nD.h)(bD);
+       const UU = (0, sU.d)(rU);
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L87)

```diff
-           "--top-hud-floor": `${DD}px`
+           "--top-hud-floor": `${UU}px`
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L95)

```diff
-   43031: (DD, ED, aD) => {
+   43284: (UU, pU, aU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L99-L101` → after: `L98-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L98-L101) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L99-L101)

```diff
-       g: () => tD,
-       k: () => PD,
-       l: () => ND
+       h: () => FU,
+       i: () => PU,
+       l: () => lU,
+       m: () => RU
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L103-L104` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L103-L104) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L103-L104)

```diff
-     var cD = aD(70),
-       mD = aD(1399),
+     var EU = aU(76),
+       cU = aU(1423),
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L106-L112` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L106-L111) · [Before (L106-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L106-L112)

```diff
-       TD = aD(5815),
-       vD = aD(4967),
-       nD = aD(7174),
-       sD = aD(28),
-       ID = aD(2797),
-       uD = aD(44),
-       yD = aD(43035),
+       dU = aU(5093),
+       HU = aU(7258),
+       sU = aU(31),
+       hU = aU(2791),
+       DU = aU(43),
+       vU = aU(43288),
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L114-L122` → after: `L113-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L113-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L113-L122) · [Before (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L114-L122)

```diff
-       CD = aD(25),
-       FD = aD(2734),
-       jD = aD(1934),
-       VD = aD(13760),
-       eD = aD(2759),
-       bD = aD(1522),
-       WD = aD(43042),
-       wD = aD(40291),
-       MD = aD(1435);
+       nU = aU(28),
+       MU = aU(2724),
+       KU = aU(1944),
+       VU = aU(13949),
+       bU = aU(2746),
+       CU = aU(1609),
+       rU = aU(43296),
+       TU = aU(1199),
+       fU = aU(40552),
+       WU = aU(1455);
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L129)

```diff
-       } = (0, CD.n)(["loadingOverlayVisible", "menuStack"]), aD = (0, nD.h)(), cD = (0, wD.e)();
+       } = (0, nU.o)(["loadingOverlayVisible", "menuStack"]), aU = (0, HU.e)(), EU = (0, fU.e)();
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L159-L161` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L159-L161) · [Before (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L159-L161)

```diff
-       } = (0, CD.n)(["isTouchScreen"]), ED = (0, jD.v)();
-       (0, TD.e)();
-       const aD = (0, vD.l)("showBasicMovementControls"),
+       } = (0, nU.o)(["isTouchScreen"]), pU = (0, KU.z)();
+       (0, TU.l)();
+       const aU = (0, dU.h)("showBasicMovementControls"),
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L170)

```diff
-         nD("movement" === mD && (0, jD.j)() ? "padActions" : "done")
+         HU("movement" === cU && (0, KU.m)() ? "padActions" : "done")
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L172)

```diff
-       const FD = (0, yD.j)() > 2,
+       const MU = (0, vU.d)() > 2,
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L176)

```diff
-       (0, WD.h)(!FD && !SD && VD, bD), (0, WD.h)(!FD && !SD && eD);
+       (0, rU.g)(!MU && !AU && VU, CU), (0, rU.g)(!MU && !AU && bU);
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L179)

```diff
-         wD && !SD && sD.l.Ou("controlsTutorialShown", "movement")
+         fU && !AU && sU.n.Ov("controlsTutorialShown", "movement")
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L204)

```diff
-       const DD = (0, jD.v)();
+       const UU = (0, KU.z)();
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L238)

```diff
-       } = (0, bD.H)(), cD = (0, vD.l)("useInventory");
+       } = (0, CU.J)(), EU = (0, dU.h)("useInventory");
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L281)

```diff
-       } = (0, CD.n)(["isTouchScreen"]), mD = (0, jD.v)(), kD = (0, eD.c)("OpenShop"), TD = (0, wD.e)(), [nD, yD] = (0, cD.useState)(!1);
+       } = (0, nU.o)(["isTouchScreen"]), cU = (0, KU.z)(), XU = (0, bU.c)("OpenShop"), HU = (0, fU.e)(), [vU, MU] = (0, EU.useState)(!1);
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L285-L286` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L285-L286) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L285-L286)

```diff
-       const FD = `SeenShopControls|${(0,SD.h)("connectedGame",(DD=>DD.gameNameWithVariation))}`,
-         bD = () => (!(0, jD.j)() || null !== (0, VD.c)("OpenShop")) && !uD.h.getItem(FD) && ID.e.get("shopInfo") && !ED,
+       const CU = `SeenShopControls|${(0,AU.j)("connectedGame",(UU=>UU.gameNameWithVariation))}`,
+         rU = () => (!(0, KU.m)() || null !== (0, VU.d)("OpenShop")) && !DU.g.getItem(CU) && hU.e.get("shopInfo") && !pU,
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L289)

```diff
-         WD && !uD.h.getItem(FD) && (uD.h.setItem(FD, !0), (0, jD.j)() || sD.l.Ou("showShopTouchTutorial"))
+         TU && !DU.g.getItem(CU) && (DU.g.setItem(CU, !0), (0, KU.m)() || sU.n.Ov("showShopTouchTutorial"))
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L291)

```diff
-         const DD = sD.l.subscribe("showShopTutorial", (() => {
+         const UU = sU.n.subscribe("showShopTutorial", (() => {
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L295) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L295)

```diff
-           sD.l.unsubscribe(DD)
+           sU.n.unsubscribe(UU)
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L297)

```diff
-       }), [ED]), (0, vD.k)("currencyAmounts", (DD => {
+       }), [pU]), (0, dU.g)("currencyAmounts", (UU => {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L323)

```diff
-   40291: (DD, ED, aD) => {
+   40552: (UU, pU, aU) => {
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L329-L330` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L329-L330) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L329-L330)

```diff
-       mD = aD(7321),
-       kD = aD(7316);
+       cU = aU(5625),
+       XU = aU(7397);
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L333-L334` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L333-L334) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L333-L334)

```diff
-       const DD = (0, kD.q)(),
-         ED = (0, cD.h)("replay", (DD => null !== DD));
+       const UU = (0, XU.n)(),
+         pU = (0, EU.j)("replay", (UU => null !== UU));
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L340-L341` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L340-L341) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L340-L341)

```diff
-         ED = (0, mD.i)(kD.i),
-         aD = (0, cD.h)("connectedGame", (DD => DD.replay));
+         pU = (0, cU.d)(XU.h),
+         aU = (0, EU.j)("connectedGame", (UU => UU.replay));
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L345)

```diff
-   43112: (DD, ED, aD) => {
+   43356: (UU, pU, aU) => {
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L348-L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L350) · [Before (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L348-L350)

```diff
-       g: () => CD,
-       j: () => bD,
-       k: () => VD,
+       i: () => bU,
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L352-L353` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L352-L353) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L352-L353)

```diff
-       n: () => jD,
-       o: () => SD
+       p: () => VU,
+       s: () => nU
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L355-L356` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L355-L356) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L355-L356)

```diff
-     var cD = aD(70),
-       mD = aD(1399),
+     var EU = aU(76),
+       cU = aU(1423),
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L358-L364` → after: `L358-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L358-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L358-L364) · [Before (L358-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L358-L364)

```diff
-       TD = aD(43105),
-       vD = aD(28),
-       nD = aD(4945),
-       sD = aD(1598),
-       ID = aD(7116),
-       uD = aD(43121),
-       yD = aD(1435);
+       dU = aU(43353),
+       HU = aU(31),
+       sU = aU(5065),
+       hU = aU(1666),
+       DU = aU(7209),
+       vU = aU(43358),
+       AU = aU(1455);
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L368-L369` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L368-L369) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L368-L369)

```diff
-       return (0, cD.useLayoutEffect)((() => (TD.k.set(DD, aD.current, ED), () => {
-         TD.k.set(DD, null)
+       return (0, EU.useLayoutEffect)((() => (dU.l.set(UU, aU.current, pU), () => {
+         dU.l.set(UU, null)
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L393)

```diff
-         return (0, cD.useEffect)((() => (vD.l.Ou(ID.c), ID.r)), []), (0, yD.jsx)("div", {
+         return (0, EU.useEffect)((() => (HU.n.Ov(DU.d), DU.q)), []), (0, AU.jsx)("div", {
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L395)

```diff
-           className: kD()("TouchKeyHit", `TouchSlot${aD}`, sD, {
+           className: XU()("TouchKeyHit", `TouchSlot${aU}`, hU, {
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L414` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L414) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L414)

```diff
-         ED.current && (ED.current = !1, (0, nD.w)(DD, !1, {
+         pU.current && (pU.current = !1, (0, sU.z)(UU, !1, {
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L423)

```diff
-         (0, sD.i)(aD.currentTarget, ED), DD(ED, aD.nativeEvent)
+         (0, hU.f)(aU.currentTarget, pU), UU(pU, aU.nativeEvent)
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L437) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L437)

```diff
-           ED && aD.current && (0, nD.w)(DD, !1, cD), aD.current = ED, (0, nD.w)(DD, ED, cD)
+           pU && aU.current && (0, sU.z)(UU, !1, EU), aU.current = pU, (0, sU.z)(UU, pU, EU)
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L440)

```diff
-           aD.current && (mD.current && (0, sD.i)(mD.current, !1), kD(!1, {
+           aU.current && (cU.current && (0, hU.f)(cU.current, !1), XU(!1, {
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L448` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L448) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L448)

```diff
-       const vD = (0, uD.c)(TD, {
+       const HU = (0, vU.d)(dU, {
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L465)

```diff
-         }, `${DD.id}:${mD}`)
+         }, `${UU.id}:${cU}`)
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L469)

```diff
-   40062: (DD, ED, aD) => {
+   40325: (UU, pU, aU) => {
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L471` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L471) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L471)

```diff
-       e: () => kD
+       c: () => XU
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L473-L474` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L473-L474) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L473-L474)

```diff
-     var cD = aD(7705),
-       mD = aD(7689);
+     var EU = aU(7820),
+       cU = aU(7807);
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L485)

```diff
-       return (0, mD.c)(!0, aD, kD, nD), (0, cD.d)(vD, aD), aD || TD ? ED : null
+       return (0, cU.e)(!0, aU, XU, sU), (0, EU.b)(HU, aU), aU || dU ? pU : null
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L488)

```diff
-   43042: (DD, ED, aD) => {
+   43296: (UU, pU, aU) => {
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L491-L492` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L491-L492) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L491-L492)

```diff
-       h: () => vD,
-       i: () => sD
+       g: () => sU,
+       h: () => DU
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L494)

```diff
-     var cD = aD(70);
+     var EU = aU(76);
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L505-L512` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L514) · [Before (L505-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L505-L512)

```diff
-       (0, cD.useEffect)((() => DD ? function() {
-         const DD = {
-           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
-         };
-         return mD.add(DD), TD(), () => {
-           mD.delete(DD) && TD()
-         }
-       }(ED) : void 0), [DD, ED]), (0, cD.useEffect)((() => {
+       (0, EU.useEffect)((() => UU ? HU(pU) : void 0), [UU, pU]), (0, EU.useEffect)((() => {
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L543` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L545) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L543)

```diff
-   43121: (DD, ED, aD) => {
+   43358: (UU, pU, aU) => {
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L545` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L547) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L545)

```diff
-       c: () => TD
+       d: () => dU
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L547` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L549) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L547)

```diff
-     var cD = aD(70);
+     var EU = aU(76);
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L603` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L605) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L603)

```diff
-   43139: (DD, ED, aD) => {
+   43388: (UU, pU, aU) => {
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L605-L607` → after: `L607-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L607-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L607-L609) · [Before (L605-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L605-L607)

```diff
-       b: () => TD,
-       e: () => mD,
-       i: () => kD
+       c: () => dU,
+       d: () => cU,
+       g: () => XU
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L609` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L611) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L609)

```diff
-     var cD = aD(70);
+     var EU = aU(76);
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L620` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L622) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L620)

```diff
-       return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
+       return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L629` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L631) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L629)

```diff
-           aD((ED => (null === ED || void 0 === ED ? void 0 : ED.endsAt) === DD && ED.value === cD ? ED : {
+           aU((pU => (null === pU || void 0 === pU ? void 0 : pU.endsAt) === UU && pU.value === EU ? pU : {
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L648` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L650) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L648)

```diff
-   13760: (DD, ED, aD) => {
+   13949: (UU, pU, aU) => {
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L652` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L653-L654) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L652)

```diff
-       h: () => vD
+       h: () => sU,
+       j: () => HU
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L654-L657` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L656-L659) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L654-L657)

```diff
-     aD(28);
-     var cD = aD(2765),
-       mD = aD(1953),
-       kD = aD(1934);
+     aU(31);
+     var EU = aU(2751),
+       cU = aU(1961),
+       XU = aU(1944);
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L660` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L662) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L660)

```diff
-         return (0, kD.j)() && null !== (ED = null === (aD = (0, mD.d)()) || void 0 === aD ? void 0 : aD.getGlyphForNoaAction(DD)) && void 0 !== ED ? ED : null
+         return (0, XU.m)() && null !== (pU = null === (aU = (0, cU.g)()) || void 0 === aU ? void 0 : aU.getGlyphForNoaAction(UU)) && void 0 !== pU ? pU : null
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L664` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L666) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L664)

```diff
-     kD.c, cD.e, cD.d
+     XU.e, EU.h, EU.d
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L666` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L668) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L666)

```diff
-   13602: (DD, ED, aD) => {
+   13782: (UU, pU, aU) => {
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L668` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L670) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L668)

```diff
-       e: () => kD,
+       c: () => XU,
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L686` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L688) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L686)

```diff
-   66846: (DD, ED, aD) => {
+   67290: (UU, pU, aU) => {
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L691-L693` → after: `L693-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L693-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L693-L695) · [Before (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L691-L693)

```diff
-     var mD = aD(70),
-       kD = aD(4997),
-       TD = aD(1399),
+     var cU = aU(76),
+       XU = aU(5128),
+       dU = aU(1423),
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L695-L703` → after: `L697-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L697-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L697-L711) · [Before (L695-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L695-L703)

```diff
-       nD = aD(25),
-       sD = aD(1934),
-       ID = aD(44),
-       uD = aD(1522),
-       yD = aD(43031),
-       SD = aD(2e3),
-       CD = aD(28);
-     var FD = aD(66848),
-       jD = aD(66851);
+       sU = aU(28),
+       hU = aU(1944),
+       DU = aU(43),
+       vU = aU(1609),
+       AU = aU(43284),
+       nU = aU(2010),
+       MU = aU(31);
+ 
+     function KU(UU, pU, aU, EU, cU) {
+       const XU = aU / 3,
+         dU = UU => Math.min(2, Math.max(0, Math.floor(UU / XU)));
+       return 3 * dU(cU - pU) + 2 - dU(EU - UU)
+     }
+     var VU = aU(67296),
+       bU = aU(67302);
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L712` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L720) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L712)

```diff
-       return (0, jD.b)(ED, aD, {
+       return (0, bU.d)(pU, aU, {
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L726-L730` → after: `L734-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L734-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L734-L747) · [Before (L726-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L726-L730)

```diff
-       return function(DD, ED, aD, cD, mD) {
-         const kD = aD / 3,
-           TD = DD => Math.min(2, Math.max(0, Math.floor(DD / kD)));
-         return 3 * TD(mD - ED) + 2 - TD(cD - DD)
-       }(DD.santaMarketMinX, DD.santaMarketMinZ, DD.santaMarketSize, ED, aD)
+       return KU(UU.santaMarketMinX, UU.santaMarketMinZ, UU.santaMarketSize, pU, aU)
+     }
+ 
+     function WU(UU, pU, aU, EU, cU) {
+       if (UU >= 0) {
+         const pU = 100 / 3,
+           [XU, dU] = TU(UU);
+         if (aU >= XU - cU && aU <= XU + pU + cU && EU >= dU - cU && EU <= dU + pU + cU) return UU
+       }
+       return pU
+     }
+ 
+     function qU(UU) {
+       return UU - VU.c
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L754-L761` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L771) · [Before (L754-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L754-L761)

```diff
-           ID = function(DD, ED, aD, cD, mD) {
-             if (DD >= 0) {
-               const ED = 100 / 3,
-                 [kD, TD] = bD(DD);
-               if (aD >= kD - mD && aD <= kD + ED + mD && cD >= TD - mD && cD <= TD + ED + mD) return DD
-             }
-             return ED
-           }(sD, cD, ED, aD, 1.5 * TD);
+           DU = WU(hU, EU, pU, aU, 1.5 * dU);
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L766` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L776) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L766)

```diff
-           sD >= 0 && kD - (null !== (uD = this.bannerAt[ID]) && void 0 !== uD ? uD : -1 / 0) >= 8e3 ? (this.bannerAt[ID] = kD, this.bannerSeq++, this.setBanner({
+           hU >= 0 && XU - (null !== (vU = this.bannerAt[DU]) && void 0 !== vU ? vU : -1 / 0) >= 8e3 ? (this.bannerAt[DU] = XU, this.bannerSeq++, this.setBanner({
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L770` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L780) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L770)

```diff
-           })) : (null !== (yD = null === (SD = this.getBanner()) || void 0 === SD ? void 0 : SD.key) && void 0 !== yD ? yD : ED) !== ED && this.setBanner(null)
+           })) : (null !== (AU = null === (nU = this.getBanner()) || void 0 === nU ? void 0 : nU.key) && void 0 !== AU ? AU : pU) !== pU && this.setBanner(null)
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L779` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L789) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L779)

```diff
-         null === DD && null === this.banner || (this.banner = DD, CD.l.Ou(wD, DD))
+         null === UU && null === this.banner || (this.banner = UU, MU.n.Ov(lU, UU))
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L794` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L804) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L794)

```diff
-         hat: null !== (aD = DD.santaHintHat) && void 0 !== aD ? aD : null
+         hat: null !== (aU = UU.santaHintHat) && void 0 !== aU ? aU : null
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L820` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L842) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L820)

```diff
-         this.shown = null, this.count = 0, this.Zk = null, this.hideTimer = null
+         this.shown = null, this.count = 0, this.BX = null, this.hideTimer = null
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L823` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L845) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L823)

```diff
-         this.clearTimers(), this.Zk = setTimeout((() => {
+         this.clearTimers(), this.BX = setTimeout((() => {
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L825` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L847) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L825)

```diff
-           this.Zk = null;
+           this.BX = null;
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L829-L840` → after: `L851-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L851-L852) · [Before (L829-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L829-L840)

```diff
-           } = function(DD, ED) {
-             if ("caught" === DD || "coaled" === DD) return {
-               tip: DD,
-               next: ED
-             };
-             const aD = ED % GD.length;
-             return {
-               tip: GD[aD],
-               next: aD + 1
-             }
-           }(DD, null !== (ED = ID.h.getItem(tD)) && void 0 !== ED ? ED : 0);
-           "gifted" === DD && ID.h.setItem(tD, cD), this.showNow({
+           } = zU(UU, null !== (pU = DU.g.getItem(xU)) && void 0 !== pU ? pU : 0);
+           "gifted" === UU && DU.g.setItem(xU, EU), this.showNow({
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L871` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L883) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L871)

```diff
-         DD !== this.shown && (this.shown = DD, CD.l.Ou(KD, DD))
+         UU !== this.shown && (this.shown = UU, MU.n.Ov(BU, UU))
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L874` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L886) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L874)

```diff
-         this.Zk && (clearTimeout(this.Zk), this.Zk = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
+         this.BX && (clearTimeout(this.BX), this.BX = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L913-L914` → after: `L925-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L925-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L925-L926) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L913-L914)

```diff
-         const TD = Math.max(0, ED.awaySpeed) * ((null !== (cD = this.averageRoundTrip) && void 0 !== cD ? cD : 300) / 1e3);
-         return ED.distance + TD > 5 ? 0 : (this.state = "predicted", this.predictedAt = DD, 500 + (null !== (mD = this.averageRoundTrip) && void 0 !== mD ? mD : 0))
+         const dU = Math.max(0, pU.awaySpeed) * ((null !== (EU = this.averageRoundTrip) && void 0 !== EU ? EU : 300) / 1e3);
+         return pU.distance + dU > 5 ? 0 : (this.state = "predicted", this.predictedAt = UU, 500 + (null !== (cU = this.averageRoundTrip) && void 0 !== cU ? cU : 0))
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L929` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L941) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L929)

```diff
-         return !("predicted" !== this.state || DD - this.predictedAt < 1200 + (null !== (ED = this.averageRoundTrip) && void 0 !== ED ? ED : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(DD, DD - this.predictedAt), !0)
+         return !("predicted" !== this.state || UU - this.predictedAt < 1200 + (null !== (pU = this.averageRoundTrip) && void 0 !== pU ? pU : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(UU, UU - this.predictedAt), !0)
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L941` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L953) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L941)

```diff
-         }), null !== (DD = this.averageRoundTrip) && void 0 !== DD ? DD : 0);
+         }), null !== (UU = this.averageRoundTrip) && void 0 !== UU ? UU : 0);
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L952` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L964) · [Before (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L952)

```diff
-         this.averageRoundTrip = null === this.averageRoundTrip ? aD : this.averageRoundTrip + .3 * (aD - this.averageRoundTrip), this.recentRoundTrips.push({
+         this.averageRoundTrip = null === this.averageRoundTrip ? aU : this.averageRoundTrip + .3 * (aU - this.averageRoundTrip), this.recentRoundTrips.push({
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L993` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1020) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L993)

```diff
-           this.stopRing(), this.ring = DD, this.ringFill = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.querySelector(".SecretSantaRingFill")) && void 0 !== ED ? ED : null;
+           this.stopRing(), this.ring = UU, this.ringFill = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SecretSantaRingFill")) && void 0 !== pU ? pU : null;
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1005` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1032) · [Before (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1005)

```diff
-         this.district.reset(), this.tips.clear(), this.Ou({
+         this.district.reset(), this.tips.clear(), this.Ov({
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1016` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1043) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1016)

```diff
-         DD !== this.view.bells && this.Ou({
+         UU !== this.view.bells && this.Ov({
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1027` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1054) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1027)

```diff
-         kD !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Ou({
+         XU !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Ov({
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1040` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1067) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1040)

```diff
-           vD = null !== (ED = DD.santaStatusTreeLitInMs) && void 0 !== ED ? ED : null,
+           HU = null !== (pU = UU.santaStatusTreeLitInMs) && void 0 !== pU ? pU : null,
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1043-L1044` → after: `L1070-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1070-L1071) · [Before (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1043-L1044)

```diff
-           ID = sD && 0 === this.view.rushBannerAt ? cD : this.view.rushBannerAt;
-         this.Ou({
+           DU = hU && 0 === this.view.rushBannerAt ? EU : this.view.rushBannerAt;
+         this.Ov({
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1061` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1088) · [Before (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1061)

```diff
-         const aD = this.wrap.Wy(performance.now(), DD, ED);
+         const aU = this.wrap.bA(performance.now(), UU, pU);
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1077` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1104) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1077)

```diff
-         })) && void 0 !== ED ? ED : null
+         })) && void 0 !== pU ? pU : null
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1086-L1099` → after: `L1113-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1113-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1113-L1116) · [Before (L1086-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1086-L1099)

```diff
-         const [mD, kD] = eD(aD, ED[0], ED[2]), TD = Math.min(100, Math.max(0, mD)), vD = Math.min(100, Math.max(0, kD)), nD = Math.min(95, Math.max(5, TD)), sD = Math.min(95, Math.max(5, vD)), ID = Math.round(180 * function(DD) {
-           return DD - FD.f
-         }(DD) / Math.PI), uD = `${nD.toFixed(1)}% ${sD.toFixed(1)}% ${ID}`;
-         uD !== this.drawnArrow && (this.drawnArrow = uD, this.arrow.style.left = `${nD.toFixed(1)}%`, this.arrow.style.top = `${sD.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${ID}deg)`), this.district.update(aD, TD, vD, WD(aD, ED[0], ED[2]), this.ma … [truncated]
-         const yD = "hunting" === (null === cD || void 0 === cD ? void 0 : cD.santaHintState) ? cD : null,
-           SD = null !== yD && function(DD, ED) {
-             let [aD, , cD] = ED;
-             const {
-               santaHintCircleX: mD,
-               santaHintCircleZ: kD,
-               santaHintCircleR: TD
-             } = DD;
-             return null !== mD && null !== kD && TD > 0 && Math.hypot(aD - mD, cD - kD) <= TD
-           }(yD, ED);
+         const [cU, XU] = rU(aU, pU[0], pU[2]), dU = Math.min(100, Math.max(0, cU)), HU = Math.min(100, Math.max(0, XU)), sU = Math.min(95, Math.max(5, dU)), hU = Math.min(95, Math.max(5, HU)), DU = Math.round(180 * qU(UU) / Math.PI), vU = `${sU.toFixed(1)}% ${hU.toFixed(1)}% ${DU … [truncated]
+         vU !== this.drawnArrow && (this.drawnArrow = vU, this.arrow.style.left = `${sU.toFixed(1)}%`, this.arrow.style.top = `${hU.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${DU}deg)`), this.district.update(aU, dU, HU, fU(aU, pU[0], pU[2]), this.ma … [truncated]
+         const AU = "hunting" === (null === EU || void 0 === EU ? void 0 : EU.santaHintState) ? EU : null,
+           nU = null !== AU && kU(AU, pU);
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1107` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1124) · [Before (L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1107)

```diff
-         this.view = DD, document.body.classList.toggle(JD, DD.shown), document.body.classList.toggle(XD, DD.shown && 0 !== DD.naughtyEndsAt), DD.shown && (this.clearFinishEnd(), document.body.classList.add(RD)), CD.l.Ou(BD, DD, !0)
+         this.view = UU, document.body.classList.toggle(iU, UU.shown), document.body.classList.toggle(eU, UU.shown && 0 !== UU.naughtyEndsAt), UU.shown && (this.clearFinishEnd(), document.body.classList.add(jU)), MU.n.Ov(SU, UU, !0)
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1111` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1128) · [Before (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1111)

```diff
-           this.endTimer = null, this.wrap.stop(), this.Ou({
+           this.endTimer = null, this.wrap.stop(), this.Ov({
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1184` → after: `L1201-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1201-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1201-L1211) · [Before (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1184)

```diff
-       return 0 === DD || ED - DD > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? ED : Math.min(DD, ED)
+       return 0 === UU || pU - UU > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? pU : Math.min(UU, pU)
+     }
+ 
+     function kU(UU, pU) {
+       let [aU, , EU] = pU;
+       const {
+         santaHintCircleX: cU,
+         santaHintCircleZ: XU,
+         santaHintCircleR: dU
+       } = UU;
+       return null !== cU && null !== XU && dU > 0 && Math.hypot(aU - cU, EU - XU) <= dU
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1186` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1213) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1186)

```diff
-     var zD = aD(1435);
+     var oU = aU(1455);
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1194` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1221) · [Before (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1194)

```diff
-         } = (0, nD.n)(["isTouchScreen"]), cD = (0, sD.v)(), {
+         } = (0, sU.o)(["isTouchScreen"]), EU = (0, hU.z)(), {
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1196` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1223) · [Before (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1196)

```diff
-         } = (0, uD.H)(), TD = (0, SD.i)(BD, ED.getView()).shown, CD = (0, yD.k)(), [FD] = (0, mD.useState)((() => {
+         } = (0, vU.J)(), dU = (0, nU.e)(SU, pU.getView()).shown, MU = (0, AU.l)(), [KU] = (0, cU.useState)((() => {
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1198` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1225) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1198)

```diff
-           return null !== (DD = ID.h.getItem(fD)) && void 0 !== DD ? DD : 0
+           return null !== (UU = DU.g.getItem(gU)) && void 0 !== UU ? UU : 0
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1209` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1236) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1209)

```diff
-           !MD || CD || WD.current || (WD.current = !0, ID.h.setItem(fD, FD + 1))
+           !WU || MU || TU.current || (TU.current = !0, DU.g.setItem(gU, KU + 1))
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1211-L1212` → after: `L1238-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1238-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1238-L1239) · [Before (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1211-L1212)

```diff
-           !jD && eD && TD && wD && (ED.tips.show("give"), ID.h.setItem(fD, FD + 1), VD(!0))
-         }), [jD, eD, TD, wD, ED, FD]), (0, yD.l)(MD ? "secretSanta" : null, CD, (() => {
+           !VU && CU && dU && fU && (pU.tips.show("give"), DU.g.setItem(gU, KU + 1), bU(!0))
+         }), [VU, CU, dU, fU, pU, KU]), (0, AU.m)(WU ? "secretSanta" : null, MU, (() => {
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1218` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1245) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1218)

```diff
-           children: [(0, zD.jsx)(yD.g, {}), (0, zD.jsx)(yD.b, {
+           children: [(0, oU.jsx)(AU.i, {}), (0, oU.jsx)(AU.d, {
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1221` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1248) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1221)

```diff
-           }), (0, zD.jsx)(yD.b, {
+           }), (0, oU.jsx)(AU.d, {
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1224` → after: `L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1251) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1224)

```diff
-           }), cD && (0, zD.jsx)(yD.b, {
+           }), EU && (0, oU.jsx)(AU.d, {
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1230-L1233` → after: `L1257-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1257-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1257-L1260) · [Before (L1230-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1230-L1233)

```diff
-     var hD = aD(85),
-       YD = aD(1911),
-       UD = aD(43112),
-       pD = aD(7116);
+     var wU = aU(89),
+       OU = aU(1932),
+       Up = aU(43356),
+       pp = aU(7209);
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1243` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1270) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1243)

```diff
-       const cD = (0, SD.i)(BD, ED.getView()).shown,
+       const EU = (0, nU.e)(SU, pU.getView()).shown,
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1246-L1247` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1273-L1274) · [Before (L1246-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1246-L1247)

```diff
-         } = (0, nD.n)(["clientEscMenuOptions"]),
-         TD = kD.touchActionButtons ? UD.g.Context : UD.g.Primary,
+         } = (0, sU.o)(["clientEscMenuOptions"]),
+         dU = XU.touchActionButtons ? Up.d.Context : Up.d.Primary,
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1249` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1276) · [Before (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1249)

```diff
-       return (0, SD.e)(pD.c, (() => {
+       return (0, nU.c)(pp.d, (() => {
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1264-L1265` → after: `L1291-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1291-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1291-L1292) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1264-L1265)

```diff
-       } = (0, uD.H)();
-       return (0, zD.jsx)(UD.e, {
+       } = (0, vU.J)();
+       return (0, oU.jsx)(Up.b, {
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1270` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1297) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1270)

```diff
-         ...(0, UD.k)((DD => {
+         ...(0, Up.i)((UU => {
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1273` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1300) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1273)

```diff
-         children: (0, zD.jsx)(YD.e, {
+         children: (0, oU.jsx)(OU.d, {
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1278` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1305) · [Before (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1278)

```diff
-     var dD = aD(879);
+     var Xp = aU(951);
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1285` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1312) · [Before (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1285)

```diff
-       const vD = kD > 0 ? (cD * ED[0] + mD * ED[2]) / kD : 0;
+       const HU = XU > 0 ? (EU * pU[0] + cU * pU[2]) / XU : 0;
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1295` → after: `L1322-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1322-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1322-L1350) · [Before (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1295)

```diff
-       aE = dD.f.hC * dD.f.playerEyeToHeightRatio;
+       sp = Xp.f.QM * Xp.f.playerEyeToHeightRatio;
+ 
+     function hp(UU, pU, aU, EU) {
+       var cU, XU;
+       let dU = null,
+         HU = 1 / 0;
+       for (const sU of aU) {
+         const aU = dp(UU, pU, sU.feet);
+         if (aU > 20) continue;
+         (aU < HU || aU === HU && null !== dU && sU.distance < dU.distance) && EU(sU) && (dU = sU, HU = aU)
+       }
+       return null !== (cU = null === (XU = dU) || void 0 === XU ? void 0 : XU.id) && void 0 !== cU ? cU : null
+     }
+ 
+     function Dp() {
+       const UU = [],
+ ... (13 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1304` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1359) · [Before (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1304)

```diff
-         const cD = this.shown && ED && !aD ? this.OC(DD, ED) : null;
+         const EU = this.shown && pU && !aU ? this.mM(UU, pU) : null;
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1332-L1351` → after: `L1387-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1387-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1387-L1396) · [Before (L1332-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1332-L1351)

```diff
-             if (aD.isLocalPlayer(kD) || !aD.isEntityInteractable(kD) || !aD.isEntityDrawn(kD) || !aD.readDrawnPosition(kD, cD)) return;
-             const TD = Math.hypot(cD[0] - ED[0], cD[1] - ED[1], cD[2] - ED[2]);
-             if (TD > 5 || DE(mD, DD.cameraDirection, cD) > 90) return;
-             const vD = this.feet[this.candidates.length] ??= [0, 0, 0];
-             vD[0] = cD[0], vD[1] = cD[1], vD[2] = cD[2], this.candidates.push({
-               id: kD,
-               feet: vD,
-               distance: TD
-             })
-           })),
-           function(DD, ED, aD, cD) {
-             var mD, kD;
-             let TD = null,
-               vD = 1 / 0;
-             for (const nD of aD) {
-               const aD = DE(DD, ED, nD.feet);
- ... (4 more removed lines; see GitHub link above)
+           if (aU.isLocalPlayer(XU) || !aU.isEntityInteractable(XU) || !aU.isEntityDrawn(XU) || !aU.readDrawnPosition(XU, EU)) return;
+           const dU = Math.hypot(EU[0] - pU[0], EU[1] - pU[1], EU[2] - pU[2]);
+           if (dU > 5 || dp(cU, UU.cameraDirection, EU) > 90) return;
+           const HU = this.feet[this.candidates.length] ??= [0, 0, 0];
+           HU[0] = EU[0], HU[1] = EU[1], HU[2] = EU[2], this.candidates.push({
+             id: XU,
+             feet: HU,
+             distance: dU
+           })
+         })), hp(UU.cameraPosition, UU.cameraDirection, this.candidates, (UU => this.canSee(cU, UU.feet)))
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1374-L1388` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1419) · [Before (L1374-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1374-L1388)

```diff
-         ED[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
-           const DD = [],
-             ED = [];
-           for (let aD = 0; aD < 40; aD++) {
-             const cD = aD / 40 * Math.PI * 2,
-               [mD, kD] = [Math.cos(cD), Math.sin(cD)];
-             DD.push(.48 * mD, 0, .48 * kD, .66 * mD, 0, .66 * kD);
-             const [TD, vD] = [2 * aD, 2 * aD + 1], [nD, sD] = [(aD + 1) % 40 * 2, (aD + 1) % 40 * 2 + 1];
-             ED.push(TD, vD, sD, TD, sD, nD, TD, sD, vD, TD, nD, sD)
-           }
-           return {
-             positions: DD,
-             indices: ED
-           }
-         }(), {
+         pU[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(Dp(), {
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1400-L1404` → after: `L1431-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1431-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1431-L1435) · [Before (L1400-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1400-L1404)

```diff
-     var mE = aD(43128),
-       kE = aD(7400),
-       TE = aD(1450),
-       vE = aD(1583),
-       nE = aD(43139);
+     var Ap = aU(43370),
+       np = aU(7462),
+       Mp = aU(1473),
+       Kp = aU(1651),
+       Vp = aU(43388);
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1443-L1444` → after: `L1474-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1474-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1474-L1475) · [Before (L1443-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1443-L1444)

```diff
-       } = (0, uD.H)(), cD = (0, nE.i)(ED);
-       return cD <= 0 ? null : (0, zD.jsxs)(vE.c, {
+       } = (0, vU.J)(), EU = (0, Vp.g)(pU);
+       return EU <= 0 ? null : (0, oU.jsxs)(Kp.e, {
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1450` → after: `L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1481) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1450)

```diff
-           children: [(0, zD.jsx)(YD.e, {
+           children: [(0, oU.jsx)(OU.d, {
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1489-L1511` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1520-L1521) · [Before (L1489-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1489-L1511)

```diff
-         } = (0, uD.H)(), cD = (0, SD.i)(wD, ED.district.getBanner()), [kD, TD] = (0, mD.useState)(null), nD = function(DD) {
-           const [ED, aD] = (0, mD.useState)(-1);
-           return (0, mD.useEffect)((() => {
-             if (!DD) return;
-             const {
-               seq: ED,
-               element: cD
-             } = DD, mD = () => {
-               const DD = null === cD.nextElementSibling;
-               return DD && aD(ED), DD
-             };
-             if (mD() || !cD.parentElement) return;
-             const kD = new MutationObserver((() => {
-               mD() && kD.disconnect()
-             }));
-             return kD.observe(cD.parentElement, {
- ... (7 more removed lines; see GitHub link above)
+         } = (0, vU.J)(), EU = (0, nU.e)(lU, pU.district.getBanner()), [XU, dU] = (0, cU.useState)(null), sU = Pp(XU);
+         return EU && EU.seq !== sU ? (0, oU.jsxs)(Kp.e, {
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1514` → after: `L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1524) · [Before (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1514)

```diff
-           className: vD()(jE, `District-${cD.key}`),
+           className: HU()(lp, `District-${EU.key}`),
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1522` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1532) · [Before (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1522)

```diff
-           children: [(0, zD.jsx)(vE.c, {
+           children: [(0, oU.jsx)(Kp.e, {
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1526` → after: `L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1536) · [Before (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1526)

```diff
-             children: (0, zD.jsx)(YD.e, {
+             children: (0, oU.jsx)(OU.d, {
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1529` → after: `L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1539) · [Before (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1529)

```diff
-           }), aD(`secretSantaHud:district_${cD.key}`)]
+           }), aU(`secretSantaHud:district_${EU.key}`)]
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1533` → after: `L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1566) · [Before (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1533)

```diff
-       WE = aD(1572);
+       Zp = aU(1639);
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1544` → after: `L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1577) · [Before (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1544)

```diff
-       } = (0, uD.H)();
+       } = (0, vU.J)();
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1546` → after: `L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1579) · [Before (L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1546)

```diff
-         className: vD()("SecretSantaScarf", `Scarf-${ED}`, aD),
+         className: HU()("SecretSantaScarf", `Scarf-${pU}`, aU),
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1549` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1582) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1549)

```diff
-         }), cD(`secretSantaHud:scarfName_${ED}`)]
+         }), EU(`secretSantaHud:scarfName_${pU}`)]
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1566` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1599) · [Before (L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1566)

```diff
-       } = (0, uD.H)();
+       } = (0, vU.J)();
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1568` → after: `L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1601) · [Before (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1568)

```diff
-         className: vD()("SecretSantaHat", `Hat-${ED}`, aD),
+         className: HU()("SecretSantaHat", `Hat-${pU}`, aU),
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1574` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1607) · [Before (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1574)

```diff
-         }), cD(`secretSantaHud:hatName_${ED}`)]
+         }), EU(`secretSantaHud:hatName_${pU}`)]
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1585` → after: `L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1618) · [Before (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1585)

```diff
-       } = (0, uD.H)();
+       } = (0, vU.J)();
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1587-L1588` → after: `L1620-L1621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1620-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1620-L1621) · [Before (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1587-L1588)

```diff
-         className: vD()("SecretSantaDistrictName", void 0 !== ED && `District-${ED}`, aD),
-         children: [(0, zD.jsx)(YD.e, {
+         className: HU()("SecretSantaDistrictName", void 0 !== pU && `District-${pU}`, aU),
+         children: [(0, oU.jsx)(OU.d, {
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1590` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1623) · [Before (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1590)

```diff
-         }), " ", void 0 !== ED ? cD(`secretSantaHud:district_${ED}`) : "?"]
+         }), " ", void 0 !== pU ? EU(`secretSantaHud:district_${pU}`) : "?"]
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1601` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1634) · [Before (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1601)

```diff
-       } = (0, uD.H)();
+       } = (0, vU.J)();
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1651` → after: `L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1684) · [Before (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1651)

```diff
-         } = (0, uD.H)(), CD = (0, bE.j)("hiddenPlayerNames"), FD = null !== (ED = null === nD || void 0 === nD ? void 0 : nD.santaHintState) && void 0 !== ED ? ED : "none", jD = null !== (aD = null === nD || void 0 === nD ? void 0 : nD.santaHintTargetName) && void 0 !== aD ? aD : … [truncated]
+         } = (0, vU.J)(), MU = (0, Ip.l)("hiddenPlayerNames"), KU = null !== (pU = null === sU || void 0 === sU ? void 0 : sU.santaHintState) && void 0 !== pU ? pU : "none", VU = null !== (aU = null === sU || void 0 === sU ? void 0 : sU.santaHintTargetName) && void 0 !== aU ? aU : … [truncated]
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1653-L1668` → after: `L1686-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1686-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1686-L1688) · [Before (L1653-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1653-L1668)

```diff
-           children: (0, WE.f)(jD, CD)
-         }), eD = "hunting" === FD && null !== nD, bD = eD && !0 === nD.santaHintTreeLit, WD = function(DD, ED) {
-           const [aD, cD] = (0, mD.useState)(null);
-           ED && (null === aD || void 0 === aD ? void 0 : aD.contract) !== DD && cD({
-             contract: DD,
-             until: performance.now() + 1e4
-           });
-           const kD = (null === aD || void 0 === aD ? void 0 : aD.contract) === DD ? aD.until : 0,
-             TD = (0, nE.i)(kD);
-           0 !== kD && 0 === TD && cD({
-             contract: DD,
-             until: 0
-           });
-           return ED && TD > 0
-         }(null !== (cD = null === nD || void 0 === nD ? void 0 : nD.santaHintContract) && void 0 !== cD ? cD : 0, eD && nD.santaHintCircleR > 0 && !bD && !yD), wD = eD && !0 === nD.santaHintCatchUp, MD = PD(nD, TD);
-         let AD, ND = `${FD}-${null!==jD&&void 0!==jD?jD:""}`;
+           children: (0, Zp.d)(VU, MU)
+         }), CU = "hunting" === KU && null !== sU, rU = CU && !0 === sU.santaHintTreeLit, TU = ep(null !== (EU = null === sU || void 0 === sU ? void 0 : sU.santaHintContract) && void 0 !== EU ? EU : 0, CU && sU.santaHintCircleR > 0 && !rU && !AU), fU = CU && !0 === sU.santaHintCat … [truncated]
+         let qU, lU = `${KU}-${null!==VU&&void 0!==VU?VU:""}`;
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1671` → after: `L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1691) · [Before (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1671)

```diff
-           children: [(0, zD.jsx)(YD.e, {
+           children: [(0, oU.jsx)(OU.d, {
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1680` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1700) · [Before (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1680)

```diff
-           ND += `-scarf-${MD.scarf}-${null!==(GD=MD.hat)&&void 0!==GD?GD:""}`, AD = KE(SD("secretSantaHud:lookingFor", {
+           lU += `-scarf-${WU.scarf}-${null!==(RU=WU.hat)&&void 0!==RU?RU:""}`, qU = Sp(nU("secretSantaHud:lookingFor", {
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1689` → after: `L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1709) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1689)

```diff
-           ND += `-district-${null!==DD&&void 0!==DD?DD:"?"}`, AD = KE(SD("secretSantaHud:findIn", {
+           lU += `-district-${null!==UU&&void 0!==UU?UU:"?"}`, qU = Sp(nU("secretSantaHud:findIn", {
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1706` → after: `L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1726) · [Before (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1706)

```diff
-         return (0, zD.jsxs)(vE.c, {
+         return (0, oU.jsxs)(Kp.e, {
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1709` → after: `L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1729) · [Before (L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1709)

```diff
-           className: vD()("SecretSantaTarget", `State-${FD}`),
+           className: HU()("SecretSantaTarget", `State-${KU}`),
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1731` → after: `L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1765) · [Before (L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1731)

```diff
-       } = (0, uD.H)(), TD = (0, nE.i)(aD), [vD, nD] = (0, mD.useState)(null), [sD, ID] = (0, mD.useState)(null);
+       } = (0, vU.J)(), dU = (0, Vp.g)(aU), [HU, sU] = (0, cU.useState)(null), [hU, DU] = (0, cU.useState)(null);
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1737` → after: `L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1771) · [Before (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1737)

```diff
-           ID((aD => aD && aD.width === DD && aD.height === ED ? aD : {
+           DU((aU => aU && aU.width === UU && aU.height === pU ? aU : {
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1754` → after: `L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1788) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1754)

```diff
-             viewBox: `0 0 ${sD.width} ${sD.height}`,
+             viewBox: `0 0 ${hU.width} ${hU.height}`,
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1757` → after: `L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1791) · [Before (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1757)

```diff
-               d: `M${sD.width/2} 2H${sD.width-2}V${sD.height-2}H2V2Z`,
+               d: `M${hU.width/2} 2H${hU.width-2}V${hU.height-2}H2V2Z`,
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1768` → after: `L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1802) · [Before (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1768)

```diff
-           children: [(0, zD.jsx)(YD.e, {
+           children: [(0, oU.jsx)(OU.d, {
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1806` → after: `L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1840) · [Before (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1806)

```diff
-       } = (0, uD.H)(), {
+       } = (0, vU.J)(), {
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1811` → after: `L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1845) · [Before (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1811)

```diff
-         className: vD()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${ED}`),
+         className: HU()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${pU}`),
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1814` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1848) · [Before (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1814)

```diff
-           children: (0, zD.jsx)(YD.e, {
+           children: (0, oU.jsx)(OU.d, {
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1827-L1828` → after: `L1861-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1861-L1862) · [Before (L1827-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1827-L1828)

```diff
-         } = (0, uD.H)(), cD = (0, SD.i)(KD, ED.tips.getShown());
-         return cD ? (0, zD.jsxs)(vE.c, {
+         } = (0, vU.J)(), EU = (0, nU.e)(BU, pU.tips.getShown());
+         return EU ? (0, oU.jsxs)(Kp.e, {
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1837` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1871) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1837)

```diff
-           children: [(0, zD.jsx)(vE.c, {
+           children: [(0, oU.jsx)(Kp.e, {
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1841` → after: `L1875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1875) · [Before (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1841)

```diff
-             children: (0, zD.jsx)(YD.e, {
+             children: (0, oU.jsx)(OU.d, {
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1862` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1896) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1862)

```diff
-                 children: [(0, zD.jsx)(YD.e, {
+                 children: [(0, oU.jsx)(OU.d, {
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1867` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1901) · [Before (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1867)

```diff
-                 children: aD(`secretSantaHud:tip_${cD.tip}`)
+                 children: aU(`secretSantaHud:tip_${EU.tip}`)
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1880` → after: `L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1914) · [Before (L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1880)

```diff
-       } = (0, uD.H)();
+       } = (0, vU.J)();
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1917` → after: `L1951-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1951-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1951-L1975) · [Before (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1917)

```diff
-     var oE = aD(2734);
+     var gp = aU(2724);
+ 
+     function mp(UU, pU, aU, EU) {
+       if (!0 !== (null === UU || void 0 === UU ? void 0 : UU.santaStatusFirstMatch)) return null;
+       if (0 !== EU) return {
+         kind: "santaClose"
+       };
+       if ("lost" === (null === pU || void 0 === pU ? void 0 : pU.santaHintState)) return {
+         kind: "lost"
+       };
+       if (!pU || "hunting" !== pU.santaHintState || null === pU.santaHintTargetName) return {
+         kind: "blend"
+       };
+       if (null !== pU.santaHintScarf) return {
+         kind: "look",
+         scarf: pU.santaHintScarf
+ ... (9 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1928-L1951` → after: `L1986-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1986-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1986-L1987) · [Before (L1928-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1928-L1951)

```diff
-         } = (0, SD.i)(BD, ED.getView()), TD = function(DD, ED, aD, cD) {
-           if (!0 !== (null === DD || void 0 === DD ? void 0 : DD.santaStatusFirstMatch)) return null;
-           if (0 !== cD) return {
-             kind: "santaClose"
-           };
-           if ("lost" === (null === ED || void 0 === ED ? void 0 : ED.santaHintState)) return {
-             kind: "lost"
-           };
-           if (!ED || "hunting" !== ED.santaHintState || null === ED.santaHintTargetName) return {
-             kind: "blend"
-           };
-           if (null !== ED.santaHintScarf) return {
-             kind: "look",
-             scarf: ED.santaHintScarf
-           };
-           const mD = null === aD || void 0 === aD ? void 0 : aD.santaMarketDistricts[ED.santaHintDistrict];
- ... (8 more removed lines; see GitHub link above)
+         } = (0, nU.e)(SU, pU.getView()), dU = mp(aU, EU, cU, XU);
+         return dU ? (0, oU.jsxs)(Kp.e, {
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1957` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1993) · [Before (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1957)

```diff
-           children: [(0, zD.jsx)(YD.e, {
+           children: [(0, oU.jsx)(OU.d, {
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1976` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2012) · [Before (L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1976)

```diff
-       } = (0, uD.H)(), {
+       } = (0, vU.J)(), {
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1978` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2014) · [Before (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1978)

```diff
-       } = (0, nD.n)(["isTouchScreen"]), mD = (0, sD.v)();
+       } = (0, sU.o)(["isTouchScreen"]), cU = (0, hU.z)();
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1995-L1996` → after: `L2031-L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2031-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2031-L2032) · [Before (L1995-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1995-L1996)

```diff
-               className: vD()("SecretSantaDistrictName", `District-${ED.district}`),
-               children: [(0, zD.jsx)(YD.e, {
+               className: HU()("SecretSantaDistrictName", `District-${pU.district}`),
+               children: [(0, oU.jsx)(OU.d, {
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1998` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2034) · [Before (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1998)

```diff
-               }), " ", aD(`secretSantaHud:district_${ED.district}`)]
+               }), " ", aU(`secretSantaHud:district_${pU.district}`)]
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2038-L2039` → after: `L2074-L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2074-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2074-L2075) · [Before (L2038-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2038-L2039)

```diff
-         } = (0, uD.H)(), cD = (0, nE.i)(0 === ED ? 0 : ED + 4500);
-         return 0 === ED || 0 === cD ? null : (0, zD.jsxs)(vE.c, {
+         } = (0, vU.J)(), EU = (0, Vp.g)(0 === pU ? 0 : pU + 4500);
+         return 0 === pU || 0 === EU ? null : (0, oU.jsxs)(Kp.e, {
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2043` → after: `L2079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2079) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2043)

```diff
-           children: [(0, zD.jsx)(vE.c, {
+           children: [(0, oU.jsx)(Kp.e, {
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2047` → after: `L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2083) · [Before (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2047)

```diff
-             children: (0, zD.jsx)(YD.e, {
+             children: (0, oU.jsx)(OU.d, {
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2072` → after: `L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2108) · [Before (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2072)

```diff
-       } = (0, uD.H)(), mD = (0, nE.i)(ED);
+       } = (0, vU.J)(), cU = (0, Vp.g)(pU);
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2079` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2115) · [Before (L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2079)

```diff
-           children: (0, zD.jsx)(YD.e, {
+           children: (0, oU.jsx)(OU.d, {
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2111-L2129` → after: `L2147-L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2147-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2147-L2148) · [Before (L2111-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2111-L2129)

```diff
-       } = (0, uD.H)(), SD = null !== (ED = null === TD || void 0 === TD ? void 0 : TD.santaHintState) && void 0 !== ED ? ED : "none", CD = "hunting" === SD && TD ? TD.santaHintDistrict : -1, FD = null !== (aD = null === kD || void 0 === kD ? void 0 : kD.santaMarketDistricts) && v … [truncated]
-         const {
-           santaHintCircleX: aD,
-           santaHintCircleZ: cD,
-           santaHintCircleR: mD,
-           santaHintContract: kD
-         } = ED;
-         if (null === aD || null === cD || mD <= 0) return null;
-         const [TD, vD] = eD(DD, aD, cD), nD = 200 * mD / DD.santaMarketSize, sD = gE(TD), ID = Math.sqrt(Math.max(0, (nD / 2) ** 2 - (sD - TD) ** 2)), uD = gE(vD - ID >= 9 ? vD - ID : vD + ID);
-         return {
-           left: TD,
-           top: vD,
-           size: nD,
-           contract: kD,
-           badgeLeft: sD,
-           badgeTop: uD
- ... (3 more removed lines; see GitHub link above)
+       } = (0, vU.J)(), nU = null !== (pU = null === dU || void 0 === dU ? void 0 : dU.santaHintState) && void 0 !== pU ? pU : "none", MU = "hunting" === nU && dU ? dU.santaHintDistrict : -1, KU = null !== (aU = null === XU || void 0 === XU ? void 0 : XU.santaMarketDistricts) && v … [truncated]
+       return (0, oU.jsxs)(Kp.e, {
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2132` → after: `L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2151) · [Before (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2132)

```diff
-         className: vD()("SecretSantaMinimap", `State-${SD}`, {
+         className: HU()("SecretSantaMinimap", `State-${nU}`, {
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2143` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2162) · [Before (L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2143)

```diff
-             className: vD()("SecretSantaDistrict", `District-${DD}`, {
+             className: HU()("SecretSantaDistrict", `District-${UU}`, {
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2147` → after: `L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2166) · [Before (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2147)

```diff
-             children: [(0, zD.jsx)(vE.c, {
+             children: [(0, oU.jsx)(Kp.e, {
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2151` → after: `L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2170) · [Before (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2151)

```diff
-               children: (0, zD.jsx)(YD.e, {
+               children: (0, oU.jsx)(OU.d, {
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2156` → after: `L2175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2175) · [Before (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2156)

```diff
-               children: yD(`secretSantaHud:district_${DD}`)
+               children: AU(`secretSantaHud:district_${UU}`)
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2174` → after: `L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2193) · [Before (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2174)

```diff
-           children: (0, zD.jsx)(vE.c, {
+           children: (0, oU.jsx)(Kp.e, {
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2178` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2197) · [Before (L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2178)

```diff
-             children: (0, zD.jsx)(YD.e, {
+             children: (0, oU.jsx)(OU.d, {
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2188-L2191` → after: `L2207-L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2207-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2207-L2210) · [Before (L2188-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2188-L2191)

```diff
-               left: `${jD.left}%`,
-               top: `${jD.top}%`,
-               width: `${jD.size}%`,
-               height: `${jD.size}%`
+               left: `${VU.left}%`,
+               top: `${VU.top}%`,
+               width: `${VU.size}%`,
+               height: `${VU.size}%`
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2193` → after: `L2212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2212) · [Before (L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2193)

```diff
-           }, jD.contract), (0, zD.jsx)(vE.c, {
+           }, VU.contract), (0, oU.jsx)(Kp.e, {
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2198-L2199` → after: `L2217-L2218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2217-L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2217-L2218) · [Before (L2198-L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2198-L2199)

```diff
-               left: `${jD.badgeLeft}%`,
-               top: `${jD.badgeTop}%`
+               left: `${VU.badgeLeft}%`,
+               top: `${VU.badgeTop}%`
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2201` → after: `L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2220) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2201)

```diff
-             children: (0, zD.jsx)(YD.e, {
+             children: (0, oU.jsx)(OU.d, {
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2204` → after: `L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2223) · [Before (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2204)

```diff
-           }, `badge-${jD.contract}`)]
+           }, `badge-${VU.contract}`)]
```

#### 194. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2232` → after: `L2251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2251) · [Before (L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2232)

```diff
-             children: (0, zD.jsx)(YD.e, {
+             children: (0, oU.jsx)(OU.d, {
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2246-L2247` → after: `L2284-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2284-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2284-L2285) · [Before (L2246-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2246-L2247)

```diff
-         left: `${ED}%`,
-         top: `${aD}%`
+         left: `${pU}%`,
+         top: `${aU}%`
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2260` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2298) · [Before (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2260)

```diff
-         className: vD()("SecretSantaFrost", `Bells-${ED}`),
+         className: HU()("SecretSantaFrost", `Bells-${pU}`),
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2274` → after: `L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2312) · [Before (L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2274)

```diff
-       } = (0, uD.H)();
+       } = (0, vU.J)();
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2276` → after: `L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2314) · [Before (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2276)

```diff
-         className: vD()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${ED}`),
+         className: HU()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${pU}`),
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2279` → after: `L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2317) · [Before (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2279)

```diff
-           children: (0, zD.jsx)(YD.e, {
+           children: (0, oU.jsx)(OU.d, {
```

#### 200. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2293` → after: `L2331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2331) · [Before (L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2293)

```diff
-       const mD = (0, SD.i)(BD, cD.getView());
+       const cU = (0, nU.e)(SU, EU.getView());
```

#### 201. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2320-L2321` → after: `L2358-L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2358-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2358-L2359) · [Before (L2320-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2320-L2321)

```diff
-             santaDistricts: null !== (ED = null === (aD = mD.status) || void 0 === aD ? void 0 : aD.santaStatusSantaDistricts) && void 0 !== ED ? ED : dE
-           }), (0, zD.jsx)(mE.e, {
+             santaDistricts: null !== (pU = null === (aU = cU.status) || void 0 === aU ? void 0 : aU.santaStatusSantaDistricts) && void 0 !== pU ? pU : Aa
+           }), (0, oU.jsx)(Ap.d, {
```

#### 202. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2347-L2349` → after: `L2385-L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2385-L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2385-L2387) · [Before (L2347-L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2347-L2349)

```diff
-       } = (0, uD.H)(), [yD, SD] = (0, mD.useState)(null);
-       (0, pD.z)(yD, ca);
-       const CD = nD ? sD : dE;
+       } = (0, vU.J)(), [AU, nU] = (0, cU.useState)(null);
+       (0, pp.y)(AU, Va);
+       const MU = sU ? hU : Aa;
```

#### 203. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2364` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2402) · [Before (L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2364)

```diff
-           }), nD && (0, zD.jsxs)(vE.c, {
+           }), sU && (0, oU.jsxs)(Kp.e, {
```

#### 204. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2373` → after: `L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2411) · [Before (L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2373)

```diff
-               children: (0, zD.jsx)(YD.e, {
+               children: (0, oU.jsx)(OU.d, {
```

#### 205. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2389-L2390` → after: `L2427-L2428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2427-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2427-L2428) · [Before (L2389-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2389-L2390)

```diff
-         const cD = (0, pD.n)(ED.left, ED.right, aD);
-         ma(DD, "--ss-map-top", aD + 6), ma(DD, "--ss-map-bottom", null === cD ? null : (0, pD.i)(DD) - cD + 6)
+         const EU = (0, pp.p)(pU.left, pU.right, aU);
+         ba(UU, "--ss-map-top", aU + 6), ba(UU, "--ss-map-bottom", null === EU ? null : (0, pp.j)(UU) - EU + 6)
```

#### 206. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2403` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2441) · [Before (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2403)

```diff
-       const cD = null === aD ? "" : `${Math.ceil(aD)}px`;
+       const EU = null === aU ? "" : `${Math.ceil(aU)}px`;
```

#### 207. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2408` → after: `L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2446) · [Before (L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2408)

```diff
-       const ED = document.querySelector(`.${kE.z}`),
+       const pU = document.querySelector(`.${np.t}`),
```

#### 208. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2410` → after: `L2448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2448) · [Before (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2410)

```diff
-       for (const kD of [document.querySelector(kE.x), ED]) kD && aD.observe(kD);
+       for (const XU of [document.querySelector(np.s), pU]) XU && aU.observe(XU);
```

#### 209. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2423-L2424` → after: `L2461-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2461-L2462) · [Before (L2423-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2423-L2424)

```diff
-       const DD = `.${kE.z}`,
-         ED = document.querySelectorAll(`${kE.x}, ${DD} .TopRightIcon, ${DD} .CondensedSocialBarInner`);
+       const UU = `.${np.t}`,
+         pU = document.querySelectorAll(`${np.s}, ${UU} .TopRightIcon, ${UU} .CondensedSocialBarInner`);
```

#### 210. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2439-L2507` → after: `L2477-L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2477-L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2477-L2478) · [Before (L2439-L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2439-L2507)

```diff
-       } = (0, uD.H)(), [ID, yD] = (0, mD.useState)(null);
-       return function(DD) {
-         (0, mD.useLayoutEffect)((() => {
-           if (!DD) return;
-           const ED = document.documentElement;
-           let aD = 0,
-             cD = window.innerWidth;
-           const mD = () => {
-               DD.style.removeProperty("top");
-               const cD = Ta(),
-                 mD = Array.from(DD.children).filter((DD => DD instanceof HTMLElement && !Da.some((ED => DD.classList.contains(ED))))),
-                 kD = DD.getBoundingClientRect(),
-                 TD = DD => {
-                   const ED = kD.left + DD.offsetLeft,
-                     aD = kD.top + DD.offsetTop;
-                   return {
- ... (53 more removed lines; see GitHub link above)
+       } = (0, vU.J)(), [DU, AU] = (0, cU.useState)(null);
+       return fa(DU), (0, oU.jsxs)("div", {
```

#### 211. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2510` → after: `L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2481) · [Before (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2510)

```diff
-         children: [(0, zD.jsxs)(vE.c, {
+         children: [(0, oU.jsxs)(Kp.e, {
```

#### 212. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2521` → after: `L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2492) · [Before (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2521)

```diff
-               children: [(0, zD.jsx)(YD.e, {
+               children: [(0, oU.jsx)(OU.d, {
```

#### 213. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2553` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2593) · [Before (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2553)

```diff
-       const cD = (0, nE.i)(ED);
+       const EU = (0, Vp.g)(pU);
```

#### 214. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2561` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2601) · [Before (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2561)

```diff
-         children: [(0, zD.jsx)(YD.e, {
+         children: [(0, oU.jsx)(OU.d, {
```

#### 215. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2567-L2568` → after: `L2607-L2608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2607-L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2607-L2608) · [Before (L2567-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2567-L2568)

```diff
-           children: (0, nE.b)(cD)
-         }, aD ? cD : void 0)]
+           children: (0, Vp.c)(EU)
+         }, aU ? EU : void 0)]
```

#### 216. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2579` → after: `L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2619) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2579)

```diff
-       } = (0, uD.H)(), kD = Math.min(2, Math.max(0, ED.santaStatusHunters)), TD = ED.santaStatusScarf, vD = (0, zD.jsx)(tE, {
+       } = (0, vU.J)(), XU = Math.min(2, Math.max(0, pU.santaStatusHunters)), dU = pU.santaStatusScarf, HU = (0, oU.jsx)(Gp, {
```

#### 217. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2598` → after: `L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2638) · [Before (L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2598)

```diff
-           children: [(0, zD.jsx)(YD.e, {
+           children: [(0, oU.jsx)(OU.d, {
```

#### 218. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2611` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2651) · [Before (L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2611)

```diff
-         children: [(0, zD.jsx)(YD.e, {
+         children: [(0, oU.jsx)(OU.d, {
```

#### 219. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2615` → after: `L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2655) · [Before (L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2615)

```diff
-       })), (0, zD.jsxs)(vE.c, {
+       })), (0, oU.jsxs)(Kp.e, {
```

#### 220. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2622` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2662) · [Before (L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2622)

```diff
-     var Ia = aD(4700);
+     var la = aU(4816);
```

#### 221. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2679` → after: `L2719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2719) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2679)

```diff
-         blendMode: Ia.d.Standard
+         blendMode: la.e.Standard
```

#### 222. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2708` → after: `L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2748) · [Before (L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2708)

```diff
-         blendMode: Ia.d.Standard
+         blendMode: la.e.Standard
```

#### 223. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2729` → after: `L2769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2769) · [Before (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2729)

```diff
-         blendMode: Ia.d.Add
+         blendMode: la.e.Add
```

#### 224. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2754` → after: `L2794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2794) · [Before (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2754)

```diff
-         blendMode: Ia.d.Add
+         blendMode: la.e.Add
```

#### 225. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2757` → after: `L2797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2797) · [Before (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2757)

```diff
-     var Ma = aD(104);
+     var La = aU(106);
```

#### 226. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2799` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2839) · [Before (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2799)

```diff
-       return 1 === ED ? DD : {
+       return 1 === pU ? UU : {
```

#### 227. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2845` → after: `L2885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2885) · [Before (L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2845)

```diff
-           const [TD, vD] = null !== (kD = ED[mD]) && void 0 !== kD ? kD : [0, 1], nD = Math.min(1, TD * aD), sD = vD * cD;
+           const [dU, HU] = null !== (XU = pU[cU]) && void 0 !== XU ? XU : [0, 1], sU = Math.min(1, dU * aU), hU = HU * EU;
```

#### 228. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2949` → after: `L2989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2989) · [Before (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2949)

```diff
-         const kD = dD.f.Sy,
+         const XU = Xp.f.vA,
```

#### 229. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2964` → after: `L3004-L3009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3004-L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3004-L3009) · [Before (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2964)

```diff
-     var Xa = aD(1656);
+ 
+     function wa(UU, pU) {
+       const aU = Math.max(UU, pU);
+       return aU < 1400 ? Math.pow(1400 / aU, .45) : 1
+     }
+     var Oa = aU(1715);
```

#### 230. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2983-L2986` → after: `L3028-L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3028-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3028-L3031) · [Before (L2983-L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2983-L2986)

```diff
-         const cD = (0, Xa.zb)().gameRender(),
-           mD = null !== (DD = null === cD || void 0 === cD ? void 0 : cD.backing) && void 0 !== DD ? DD : null === cD || void 0 === cD ? void 0 : cD.canvas,
-           kD = null !== (ED = null === mD || void 0 === mD ? void 0 : mD.width) && void 0 !== ED ? ED : 0,
-           TD = null !== (aD = null === mD || void 0 === mD ? void 0 : mD.height) && void 0 !== aD ? aD : 0;
+         const EU = (0, Oa.Bb)().gameRender(),
+           cU = null !== (UU = null === EU || void 0 === EU ? void 0 : EU.backing) && void 0 !== UU ? UU : null === EU || void 0 === EU ? void 0 : EU.canvas,
+           XU = null !== (pU = null === cU || void 0 === cU ? void 0 : cU.width) && void 0 !== pU ? pU : 0,
+           dU = null !== (aU = null === cU || void 0 === cU ? void 0 : cU.height) && void 0 !== aU ? aU : 0;
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2989-L2992` → after: `L3034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3034) · [Before (L2989-L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2989-L2992)

```diff
-           nD = function(DD, ED) {
-             const aD = Math.max(DD, ED);
-             return aD < 1400 ? Math.pow(1400 / aD, .45) : 1
-           }(kD, TD),
+           sU = wa(XU, dU),
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3006-L3008` → after: `L3048-L3050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3048-L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3048-L3050) · [Before (L3006-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3006-L3008)

```diff
-     var La = aD(66717),
-       xa = aD(66724),
-       ia = aD(4721);
+     var pE = aU(67172),
+       aE = aU(67180),
+       EE = aU(4841);
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3026` → after: `L3068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3068) · [Before (L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3026)

```diff
-         } = (0, uD.H)();
+         } = (0, vU.J)();
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3038` → after: `L3080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3080) · [Before (L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3038)

```diff
-               children: [(0, zD.jsx)(vE.c, {
+               children: [(0, oU.jsx)(Kp.e, {
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3042` → after: `L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3084) · [Before (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3042)

```diff
-                 children: (0, zD.jsx)(YD.e, {
+                 children: (0, oU.jsx)(OU.d, {
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3060` → after: `L3102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3102) · [Before (L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3060)

```diff
-             children: [(0, zD.jsx)(YD.e, {
+             children: [(0, oU.jsx)(OU.d, {
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3114` → after: `L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3156) · [Before (L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3114)

```diff
-         ID.h.setItem(la, aD + 1), this.introUntil = DD + (aD < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", DD), this.stageAt = DD - 300 * ED
+         DU.g.setItem(dE, aU + 1), this.introUntil = UU + (aU < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", UU), this.stageAt = UU - 300 * pU
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3121` → after: `L3163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3163) · [Before (L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3121)

```diff
-         return null !== (DD = ID.h.getItem(la)) && void 0 !== DD ? DD : 0
+         return null !== (UU = DU.g.getItem(dE)) && void 0 !== UU ? UU : 0
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3125` → after: `L3167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3167) · [Before (L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3125)

```diff
-         (null === (ED = this.fade) || void 0 === ED || !ED.isConnected) && DD - this.fadeLookedAt >= 250 && (this.fadeLookedAt = DD, this.fade = document.querySelector(`[${ia.d}]`));
+         (null === (pU = this.fade) || void 0 === pU || !pU.isConnected) && UU - this.fadeLookedAt >= 250 && (this.fadeLookedAt = UU, this.fade = document.querySelector(`[${EE.c}]`));
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3128` → after: `L3170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3170) · [Before (L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3128)

```diff
-         const TD = null !== (cD = null === (mD = kD.backgroundColor.match(/\d+/g)) || void 0 === mD ? void 0 : mD.slice(0, 3).map(Number)) && void 0 !== cD ? cD : [];
+         const dU = null !== (EU = null === (cU = XU.backgroundColor.match(/\d+/g)) || void 0 === cU ? void 0 : cU.slice(0, 3).map(Number)) && void 0 !== EU ? EU : [];
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3145` → after: `L3187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3187) · [Before (L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3145)

```diff
-         } = (0, uD.H)(), {
+         } = (0, vU.J)(), {
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3147` → after: `L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3189) · [Before (L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3147)

```diff
-         } = (0, nD.n)(["isTouchScreen"]), kD = (0, sD.v)();
+         } = (0, sU.o)(["isTouchScreen"]), XU = (0, hU.z)();
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3160` → after: `L3202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3202) · [Before (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3160)

```diff
-           children: (0, zD.jsxs)(vE.c, {
+           children: (0, oU.jsxs)(Kp.e, {
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3166` → after: `L3208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3208) · [Before (L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3166)

```diff
-               children: [(0, zD.jsx)(YD.e, {
+               children: [(0, oU.jsx)(OU.d, {
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3172` → after: `L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3214) · [Before (L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3172)

```diff
-               children: [(0, zD.jsx)(YD.e, {
+               children: [(0, oU.jsx)(OU.d, {
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3214-L3226` → after: `L3256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3256) · [Before (L3214-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3214-L3226)

```diff
-           aD && DD.readDrawnPosition(ED.target, cD) ? ED.first ? bD(ED, function(DD, ED, aD, cD) {
-             const mD = aD[0] - DD[0],
-               kD = aD[1] - DD[1],
-               TD = aD[2] - DD[2],
-               vD = Math.hypot(mD, kD, TD);
-             return 0 === vD || cD <= 0 ? {
-               distance: vD,
-               awaySpeed: 0
-             } : {
-               distance: vD,
-               awaySpeed: (mD * (aD[0] - ED[0]) + kD * (aD[1] - ED[1]) + TD * (aD[2] - ED[2])) / vD / cD
-             }
-           }(aD, ED.first.pos, cD, (performance.now() - ED.first.at) / 1e3)) : ED.first = {
+           aU && UU.readDrawnPosition(pU.target, EU) ? pU.first ? rU(pU, GU(aU, pU.first.pos, EU, (performance.now() - pU.first.at) / 1e3)) : pU.first = {
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3233` → after: `L3263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3263) · [Before (L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3233)

```diff
-           ID = DD, document.body.classList.add(Ua), yD = new Ja(DD, TD), SD = new La.c(DD, xa.h), CD = new Ra(DD), FD = new oa(DD);
+           DU = UU, document.body.classList.add(hE), AU = new ga(UU, dU), nU = new pE.b(UU, aE.f), MU = new ma(UU), KU = new UE(UU);
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3240` → after: `L3270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3270) · [Before (L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3240)

```diff
-           jD = ED, uD = (0, kD.S)((0, mD.createElement)(mD.Fragment, null, (0, mD.createElement)(Ea, {
+           VU = pU, vU = (0, XU.R)((0, cU.createElement)(cU.Fragment, null, (0, cU.createElement)(Ma, {
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3263` → after: `L3293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3293) · [Before (L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3263)

```diff
-           const FD = null !== (aD = ID) && void 0 !== aD && aD.readDrawnPosition(TD, sD) ? sD : null;
+           const KU = null !== (aU = DU) && void 0 !== aU && aU.readDrawnPosition(dU, hU) ? hU : null;
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3292` → after: `L3322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3322) · [Before (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3292)

```diff
-           } else if ("secretSantaTip" === DD) vD.tips.Wy(ED.santaTipMoment);
+           } else if ("secretSantaTip" === UU) HU.tips.bA(pU.santaTipMoment);
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3295` → after: `L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3325) · [Before (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3295)

```diff
-             if (null === (sD = CD) || void 0 === sD || sD.Wy(ED), nD.receiveFlyover(ED.santaFlyoverWaitMs), nD.isFirstMatches()) null === (uD = ID) || void 0 === uD || uD.sendMessageToServer("secretSantaLongIntro", null)
+             if (null === (hU = MU) || void 0 === hU || hU.bA(pU), sU.receiveFlyover(pU.santaFlyoverWaitMs), sU.isFirstMatches()) null === (vU = DU) || void 0 === vU || vU.sendMessageToServer("secretSantaLongIntro", null)
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3307` → after: `L3337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3337) · [Before (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3307)

```diff
-   66848: (DD, ED, aD) => {
+   67296: (UU, pU, aU) => {
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3309-L3310` → after: `L3339-L3340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3339-L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3339-L3340) · [Before (L3309-L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3309-L3310)

```diff
-       d: () => kD,
-       f: () => mD
+       b: () => XU,
+       c: () => cU
```
