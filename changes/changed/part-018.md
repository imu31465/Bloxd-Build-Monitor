# Changed — Bundle Modifications Report (Part 018 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `18 / 119` (**370** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (2890 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1316. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12289-L12300` → after: `L12872-L12885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12872-L12885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L12872-L12885) · [Before (L12289-L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12289-L12300)

```diff
-       uH(xx[dH[0]] = dH[2], xx[-dH[20]] = dH[2], SH = (Ex, Hx) => {
-         let Kx = Ex.getItemId(null === Hx || void 0 === Hx ? void 0 : Hx.name);
-         if (Kx <<= dH[7], (0, px.isInitSendColyMessage)(px.sendColyMessage))
-           if (Wx) {
-             function rx(...xx) {
-               uH(xx[dH[0]] = dH[2], xx[dH[18]] = function(...xx) {
-                 if (uH(xx[dH[0]] = dH[5], xx[-dH[8]] = xx[dH[2]].length), xx[-dH[8]] < dH[4]) return dH[2];
-                 if (uH(xx[-dH[9]] = Math.max(...xx[dH[2]]), xx[dH[10]] = Math.min(...xx[dH[2]])), xx[-dH[9]] === xx[dH[10]]) return dH[2];
-                 for (uH(xx[dH[3]] = Array(xx[-dH[8]] - dH[5]).fill(Number.MAX_SAFE_INTEGER), xx[-dH[14]] = Array(xx[-dH[8]] - dH[5]).fill(Number.MIN_SAFE_INTEGER), xx[dH[13]] = Math.ceil((xx[-dH[9]] - xx[dH[10]]) / (xx[-dH[8]] - dH[5])), xx[dH[12]] = dH[2]), xx[dH[11]] = dH[2]; x … [truncated]
-                 for (uH(xx[dH[16]] = Number.MIN_SAFE_INTEGER, xx[dH[17]] = xx[dH[10]]), xx[dH[15]] = dH[2]; xx[dH[15]] < xx[-dH[8]] - dH[5]; xx[dH[15]]++) xx[dH[3]][xx[dH[15]]] === Number.MAX_SAFE_INTEGER && xx[-dH[14]][xx[dH[15]]] === Number.MIN_SAFE_INTEGER || uH(xx[dH[16]] = M … [truncated]
-                 return xx[dH[16]] = Math.max(xx[dH[16]], xx[-dH[9]] - xx[dH[17]]), xx[dH[16]]
-               }, console.log(xx[dH[18]]))
+       fN(TT[MN[1]] = MN[2], TT[-MN[53]] = MN[2], DN = (...wT) => {
+         if (fN(wT[MN[1]] = MN[4], wT[-MN[43]] = wT[MN[2]].getItemId(wT[MN[3]] === MN[47] || void 0 === wT[MN[3]] ? void 0 : wT[MN[3]].name), wT[-MN[43]] = wT[-MN[43]] << MN[16]), (0, hT.isInitSendColyMessage)(hT.sendColyMessage)) {
+           function NT(...TT) {
+             TT[MN[1]] = MN[2]
+           }
+           if ("ZXTP_p" + MN[10] in uN && NT(), CT) wT[-MN[43]] = wT[-MN[43]] | MN[19];
+           else {
+             function dT() {
+               var TT;
+               fN(TT = function(...wT) {
+                 return fN(wT[MN[1]] = MN[36], wT[MN[36]] = MN[46]), wT[MN[20]] >= wT[MN[4]].length ? MN[54] : wT[MN[21]]["" + wT[MN[16]] + wT[MN[19]] + wT[MN[20]]] !== MN[44] ? wT[MN[21]]["" + wT[MN[16]] + wT[MN[19]] + wT[MN[20]]] : (wT[MN[4]][wT[MN[20]]] === wT[MN[2]][wT[MN[16]] … [truncated]
+               }, console.log((function(...wT) {
+                 return fN(wT[MN[1]] = MN[16], wT[MN[16]] = {}), wT[MN[4]].length !== wT[MN[2]].length + wT[MN[3]].length ? MN[46] : TT(wT[MN[2]], wT[MN[3]], wT[MN[4]], MN[2], MN[2], MN[2], wT[MN[16]])
+               })))
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12302-L12317` → after: `L12887-L12918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12887-L12918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L12887-L12918) · [Before (L12302-L12317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12302-L12317)

```diff
-             "HXfR1F" in GH && rx(), Kx |= dH[21]
-           } else {
-             function vx(...xx) {
-               uH(xx[dH[0]] = dH[2], xx[dH[1]] = function(...xx) {
-                 for (uH(xx[dH[0]] = dH[5], xx[dH[1]] = xx[dH[2]].length, xx[dH[4]] = [], xx[dH[7]] = dH[2], xx[dH[3]] = dH[2], xx[dH[2]].sort(((xx, Ex) => xx - Ex))), xx[dH[19]] = dH[2]; xx[dH[19]] < xx[dH[1]]; xx[dH[19]]++)
-                   if (!(xx[dH[19]] > dH[2] && xx[dH[2]][xx[dH[19]]] === xx[dH[2]][xx[dH[19]] - dH[5]]))
-                     for (uH(xx[dH[7]] = xx[dH[19]] + dH[5], xx[dH[3]] = xx[dH[1]] - dH[5]); xx[dH[7]] < xx[dH[3]];)
-                       if (xx[dH[2]][xx[dH[19]]] + xx[dH[2]][xx[dH[7]]] + xx[dH[2]][xx[dH[3]]] < dH[2]) xx[dH[7]]++;
-                       else if (xx[dH[2]][xx[dH[19]]] + xx[dH[2]][xx[dH[7]]] + xx[dH[2]][xx[dH[3]]] > dH[2]) xx[dH[3]]--;
-                 else {
-                   for (xx[dH[4]].push([xx[dH[2]][xx[dH[19]]], xx[dH[2]][xx[dH[7]]], xx[dH[2]][xx[dH[3]]]]); xx[dH[7]] < xx[dH[3]] && xx[dH[2]][xx[dH[7]]] === xx[dH[2]][xx[dH[7]] + dH[5]];) xx[dH[7]]++;
-                   for (; xx[dH[7]] < xx[dH[3]] && xx[dH[2]][xx[dH[3]]] === xx[dH[2]][xx[dH[3]] - dH[5]];) xx[dH[3]]--;
-                   uH(xx[dH[7]]++, xx[dH[3]]--)
-                 }
-                 return xx[dH[4]]
-               }, console.log(xx[dH[1]]))
+             if ("E3idb4" in uN && dT(), hT.butto) {
+               function yT(...TT) {
+                 function wT() {}
+                 TT[MN[1]] = MN[2], fN(TT[MN[5]] = function(TT, NT) {
+                   var dT, yT, rT, xT, YT, GT = MN[2];
+                   for (fN(dT = MN[2], yT = new wT(MN[2]), rT = yT, xT = TT, YT = NT); xT !== MN[47] || YT !== MN[47];) fN(dT = (xT ? xT.val : MN[2]) + (YT ? YT.val : MN[2]) + GT, GT = Math.floor(dT / MN[38]), rT.next = new wT(dT % MN[38]), rT = rT.next, xT = xT ? xT.next : MN[47] … [truncated]
+                   return GT && (rT.next = new wT(GT)), yT.next
+                 }, console.log(TT[MN[5]]))
+               }
+               "c59VONz" in uN && yT(), wT[-MN[43]] = wT[-MN[43]] | MN[20]
+             } else {
+               function rT() {
+                 console.log((function(...TT) {
+                   for (fN(TT[MN[1]] = MN[3], TT[MN[5]] = MN[2], TT[MN[4]] = {}, TT[MN[16]] = MN[2], TT[MN[48]] = MN[2], TT[MN[52]] = MN[2], TT[MN[49]] = TT[MN[2]].length), TT[MN[50]] = MN[2]; TT[MN[50]] < TT[MN[49]]; TT[MN[50]]++) {
+                     for (fN(TT[MN[4]] = {}, TT[MN[16]] = MN[2], TT[MN[48]] = MN[3]), TT[MN[51]] = TT[MN[50]] + MN[3]; TT[MN[51]] < TT[MN[49]]; TT[MN[51]]++) TT[MN[2]][TT[MN[50]]].x !== TT[MN[2]][TT[MN[51]]].x || TT[MN[2]][TT[MN[50]]].y !== TT[MN[2]][TT[MN[51]]].y ? (TT[MN[2]][TT[ … [truncated]
+                     fN(TT[MN[16]] += TT[MN[48]], TT[MN[5]] = Math.max(TT[MN[5]], TT[MN[16]]))
+ ... (16 more added lines; see GitHub link above)
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12321-L12322` → after: `L12921-L12922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12921-L12922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L12921-L12922) · [Before (L12321-L12322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12321-L12322)

```diff
-         else Kx |= dH[5];
-         return Kx
+         } else wT[-MN[43]] = wT[-MN[43]] | MN[3];
+         return wT[-MN[43]]
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12325-L12329` → after: `L12925-L12929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12925-L12929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L12925-L12929) · [Before (L12325-L12329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12325-L12329)

```diff
-     Hx(1646), Hx(43069), Hx(43053), Hx(42688), Hx(42670);
-     Hx(42935);
-     var aH = Hx(42872),
-       RH = Hx(42723),
-       tH = Hx(43457);
+     NT(1706), NT(42833), NT(42823), NT(42459), NT(42440);
+     NT(42694);
+     var kN = NT(42634),
+       XN = NT(42495),
+       UN = NT(43190);
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12334-L12335` → after: `L12934-L12935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12934-L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L12934-L12935) · [Before (L12334-L12335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12334-L12335)

```diff
-     Hx(43195), Hx(43212), Hx(43242);
-     Hx(42421), Hx(3175);
+     NT(42951), NT(42974), NT(43007);
+     NT(42185), NT(3254);
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12337` → after: `L12937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L12937) · [Before (L12337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12337)

```diff
-     const bH = [0, "d", 213, "b", 1, "e", "c", "length", 2, 3, 229, void 0, 227, 160, 231, 1023, 35, "a", 129, 65536, 168, 10, 55296, 56320, 101, 6, 12, 63, 128, 100, 139, 234, 4, 28, 192, 95, "Invalid byte index", 255, 224, 171, 31, "Invalid continuation byte", 240, 178, 15, 7,  … [truncated]
+     const bN = ["length", 0, 1, 2, 3, 86, 235, 4, 134, 5, void 0, "d", 171, "e", null, "c"];
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12344-L12378` → after: `L12944-L12954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12944-L12954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L12944-L12954) · [Before (L12344-L12378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12344-L12378)

```diff
-     "P2LqVup" in QH && function() {
-       var xx = function(...xx) {
-         for (nH(xx[bH[7]] = bH[4], xx[-bH[2]] = xx[bH[0]].length, xx[bH[3]] = [], xx[bH[6]] = bH[0]), xx[bH[1]] = bH[0]; xx[bH[1]] < xx[-bH[2]]; xx[bH[1]]++) xx[bH[3]].push(xx[bH[1]] !== bH[0] && xx[bH[0]][xx[bH[1]]] > xx[bH[0]][xx[bH[1]] - bH[4]] ? xx[bH[3]][xx[bH[1]] - bH[4]] + … [truncated]
-         for (xx[bH[5]] = xx[-bH[2]] - bH[4]; xx[bH[5]] >= bH[0]; xx[bH[5]]--) xx[bH[5]] !== xx[-bH[2]] - bH[4] && xx[bH[0]][xx[bH[5]]] > xx[bH[0]][xx[bH[5]] + bH[4]] && (xx[bH[3]][xx[bH[5]]] = Math.max(xx[bH[3]][xx[bH[5]]], xx[bH[3]][xx[bH[5]] + bH[4]] + bH[4])), xx[bH[6]] += xx[ … [truncated]
-         return xx[bH[6]]
-       };
-       console.log(xx)
-     }(), AH = (...xx) => {
-       xx[bH[7]] = bH[32], "u5zVpwF" in QH && function() {
-         ! function(...xx) {
-           function Ex(...xx) {
-             for (nH(xx[bH[7]] = bH[4], xx[bH[4]] = [], xx[bH[12]] = bH[0], xx[bH[6]] = xx[bH[0]].length, xx[-bH[13]] = bH[11], xx[bH[14]] = bH[11]); xx[bH[12]] < xx[bH[6]];) nH(xx[-bH[13]] = xx[bH[0]].charCodeAt(xx[bH[12]]++), xx[-bH[13]] >= bH[22] && xx[-bH[13]] <= 56319 && xx[b … [truncated]
-             return xx[bH[4]]
-           }
- 
-           function Hx(...Ex) {
- ... (19 more removed lines; see GitHub link above)
+     "yHsxjDv" in gN && function(...TT) {
+       TT[bN[0]] = bN[1];
+       const wT = require("big-integer");
+       eN(TT[bN[5]] = class {
+         static randomPrime(...TT) {
+           TT[bN[0]] = bN[2];
+           const NT = wT.one.shiftLeft(TT[bN[1]] - bN[2]),
+             dT = wT.one.shiftLeft(TT[bN[1]]).prev();
+           for (;;) {
+             let TT = wT.randBetween(NT, dT);
+             if (TT.isProbablePrime(256)) return TT
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12380-L12384` → after: `L12956-L12968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12956-L12968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L12956-L12968) · [Before (L12380-L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12380-L12384)

```diff
- 
-           function ox(...Ex) {
-             if (Ex[bH[7]] = bH[0], xx[bH[3]] >= xx[-bH[35]]) throw Error(bH[36]);
-             if (nH(Ex[bH[33]] = xx[bH[32]][xx[bH[3]]] & bH[37], xx[bH[3]]++), (Ex[bH[33]] & bH[34]) == bH[28]) return Ex[bH[33]] & bH[27];
-             throw Error(bH[41])
+         }
+         static generate(...TT) {
+           TT[bN[0]] = bN[2];
+           const NT = wT(65537);
+           let dT, yT;
+           TT[bN[2]] = bN[10];
+           do {
+             eN(dT = this.randomPrime(TT[bN[1]] / bN[3]), yT = this.randomPrime(TT[bN[1]] / bN[3]), TT[bN[2]] = wT.lcm(dT.prev(), yT.prev()))
+           } while (wT.gcd(NT, TT[bN[2]]).notEquals(bN[2]) || dT.minus(yT).abs().shiftRight(TT[bN[1]] / bN[3] - 100).isZero());
+           return {
+             e: NT,
+             n: dT.multiply(yT),
+             d: NT.modInv(TT[bN[2]])
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12386-L12400` → after: `L12970-L12986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12970-L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L12970-L12986) · [Before (L12386-L12400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12386-L12400)

```diff
- 
-           function fx(...Ex) {
-             if (nH(Ex[bH[7]] = bH[0], Ex[-bH[14]] = bH[11], Ex[bH[3]] = bH[11], Ex[bH[43]] = bH[11], Ex[bH[9]] = bH[11], Ex[-bH[39]] = bH[11]), xx[bH[3]] > xx[-bH[35]]) throw Error(bH[36]);
-             if (xx[bH[3]] == xx[-bH[35]]) return bH[48];
-             if (nH(Ex[-bH[14]] = xx[bH[32]][xx[bH[3]]] & bH[37], xx[bH[3]]++), (Ex[-bH[14]] & bH[28]) == bH[0]) return Ex[-bH[14]];
-             if ((Ex[-bH[14]] & bH[38]) == bH[34]) {
-               if (nH(Ex[bH[3]] = ox(), Ex[-bH[39]] = (Ex[-bH[14]] & bH[40]) << bH[25] | Ex[bH[3]]), Ex[-bH[39]] >= bH[28]) return Ex[-bH[39]];
-               throw Error(bH[41])
-             }
-             if ((Ex[-bH[14]] & bH[42]) == bH[38]) {
-               if (nH(Ex[bH[3]] = ox(), Ex[bH[43]] = ox(), Ex[-bH[39]] = (Ex[-bH[14]] & bH[44]) << bH[26] | Ex[bH[3]] << bH[25] | Ex[bH[43]]), Ex[-bH[39]] >= 2048) return Kx(Ex[-bH[39]]), Ex[-bH[39]];
-               throw Error(bH[41])
-             }
-             if ((248 & Ex[-bH[14]]) == bH[42] && (nH(Ex[bH[3]] = ox(), Ex[bH[43]] = ox(), Ex[bH[9]] = ox(), Ex[-bH[39]] = (Ex[-bH[14]] & bH[45]) << bH[46] | Ex[bH[3]] << bH[26] | Ex[bH[43]] << bH[25] | Ex[bH[9]]), Ex[-bH[39]] >= bH[19] && Ex[-bH[39]] <= 1114111)) return Ex[-bH[39 … [truncated]
-             throw Error("Invalid UTF-8 detected")
+         }
+         static encrypt(...TT) {
+           return TT[bN[0]] = bN[4], wT(TT[bN[1]]).modPow(TT[bN[3]], TT[bN[2]])
+         }
+         static decrypt(...TT) {
+           return TT[bN[0]] = bN[4], wT(TT[bN[1]]).modPow(TT[bN[2]], TT[bN[3]])
+         }
+         static encode(TT) {
+           const NT = TT.split("").map((TT => TT.charCodeAt())).join("");
+           return wT(NT)
+         }
+         static decode(TT) {
+           const wT = TT.toString();
+           let NT = "";
+           for (let dT = bN[1]; dT < wT.length; dT += bN[3]) {
+             let TT = Number(wT.substr(dT, bN[3]));
+ ... (1 more added lines; see GitHub link above)
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12402-L12419` → after: `L12988-L13003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12988-L13003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L12988-L13003) · [Before (L12402-L12419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12402-L12419)

```diff
- 
-           function cx(...Kx) {
-             for (nH(Kx[bH[7]] = bH[4], xx[bH[32]] = Ex(Kx[bH[0]]), xx[-bH[35]] = xx[bH[32]].length, xx[bH[3]] = bH[0], Kx[bH[17]] = [], Kx[bH[47]] = bH[11]);
-               (Kx[bH[47]] = fx()) !== bH[48];) Kx[bH[17]].push(Kx[bH[47]]);
-             return Hx(Kx[bH[17]])
-           }
-           nH(xx[bH[7]] = bH[4], xx[bH[4]] = String.fromCharCode), nH(xx[bH[32]] = bH[11], xx[-bH[35]] = bH[11], xx[bH[3]] = bH[11]), nH(xx[bH[0]].version = "3.0.0", xx[bH[0]].encode = Bx, xx[bH[0]].decode = cx)
-         }("undefined" === typeof exports ? this.utf8 = {} : exports)
-       }(), nH(xx[bH[17]] = bH[11], xx[bH[50]] = bH[11], xx[bH[6]] = bH[11], xx[-bH[51]] = bH[11], xx[bH[5]] = bH[11]);
-       const Ex = (0, hx[bH[1]])().client["getMsgHandle" + bH[52]]().Jox.state.tickCounter;
-       (0, px.sendColyMessage)(Px.hb, {
-         Oo: xx[bH[0]],
-         Wo: (xx[bH[17]] = Ux.f.lifeformMeshToBodyPart[xx[bH[4]] === bH[49] || void 0 === xx[bH[4]] || (xx[bH[50]] = xx[bH[4]].split("|")) === bH[49] || void 0 === xx[bH[50]] ? void 0 : xx[bH[50]][bH[0]]]) !== bH[49] && void 0 !== xx[bH[17]] ? xx[bH[17]] : bH[49],
-         pB: xx[bH[8]],
-         xo: (xx[bH[6]] = (xx[-bH[51]] = xx[bH[9]].uF.Rox(xx[bH[9]].gM)) === bH[49] || void 0 === xx[-bH[51]] || (xx[bH[5]] = xx[-bH[51]].inventory.getItemAtSelectedSlot()) === bH[49] || void 0 === xx[bH[5]] ? void 0 : xx[bH[5]].name) !== bH[49] && void 0 !== xx[bH[6]] ? xx[bH[6]] … [truncated]
-         zo: lx[bH[52]],
- ... (2 more removed lines; see GitHub link above)
+           return NT
+         }
+       }, module.exports = TT[bN[5]])
+     }(), lN = (...TT) => {
+       TT[bN[0]] = bN[7], "PvQdHR8" in gN && function(...TT) {
+         TT[bN[0]] = bN[1]
+       }(), eN(TT[-bN[12]] = bN[10], TT[bN[9]] = bN[10], TT[bN[15]] = bN[10], TT[bN[11]] = bN[10], TT[bN[13]] = bN[10]);
+       const wT = (0, mT[bN[11]])().client.getMsgHandler().tGT.state.tickCounter;
+       (0, hT.sendColyMessage)(WT.lb, {
+         IY: TT[bN[1]],
+         tY: (TT[-bN[12]] = zT[bN[13]].lifeformMeshToBodyPart[TT[bN[2]] === bN[14] || void 0 === TT[bN[2]] || (TT[bN[9]] = TT[bN[2]].split("|")) === bN[14] || void 0 === TT[bN[9]] ? void 0 : TT[bN[9]][bN[1]]]) !== bN[14] && void 0 !== TT[-bN[12]] ? TT[-bN[12]] : bN[14],
+         Sx: TT[bN[3]],
+         mY: (TT[bN[15]] = (TT[bN[11]] = TT[bN[4]].lK.cGT(TT[bN[4]].wZ)) === bN[14] || void 0 === TT[bN[11]] || (TT[bN[13]] = TT[bN[11]].inventory.getItemAtSelectedSlot()) === bN[14] || void 0 === TT[bN[13]] ? void 0 : TT[bN[13]].name) !== bN[14] && void 0 !== TT[bN[15]] ? TT[bN[1 … [truncated]
+         QY: PT.q,
+         HY: wT,
+         TG: LN
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12426-L12430` → after: `L13010-L13014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13010-L13014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13010-L13014) · [Before (L12426-L12430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12426-L12430)

```diff
-     Hx(42659);
-     new jx.e, new jx.d, new jx.d;
-     Hx(43464);
-     var DH = Hx(42656);
-     Hx(43470), Hx(43079), Hx(42668);
+     NT(42429);
+     new FT.h, new FT.e, new FT.e;
+     NT(43197);
+     var EN = NT(42423);
+     NT(43199), NT(42838), NT(42438);
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12433` → after: `L13017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13017) · [Before (L12433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12433)

```diff
-       const Kx = xx.uF.getState(Ex, "rigAnimation");
+       const dT = TT.lK.getState(wT, "rigAnimation");
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12439` → after: `L13023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13023) · [Before (L12439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12439)

```diff
-       return null !== (Hx = xx.uF.getState(Ex, "animator")) && void 0 !== Hx ? Hx : null
+       return null !== (NT = TT.lK.getState(wT, "animator")) && void 0 !== NT ? NT : null
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12443-L12444` → after: `L13027-L13028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13027-L13028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13027-L13028) · [Before (L12443-L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12443-L12444)

```diff
-       const Hx = XH(xx, Ex.rrx);
-       return null !== Hx && Hx.nC.yrx && !(0, DH.e)(xx, Ex.rrx, Ex.ZC)
+       const NT = cN(TT, wT.orT);
+       return null !== NT && NT.B3.prT && !(0, EN.c)(TT, wT.orT, wT.G9)
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12446` → after: `L13030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13030) · [Before (L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12446)

```diff
-     new jx.l(1, 0, 0), new jx.e, new jx.d, new jx.e;
+     new FT.m(1, 0, 0), new FT.h, new FT.e, new FT.h;
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12452-L12453` → after: `L13036-L13037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13036-L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13036-L13037) · [Before (L12452-L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12452-L12453)

```diff
-     var IH = Hx(43151),
-       lH = Hx(12101);
+     var qN = NT(42922),
+       zN = NT(12105);
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12464` → after: `L13048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13048) · [Before (L12464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12464)

```diff
-       if ((null === (Kx = yx.h[xx]) || void 0 === Kx ? void 0 : Kx.meta.rootId) !== Ex) return !1;
+       if ((null === (dT = qT.i[TT]) || void 0 === dT ? void 0 : dT.meta.rootId) !== wT) return !1;
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12469-L12470` → after: `L13053-L13054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13053-L13054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13053-L13054) · [Before (L12469-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12469-L12470)

```diff
-         } = yx.h[xx].meta;
-         return Ex === lH.e.bot ? [0, 1, 0] : Ex === lH.e.top ? [0, -1, 0] : yH[Hx]
+         } = qT.i[TT].meta;
+         return wT === zN.c.bot ? [0, 1, 0] : wT === zN.c.top ? [0, -1, 0] : sN[NT]
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12477-L12478` → after: `L13061-L13062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13061-L13062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13061-L13062) · [Before (L12477-L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12477-L12478)

```diff
-       const Hx = null === (Ex = yx.h[xx]) || void 0 === Ex ? void 0 : Ex.slabFullBlock;
-       return void 0 === Hx ? null : yx.h[Hx].id
+       const NT = null === (wT = qT.i[TT]) || void 0 === wT ? void 0 : wT.slabFullBlock;
+       return void 0 === NT ? null : qT.i[NT].id
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12493-L12506` → after: `L13077-L13091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13077-L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13077-L13091) · [Before (L12493-L12506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12493-L12506)

```diff
-     Hx(43483);
-     var JH = Hx(12109),
-       eH = Hx(1722),
-       mH = (Hx(43474), Hx(5607)),
-       LH = Hx(43140),
-       OH = Hx(5616),
-       WH = Hx(43202),
-       iH = Hx(42756),
-       zH = Hx(42801),
-       NH = Hx(42783),
-       CH = Hx(42729),
-       sH = Hx(43127),
-       xK = Hx(42974),
-       EK = Hx(43206);
+     NT(43208);
+     var vN = NT(12114),
+       JN = NT(1777),
+       ON = (NT(43204), NT(12124)),
+       CN = NT(5698),
+       ZN = NT(42912),
+       IN = NT(5705),
+       tN = NT(42953),
+       QN = NT(42538),
+       HN = NT(42574),
+       Td = NT(42559),
+       wd = NT(42504),
+       Nd = NT(42887),
+       dd = NT(42737),
+       yd = NT(42961);
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12510` → after: `L13095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13095) · [Before (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12510)

```diff
-       (0, EK.d)(xx);
+       (0, yd.c)(TT);
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12514` → after: `L13099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13099) · [Before (L12514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12514)

```diff
-       const rx = (0, NH.l)(xx, {
+       const yT = (0, Td.i)(TT, {
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12518` → after: `L13103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13103) · [Before (L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12518)

```diff
-           samplingMode: NH.g.nearestNearestMipLinear,
+           samplingMode: Td.c.nearestNearestMipLinear,
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12520-L12521` → after: `L13105-L13106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13105-L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13105-L13106) · [Before (L12520-L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12520-L12521)

```diff
-             wrapU: NH.e.clamp,
-             wrapV: NH.e.clamp,
+             wrapU: Td.b.clamp,
+             wrapV: Td.b.clamp,
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12528-L12529` → after: `L13113-L13114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13113-L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13113-L13114) · [Before (L12528-L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12528-L12529)

```diff
-           name: `${Ex}BlockModelMeshMat`,
-           xx: xx,
+           name: `${wT}BlockModelMeshMat`,
+           AN: TT,
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12552` → after: `L13137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13137) · [Before (L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12552)

```diff
-       return (0, sH.h)((0, hx.e)().Op, xx, (0, xK.f)({
+       return (0, Nd.e)((0, mT.e)().Hh, TT, (0, dd.h)({
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12567-L12568` → after: `L13152-L13153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13152-L13153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13152-L13153) · [Before (L12567-L12568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12567-L12568)

```diff
-         const Hx = vK(`${Ex}CstmPlnMdl1`);
-         Hx.KJ = !1, Hx.rotation.set(...ox.rotation), Hx.bakeCurrentTransformIntoVertices();
+         const NT = Gd(`${wT}CstmPlnMdl1`);
+         NT.WH = !1, NT.rotation.set(...YT.rotation), NT.bakeCurrentTransformIntoVertices();
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12573` → after: `L13158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13158) · [Before (L12573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12573)

```diff
-       return Bx.KJ = !1, Bx
+       return xT.WH = !1, xT
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12604` → after: `L13189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13189) · [Before (L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12604)

```diff
-     new jx.l(.5, .5, .5);
+     new FT.m(.5, .5, .5);
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12608` → after: `L13193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13193) · [Before (L12608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12608)

```diff
-       (0, EK.d)(xx);
+       (0, yd.c)(TT);
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12620` → after: `L13205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13205) · [Before (L12620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12620)

```diff
-       return vx.JQ(!0), vx
+       return rT.PU(!0), rT
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12622-L12625` → after: `L13207-L13210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13207-L13210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13207-L13210) · [Before (L12622-L12625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12622-L12625)

```diff
-     var hK = Hx(43235),
-       PK = Hx(12104),
-       ZK = Hx(12135),
-       jK = Hx(43130);
+     var Fd = NT(43001),
+       Rd = NT(12108),
+       Sd = NT(12145),
+       Ad = NT(42896);
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12629` → after: `L13214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13214) · [Before (L12629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12629)

```diff
-         lK: Hx,
+         Ld: NT,
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12641` → after: `L13226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13226) · [Before (L12641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12641)

```diff
-           lK: Hx[1],
+           Ld: NT[1],
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12646-L12647` → after: `L13231-L13232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13231-L13232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13231-L13232) · [Before (L12646-L12647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12646-L12647)

```diff
-       }(Ex((0, PK.i)(xx.postPiece, null))), Bx = jx.d.Translation(-rx, -Hx, -vx).multiply(jx.d.Scaling(1 / Kx, 1 / Kx, 1 / Kx)).multiply(jx.d.Translation(0, -.5, 0)), ox = (xx, Hx) => {
-         const Kx = Kx => (0, jK.i)((0, jK.c)(Ex((0, PK.i)(xx, Kx))), Hx.m);
+       }(wT((0, Rd.p)(TT.postPiece, null))), xT = FT.e.Translation(-yT, -NT, -rT).multiply(FT.e.Scaling(1 / dT, 1 / dT, 1 / dT)).multiply(FT.e.Translation(0, -.5, 0)), YT = (TT, NT) => {
+         const dT = dT => (0, Ad.f)((0, Ad.d)(wT((0, Rd.p)(TT, dT))), NT.m);
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12650` → after: `L13235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13235) · [Before (L12650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12650)

```diff
-           arms: PK.m.map(((xx, Ex) => Kx(Ex)))
+           arms: Rd.t.map(((TT, wT) => dT(wT)))
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12655` → after: `L13240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13240) · [Before (L12655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12655)

```diff
-         top: ox(xx.topPiece, Bx.multiply(jx.d.Translation(0, -1, 0))),
+         top: YT(TT.topPiece, xT.multiply(FT.e.Translation(0, -1, 0))),
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12658` → after: `L13243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13243) · [Before (L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12658)

```diff
-           arms: fx.arms.map(((xx, Ex) => (0, jK.g)([
+           arms: GT.arms.map(((TT, wT) => (0, Ad.e)([
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12672` → after: `L13257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13257) · [Before (L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12672)

```diff
-       return (0, jK.g)([Hx, ...rx].map((xx => [xx, null])))
+       return (0, Ad.e)([NT, ...yT].map((TT => [TT, null])))
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12684-L12685` → after: `L13269-L13270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13269-L13270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13269-L13270) · [Before (L12684-L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12684-L12685)

```diff
-       if (!Kx) throw new Error(`"${Hx}" has no node named "${Ex}"`);
-       if (!Kx.length) throw new Error(`"${Hx}" node "${Ex}" has no mesh`);
+       if (!dT) throw new Error(`"${NT}" has no node named "${wT}"`);
+       if (!dT.length) throw new Error(`"${NT}" node "${wT}" has no mesh`);
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12687-L12688` → after: `L13272-L13273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13272-L13273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13272-L13273) · [Before (L12687-L12688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12687-L12688)

```diff
-         const Hx = (0, RH.p)(xx, Ex);
-         return (0, jK.i)(Hx, xx.worldMatrix(Ex, !1)),
+         const NT = (0, XN.r)(TT, wT);
+         return (0, Ad.f)(NT, TT.worldMatrix(wT, !1)),
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12702` → after: `L13287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13287) · [Before (L12702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12702)

```diff
-       return (0, jK.g)(rx)
+       return (0, Ad.e)(yT)
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12704` → after: `L13289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13289) · [Before (L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12704)

```diff
-     var uK = Hx(43191);
+     var kd = NT(42947);
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12706` → after: `L13291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13291) · [Before (L12706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12706)

```diff
-         fence: PK.p
+         fence: Rd.u
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12712-L12713` → after: `L13297-L13298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13297-L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13297-L13298) · [Before (L12712-L12713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12712-L12713)

```diff
-       const Kx = mH.d.getModel(Ex, OH.e.BLOCK).url,
-         rx = await (0, zH.f)("", xx, Kx, (() => mH.d.getModelOverride(Ex) ? {
+       const dT = CN.d.getModel(wT, IN.h.BLOCK).url,
+         yT = await (0, HN.h)("", TT, dT, (() => CN.d.getModelOverride(wT) ? {
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12716` → after: `L13301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13301) · [Before (L12716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12716)

```diff
-             rootUrl: mH.d.getModel(Ex, OH.e.BLOCK, !0).url
+             rootUrl: CN.d.getModel(wT, IN.h.BLOCK, !0).url
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12723` → after: `L13308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13308) · [Before (L12723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12723)

```diff
-       return Ex ? Hx & PK.g ? xx.stackedPost : xx.post : xx.top
+       return wT ? NT & Rd.i ? TT.stackedPost : TT.post : TT.top
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12728` → after: `L13313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13313) · [Before (L12728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12728)

```diff
-       const vx = yx.x[(0, ZK.o)(Ex.textureInfo)];
+       const rT = qT.w[(0, Sd.h)(wT.textureInfo)];
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12733-L12734` → after: `L13318-L13319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13318-L13319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13318-L13319) · [Before (L12733-L12734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12733-L12734)

```diff
-         const Kx = (0, uK.f)();
-         for (let rx = 1; rx < Hx.length; rx += 2) Hx[rx] = (0, uK.e)(Ex, Hx[rx], Kx)
+         const dT = (0, kd.j)();
+         for (let yT = 1; yT < NT.length; yT += 2) NT[yT] = (0, kd.h)(wT, NT[yT], dT)
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12740` → after: `L13325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13325) · [Before (L12740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12740)

```diff
-         } = null !== (rx = Kx.named) && void 0 !== rx ? rx : {},
+         } = null !== (yT = dT.named) && void 0 !== yT ? yT : {},
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12742` → after: `L13327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13327) · [Before (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12742)

```diff
-         Tx = (0, sH.h)((0, hx.e)().Op, Hx, {
+         VT = (0, Nd.e)((0, mT.e)().Hh, NT, {
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12747` → after: `L13332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13332) · [Before (L12747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12747)

```diff
-             color: (0, RH.n)(Bx, RH.b, ox)
+             color: (0, XN.p)(xT, XN.c, YT)
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12750` → after: `L13335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13335) · [Before (L12750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12750)

```diff
-       return Tx.material = LH.c.getBlockAtlasMaterialForPlacement(xx, !!Ex.transTex, !!Ex.unlitStandaloneMesh), Tx.KJ = !1, Tx
+       return VT.material = ZN.c.getBlockAtlasMaterialForPlacement(TT, !!wT.transTex, !!wT.unlitStandaloneMesh), VT.WH = !1, VT
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12754` → after: `L13339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13339) · [Before (L12754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12754)

```diff
-       if (!Hx) throw new Error(`"${Ex.name}" has no connecting model GLB for model "${Ex.model}"`);
+       if (!NT) throw new Error(`"${wT.name}" has no connecting model GLB for model "${wT.model}"`);
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12759-L12760` → after: `L13344-L13345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13344-L13345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13344-L13345) · [Before (L12759-L12760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12759-L12760)

```diff
-       }(xx, Hx), rx = void 0 !== Ex.attachedTop, vx = rx ? [...PK.f, ...PK.f.map((xx => xx | PK.g))] : PK.f, Bx = new Map;
-       for (const ox of vx) Bx.set(ox, (() => nK(xx, Ex, `${Ex.name}|${ox}ConnectingModel`, SK(QK(Kx, rx, ox), ox))));
+       }(TT, NT), yT = void 0 !== wT.attachedTop, rT = yT ? [...Rd.g, ...Rd.g.map((TT => TT | Rd.i))] : Rd.g, xT = new Map;
+       for (const YT of rT) xT.set(YT, (() => Ld(TT, wT, `${wT.name}|${YT}ConnectingModel`, Md(ed(dT, yT, YT), YT))));
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12780` → after: `L13365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13365) · [Before (L12780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12780)

```diff
-       const [Ex, Hx] = JH.o.bottom.map(xx), {
+       const [wT, NT] = vN.m.bottom.map(TT), {
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12783` → after: `L13368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13368) · [Before (L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12783)

```diff
-       } = DK(Ex, Hx), vx = rx[0] - Kx[0], Bx = jx.d.Translation(-(Kx[0] + rx[0]) / 2, -rx[1], -(Kx[2] + rx[2]) / 2).multiply(jx.d.Scaling(1 / vx, 1 / vx, 1 / vx)).multiply(jx.d.Translation(0, .5, 0)), ox = (xx, Ex) => {
+       } = cd(wT, NT), rT = yT[0] - dT[0], xT = FT.e.Translation(-(dT[0] + yT[0]) / 2, -yT[1], -(dT[2] + yT[2]) / 2).multiply(FT.e.Scaling(1 / rT, 1 / rT, 1 / rT)).multiply(FT.e.Translation(0, .5, 0)), YT = (TT, wT) => {
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12786-L12787` → after: `L13371-L13372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13371-L13372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13371-L13372) · [Before (L12786-L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12786-L12787)

```diff
-           left: (0, jK.i)((0, jK.c)(Hx), Ex.m),
-           right: (0, jK.i)((0, jK.c)(Kx), Ex.m)
+           left: (0, Ad.f)((0, Ad.d)(NT), wT.m),
+           right: (0, Ad.f)((0, Ad.d)(dT), wT.m)
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12789` → after: `L13374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13374) · [Before (L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12789)

```diff
-       }, [fx, cx] = JH.o.top.map(xx);
+       }, [GT, oT] = vN.m.top.map(TT);
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12792` → after: `L13377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13377) · [Before (L12792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12792)

```diff
-         top: ox([fx, cx], Bx.multiply(jx.d.Translation(0, -1, 0)))
+         top: YT([GT, oT], xT.multiply(FT.e.Translation(0, -1, 0)))
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12800-L12801` → after: `L13385-L13386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13385-L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13385-L13386) · [Before (L12800-L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12800-L12801)

```diff
-         Bx = jx.d.Translation(-rx, 0, -vx).multiply(jx.d.RotationY(Ex ? Math.PI / 2 : -Math.PI / 2)).multiply(jx.d.Translation(rx, 0, vx));
-       return (0, jK.i)((0, jK.c)(xx), Bx.m)
+         xT = FT.e.Translation(-yT, 0, -rT).multiply(FT.e.RotationY(wT ? Math.PI / 2 : -Math.PI / 2)).multiply(FT.e.Translation(yT, 0, rT));
+       return (0, Ad.f)((0, Ad.d)(TT), xT.m)
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12810` → after: `L13395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13395) · [Before (L12810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12810)

```diff
-         Bx = (0, jK.g)([
+         xT = (0, Ad.e)([
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12814` → after: `L13399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13399) · [Before (L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12814)

```diff
-       return (0, jK.i)(Bx, jx.d.RotationY((Ex - 1) * Math.PI / 2).m)
+       return (0, Ad.f)(xT, FT.e.RotationY((wT - 1) * Math.PI / 2).m)
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12821` → after: `L13406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13406) · [Before (L12821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12821)

```diff
-       return `${xx}|${Ex}`
+       return `${TT}|${wT}`
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12823-L12825` → after: `L13408-L13410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13408-L13410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13408-L13410) · [Before (L12823-L12825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12823-L12825)

```diff
-     var yK = Hx(42773),
-       UK = Hx(42790);
-     Hx(6649);
+     var nd = NT(42548),
+       vd = NT(42562);
+     NT(6744);
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12829` → after: `L13414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13414) · [Before (L12829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12829)

```diff
-       alpha: tH.o
+       alpha: UN.n
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12831-L12832` → after: `L13416-L13417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13416-L13417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13416-L13417) · [Before (L12831-L12832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12831-L12832)

```diff
-     tH.s, tH.r, yK.f.always;
-     const MK = eK(WH.n),
+     UN.s, UN.q, nd.f.always;
+     const Od = Zd(tN.k),
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12848-L12849` → after: `L13433-L13434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13433-L13434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13433-L13434) · [Before (L12848-L12849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12848-L12849)

```diff
-                 const Bx = vK(`${Ex.name}BlkMdl${Kx<2?1:2}`);
-                 return Bx.KJ = !1, Bx.rotation.set(...rx), Bx.position.set(...vx), Bx.bakeCurrentTransformIntoVertices(), Bx.material = Hx, Bx
+                 const xT = Gd(`${wT.name}BlkMdl${dT<2?1:2}`);
+                 return xT.WH = !1, xT.rotation.set(...yT), xT.position.set(...rT), xT.bakeCurrentTransformIntoVertices(), xT.material = NT, xT
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12852` → after: `L13437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13437) · [Before (L12852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12852)

```diff
-             return rx.KJ = !1, rx
+             return yT.WH = !1, yT
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12862` → after: `L13447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13447) · [Before (L12862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12862)

```diff
-             return pK(xx, Ex, TK(xx, Ex.name, cx.e))
+             return Bd(TT, wT, Wd(TT, wT.name, oT.d))
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12880` → after: `L13465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13465) · [Before (L12880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12880)

```diff
-             (0, EK.d)(xx);
+             (0, yd.c)(TT);
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12888` → after: `L13473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13473) · [Before (L12888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12888)

```diff
-             (0, EK.d)(xx);
+             (0, yd.c)(TT);
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12891` → after: `L13476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13476) · [Before (L12891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12891)

```diff
-               gK ??= bK(xx, JH.e, FK);
+               qd ??= gd(TT, vN.d, Kd);
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12893` → after: `L13478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13478) · [Before (L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12893)

```diff
-                 Kx = (0, JH.v)(Ex) ? Hx.gate : Hx.top,
+                 dT = (0, vN.t)(wT) ? NT.gate : NT.top,
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12899` → after: `L13484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13484) · [Before (L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12899)

```diff
-                 of JH.k) {
+                 of vN.j) {
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12901` → after: `L13486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13486) · [Before (L12901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12901)

```diff
-                 rx.set(Hx, (() => nK(xx, Ex, `${Ex.name}|${Hx}FenceGateModel`, qK(Kx, vx, Bx))))
+                 yT.set(NT, (() => Ld(TT, wT, `${wT.name}|${NT}FenceGateModel`, Pd(dT, rT, xT))))
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12911` → after: `L13496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13496) · [Before (L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12911)

```diff
-             (0, hx.d)().getMetaInfo(Ex).halfblockPlacement === lH.e.top && (xx.rotation.x = Math.PI)
+             (0, mT.d)().getMetaInfo(wT).halfblockPlacement === zN.c.top && (TT.rotation.x = Math.PI)
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12919-L12922` → after: `L13504-L13507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13504-L13507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13504-L13507) · [Before (L12919-L12922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12919-L12922)

```diff
-               vx = yx.h[Ex].name,
-               Bx = null !== (Hx = vx.split("|")[2]) && void 0 !== Hx ? Hx : "rot1",
-               ox = "open" === (null !== (Kx = vx.split("|")[3]) && void 0 !== Kx ? Kx : "closed");
-             "rot1" === Bx && ox ? (xx.position.x += rx, xx.rotation.y += 3 * Math.PI / 2) : "rot1" !== Bx || ox ? "rot2" === Bx && ox ? xx.position.z -= rx : "rot2" !== Bx || ox ? "rot3" === Bx && ox ? (xx.position.x -= rx, xx.rotation.y += Math.PI / 2) : "rot3" !== Bx || ox ? "r … [truncated]
+               rT = qT.i[wT].name,
+               xT = "open" === (null !== (NT = rT.split("|")[3]) && void 0 !== NT ? NT : "closed"),
+               YT = `rot${(0,ON.c)(Number((null!==(dT=rT.split("|")[2])&&void 0!==dT?dT:"rot1").slice(3)),xT,(0,ON.h)(rT))}`;
+             "rot1" === YT && xT ? (TT.position.x += yT, TT.rotation.y += 3 * Math.PI / 2) : "rot1" !== YT || xT ? "rot2" === YT && xT ? TT.position.z -= yT : "rot2" !== YT || xT ? "rot3" === YT && xT ? (TT.position.x -= yT, TT.rotation.y += Math.PI / 2) : "rot3" !== YT || xT ? "r … [truncated]
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12929-L12930` → after: `L13514-L13515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13514-L13515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13514-L13515) · [Before (L12929-L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12929-L12930)

```diff
-             const Kx = yx.h[Ex].name,
-               rx = "open" === (null !== (Hx = Kx.split("|")[3]) && void 0 !== Hx ? Hx : "closed"),
+             const dT = qT.i[wT].name,
+               yT = "open" === (null !== (NT = dT.split("|")[3]) && void 0 !== NT ? NT : "closed"),
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12934-L12935` → after: `L13519-L13520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13519-L13520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13519-L13520) · [Before (L12934-L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12934-L12935)

```diff
-               const Ex = null !== (Bx = Kx.split("|")[2]) && void 0 !== Bx ? Bx : "rot1";
-               "rot4" === Ex ? (xx.position.x += vx, xx.rotation.y += 3 * Math.PI / 2) : "rot1" === Ex ? xx.position.z -= vx : "rot2" === Ex ? (xx.position.x -= vx, xx.rotation.y += Math.PI / 2) : "rot3" === Ex && (xx.position.z += vx, xx.rotation.y += Math.PI)
+               const wT = null !== (xT = dT.split("|")[2]) && void 0 !== xT ? xT : "rot1";
+               "rot4" === wT ? (TT.position.x += rT, TT.rotation.y += 3 * Math.PI / 2) : "rot1" === wT ? TT.position.z -= rT : "rot2" === wT ? (TT.position.x -= rT, TT.rotation.y += Math.PI / 2) : "rot3" === wT && (TT.position.z += rT, TT.rotation.y += Math.PI)
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12956` → after: `L13541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13541) · [Before (L12956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12956)

```diff
-       if (!Hx) throw new Error(`Unknown block mesh type: ${xx}`);
+       if (!NT) throw new Error(`Unknown block mesh type: ${TT}`);
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12971` → after: `L13556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13556) · [Before (L12971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12971)

```diff
-       } = yx.h[Ex];
+       } = qT.i[wT];
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12978-L12980` → after: `L13563-L13565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13563-L13565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13563-L13565) · [Before (L12978-L12980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12978-L12980)

```diff
-       iK(xx, Ex), void 0 !== yx.h[Ex].rotatableOffsetAmt && (Kx = yx.h[Ex].rotatableOffsetAmt);
-       const rx = null !== (Hx = yx.h[Ex].name.split("|")[2]) && void 0 !== Hx ? Hx : "rot1";
-       "rot1" === rx ? xx.position.z -= Kx : "rot2" === rx ? xx.position.x -= Kx : "rot3" === rx ? xx.position.z += Kx : "rot4" === rx && (xx.position.x += Kx)
+       Ty(TT, wT), void 0 !== qT.i[wT].rotatableOffsetAmt && (dT = qT.i[wT].rotatableOffsetAmt);
+       const yT = null !== (NT = qT.i[wT].name.split("|")[2]) && void 0 !== NT ? NT : "rot1";
+       "rot1" === yT ? TT.position.z -= dT : "rot2" === yT ? TT.position.x -= dT : "rot3" === yT ? TT.position.z += dT : "rot4" === yT && (TT.position.x += dT)
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12985-L12986` → after: `L13570-L13571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13570-L13571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13570-L13571) · [Before (L12985-L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12985-L12986)

```diff
-       const rx = yx.h[Ex],
-         vx = null !== (Hx = rx.name.split("|")[2]) && void 0 !== Hx ? Hx : "rot1",
+       const yT = qT.i[wT],
+         rT = null !== (NT = yT.name.split("|")[2]) && void 0 !== NT ? NT : "rot1",
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12991-L12992` → after: `L13576-L13577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13576-L13577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13576-L13577) · [Before (L12991-L12992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L12991-L12992)

```diff
-         } = null !== (Kx = rx.customModelInfo) && void 0 !== Kx ? Kx : {},
-         cx = (0, WH.k)((0, WH.r)(rx));
+         } = null !== (dT = yT.customModelInfo) && void 0 !== dT ? dT : {},
+         oT = (0, tN.j)((0, tN.n)(yT));
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13006` → after: `L13591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13591) · [Before (L13006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13006)

```diff
-     const CK = [246, 0, 1, 8, 3, 195, 137, 7, 111, "f", "d", 255, "length", "c", 99, 95, "undefined", void 0, 59, 119, 192, "b", 63, 6, "fromCodePoint", 12, "push", 43, "a", 9, 38, 91, "e", 8191, 88, 13, 14, 141, !1, 177, 28, 5, 78, 4, 106, 186, 2, 224, 54, 11, "i", "j"];
+     const dy = [1, "b", 0, "h", "c", 204, 7, 5, 147, "d", 8, 255, "length", 114, 3, "a", 128, "undefined", void 0, 80, 39, 63, 6, "fromCodePoint", 12, "push", 53, 85, "f", 126, 192, 200];
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13009-L13024` → after: `L13594-L13606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13594-L13606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13594-L13606) · [Before (L13009-L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13009-L13024)

```diff
-       return xx[CK[12]] = CK[2], typeof zK[xx[CK[1]]] === CK[16] ? zK[xx[CK[1]]] = function(...xx) {
-         for (Hr(xx[CK[12]] = CK[2], xx[CK[5]] = 'BqCY@`&6^khGUSOd{~F.8[#4Lg_;"IiQX?=ZzJvcDl1b|2os$Pf]5!K>Etxy%RAr*MT/<3W9n07Na+:ejump,)Vw(H}', xx[-CK[0]] = "" + (xx[CK[1]] || ""), xx[CK[4]] = xx[-CK[0]].length, xx[CK[10]] = [], xx[-CK[8]] = CK[1], xx[CK[9]] = CK[1], xx[CK[7]] = - … [truncated]
-           if (xx[-CK[6]] = xx[CK[5]].indexOf(xx[-CK[0]][xx[CK[3]]]), xx[-CK[6]] !== -CK[2])
-             if (xx[CK[7]] < CK[1]) xx[CK[7]] = xx[-CK[6]];
-             else {
-               Hr(xx[CK[7]] += xx[-CK[6]] * CK[31], xx[-CK[8]] |= xx[CK[7]] << xx[CK[9]], xx[CK[9]] += (xx[CK[7]] & CK[33]) > CK[34] ? CK[35] : CK[36]);
-               do {
-                 Hr(xx[CK[10]].push(xx[-CK[8]] & CK[11]), xx[-CK[8]] >>= CK[3], xx[CK[9]] -= CK[3])
-               } while (xx[CK[9]] > CK[7]);
-               xx[CK[7]] = -CK[2]
-             } return xx[CK[7]] > -CK[2] && xx[CK[10]].push((xx[-CK[8]] | xx[CK[7]] << xx[CK[9]]) & CK[11]), xr(xx[CK[10]])
-       }(NK[xx[CK[1]]]) : zK[xx[CK[1]]]
-     }
- 
-     function xr(...xx) {
-       return xx[CK[12]] = CK[2], typeof Lv !== CK[16] && Lv ? (new Lv).decode(new Ov(xx[CK[1]])) : typeof Wv !== CK[16] && Wv ? Wv.from(xx[CK[1]]).toString("utf-8") : Nv(xx[CK[1]])
+       for (ry(TT[dy[12]] = dy[0], TT[dy[0]] = '&CfFZUYThsOrJPB_9v+g3V2xHR"Mc=zt%><Ly7(W4];1pjAS!i)o.@[uGD{a^#Qb|d:wqI~lXn$}e0m/8?,ENk`56K*', TT[dy[1]] = "" + (TT[dy[2]] || ""), TT[dy[4]] = TT[dy[1]].length, TT[dy[9]] = [], TT[dy[7]] = dy[2], TT[-dy[8]] = dy[2], TT[dy[6]] = -dy[0] … [truncated]
+         if (TT[dy[5]] = TT[dy[0]].indexOf(TT[dy[1]][TT[dy[3]]]), TT[dy[5]] !== -dy[0])
+           if (TT[dy[6]] < dy[2]) TT[dy[6]] = TT[dy[5]];
+           else {
+             ry(TT[dy[6]] += 91 * TT[dy[5]], TT[dy[7]] |= TT[dy[6]] << TT[-dy[8]], TT[-dy[8]] += (8191 & TT[dy[6]]) > 88 ? 13 : 14);
+             do {
+               ry(TT[dy[9]].push(TT[dy[7]] & dy[11]), TT[dy[7]] >>= dy[10], TT[-dy[8]] -= dy[10])
+             } while (TT[-dy[8]] > dy[6]);
+             TT[dy[6]] = -dy[0]
+           } return TT[dy[6]] > -dy[0] && TT[dy[9]].push((TT[dy[7]] | TT[dy[6]] << TT[-dy[8]]) & dy[11]),
+         function(...TT) {
+           return TT[dy[12]] = dy[0], typeof vr !== dy[17] && vr ? (new vr).decode(new Jr(TT[dy[2]])) : typeof Or !== dy[17] && Or ? Or.from(TT[dy[2]]).toString("utf-8") : Ir(TT[dy[2]])
+         }(TT[dy[9]])
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13032-L13082` → after: `L13612-L13648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13612-L13648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13612-L13648) · [Before (L13032-L13082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13032-L13082)

```diff
-     Hr(zK = {}, NK = ["6<}X&$2q)x6RC`?1DIP]0z=i^~TX*y^", "XY|I43<x@K6Y0$`bfKJQCu%owx#An9cgN]+am?<o9*]", "YUI>^$iFXFD", ">$KaOu3tMFVtDp%Z7$#6", "6K3h>r%osTc>eO:_mgv6$<B^&>*OZm!;AK~:U3H~1y]", "i%V6GA7De^{<4_&v", "6<O?+20tH~~e^{}ZB[M&zZi7%A9%YWsc#oe@q$l.;y<E9xzi;Mjk[DN6RFH^q", "7GJ6 … [truncated]
-       Hr(xx[CK[12]] = CK[1], xx[-CK[15]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], xx[CK[13]] = CK[17], xx[CK[14]] = []);
-       try {
-         Hr(xx[CK[13]] = Object, xx[CK[14]][CK[26]]("".__proto__.constructor.name))
-       } catch (NK) {}
-       xx: for (xx[CK[4]] = CK[1]; xx[CK[4]] < xx[-CK[15]][CK[12]]; xx[CK[4]]++) try {
-         for (xx[CK[13]] = xx[-CK[15]][xx[CK[4]]](), xx[CK[9]] = CK[1]; xx[CK[9]] < xx[CK[14]][CK[12]]; xx[CK[9]]++)
-           if (typeof xx[CK[13]][xx[CK[14]][xx[CK[9]]]] === CK[16]) continue xx;
- ... (35 more removed lines; see GitHub link above)
+     ry(wy = {}, Ny = [">=sM&!xIY", '_%[e!~qz<s#Bf7,4j<(eFurP}r)rT"n(5~+oI!{f', "|nr0^W/]^aVu:iB3M^ItkE#S#@^8}ldvxYf", 'vlH[[,3f+s"Xa,+c*GI.PI$.Zs.ngMax*<4ne!`8KvH!]![4^q~e?D&', 'KQd%u0v=)[F#g"!4s$hs<4bStJcXz"Z+Vl#c`(kx8^}%W(4g*!Be_(&', "Ol^0?D%faGZq`~P", "`oqu]}R@^d?iky$(c$tZRl{+ … [truncated]
+         ry(TT[dy[12]] = dy[2], TT[dy[15]] = [function() {
+           return globalThis
+         }, function() {
+           return global
+         }, function() {
+           return window
+         }, function() {
+           return new Function("return this")()
+         }], TT[dy[13]] = dy[18], TT[dy[4]] = []);
+         try {
+           ry(TT[dy[13]] = Object, TT[dy[4]][dy[25]]("".__proto__.constructor.name))
+         } catch (Ny) {}
+         TT: for (TT[dy[14]] = dy[2]; TT[dy[14]] < TT[dy[15]][dy[12]]; TT[dy[14]]++) try {
+           for (TT[dy[13]] = TT[dy[15]][TT[dy[14]]](), TT[-dy[16]] = dy[2]; TT[-dy[16]] < TT[dy[4]][dy[12]]; TT[-dy[16]]++)
+             if (typeof TT[dy[13]][TT[dy[4]][TT[-dy[16]]]] === dy[17]) continue TT;
+ ... (21 more added lines; see GitHub link above)
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13085` → after: `L13651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13651) · [Before (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13085)

```diff
-       return `${xx}|${Ex}|${Hx}`
+       return `${TT}|${wT}|${NT}`
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13089` → after: `L13655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13655) · [Before (L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13089)

```diff
-         this.hK = new Map
+         this.rd = new Map
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13097-L13098` → after: `L13663-L13664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13663-L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13663-L13664) · [Before (L13097-L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13097-L13098)

```diff
-         if (0 === this.hK.size) return !1;
-         const Kx = this.hK.get(Kr(xx, Ex, Hx));
+         if (0 === this.rd.size) return !1;
+         const dT = this.rd.get(xy(TT, wT, NT));
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13105` → after: `L13671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13671) · [Before (L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13105)

```diff
-           of this.hK.values()) xx(Ex[0], Ex[1], Ex[2])
+           of this.rd.values()) TT(wT[0], wT[1], wT[2])
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13112` → after: `L13678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13678) · [Before (L13112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13112)

```diff
-         0 !== this.hK.size && !1 === (null === (Kx = this.hK.get(Kr(xx, Ex, Hx))) || void 0 === Kx ? void 0 : Kx.confirmed) && this.remove(xx, Ex, Hx)
+         0 !== this.rd.size && !1 === (null === (dT = this.rd.get(xy(TT, wT, NT))) || void 0 === dT ? void 0 : dT.confirmed) && this.remove(TT, wT, NT)
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13116-L13117` → after: `L13682-L13683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13682-L13683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13682-L13683) · [Before (L13116-L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13116-L13117)

```diff
-           hK: Ex,
-           SK: Hx
+           rd: wT,
+           Vd: NT
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13121-L13124` → after: `L13687-L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13687-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13687-L13690) · [Before (L13121-L13124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13121-L13124)

```diff
-             PK: Kx,
-             ZK: rx,
-             jK: vx,
-             YK: Bx
+             xd: dT,
+             Yd: yT,
+             Gd: rT,
+             od: xT
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13129` → after: `L13695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13695) · [Before (L13129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13129)

```diff
-         if (0 === this.hK.size) return;
+         if (0 === this.rd.size) return;
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13131-L13132` → after: `L13697-L13698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13697-L13698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13697-L13698) · [Before (L13131-L13132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13131-L13132)

```diff
-           rx = this.hK.get(Kx);
-         rx && (this.hK.delete(Kx), (0, hx.e)().uF.deleteEntity(rx.eId))
+           yT = this.rd.get(dT);
+         yT && (this.rd.delete(dT), (0, mT.e)().lK.deleteEntity(yT.eId))
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13135-L13136` → after: `L13701-L13702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13701-L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13701-L13702) · [Before (L13135-L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13135-L13136)

```diff
-         if (0 === this.hK.size) return;
-         const Kx = this.hK.get(Kr(xx, Ex, Hx));
+         if (0 === this.rd.size) return;
+         const dT = this.rd.get(xy(TT, wT, NT));
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13140-L13142` → after: `L13706-L13708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13706-L13708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13706-L13708) · [Before (L13140-L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13140-L13142)

```diff
-         if (0 !== this.hK.size)
-           for (const Kx of [...this.hK.values()]) {
-             const [rx, vx, Bx] = (0, xE.L)(Kx.pos);
+         if (0 !== this.rd.size)
+           for (const dT of [...this.rd.values()]) {
+             const [yT, rT, xT] = (0, Tw.C)(dT.pos);
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13147-L13148` → after: `L13713-L13714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13713-L13714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13713-L13714) · [Before (L13147-L13148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13147-L13148)

```diff
-         if (0 !== this.hK.size)
-           for (const Ex of [...this.hK.values()]) null === Ex.disposeAt ? xx > Ex.landsAtMs + 500 && (console.warn(`Growing block at ${Ex.pos.join(",")} never finished, removing its visual`), this.remove(Ex.pos[0], Ex.pos[1], Ex.pos[2])) : xx >= Ex.disposeAt && this.remove(Ex.pos … [truncated]
+         if (0 !== this.rd.size)
+           for (const wT of [...this.rd.values()]) null === wT.disposeAt ? TT > wT.landsAtMs + 500 && (console.warn(`Growing block at ${wT.pos.join(",")} never finished, removing its visual`), this.remove(wT.pos[0], wT.pos[1], wT.pos[2])) : TT >= wT.disposeAt && this.remove(wT.pos … [truncated]
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13158` → after: `L13724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13724) · [Before (L13158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13158)

```diff
-           Tx = this.hK.get(cx);
+           VT = this.rd.get(oT);
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13161-L13162` → after: `L13727-L13728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13727-L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13727-L13728) · [Before (L13161-L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13161-L13162)

```diff
-           const xx = vx.uF.getState(Tx.eId, "growingBlock"),
-             Ex = (0, IH.l)(xx, ox, Bx);
+           const TT = rT.lK.getState(VT.eId, "growingBlock"),
+             wT = (0, qN.q)(TT, YT, xT);
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13165-L13166` → after: `L13731-L13732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13731-L13732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13731-L13732) · [Before (L13165-L13166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13165-L13166)

```diff
-         if (fx().aB(vx.uF.kG(vx.gM), xx) > 64) return;
-         const px = hx.i.itemsClient[Ex].getGrowingMesh(),
+         if (GT().gx(rT.lK.XM(rT.wZ), TT) > 64) return;
+         const hT = mT.f.itemsClient[wT].getGrowingMesh(),
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13170` → after: `L13736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13736) · [Before (L13170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13170)

```diff
-             mp: px.mp.clone()
+             Ih: hT.Ih.clone()
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13174-L13176` → after: `L13740-L13742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13740-L13742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13740-L13742) · [Before (L13174-L13176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13174-L13176)

```diff
-         px.rotation.set(Px.rotation.x, Px.rotation.y, Px.rotation.z), (0, aH.p)(px, 0, 0, 0);
-         const jx = vx.uF.add([xx[0], xx[1], xx[2]], 1, 1);
-         vx.uF.T_(jx, vx.uF.names.mesh, {
+         hT.rotation.set(WT.rotation.x, WT.rotation.y, WT.rotation.z), (0, kN.o)(hT, 0, 0, 0);
+         const FT = rT.lK.add([TT[0], TT[1], TT[2]], 1, 1);
+         rT.lK.YTT(FT, rT.lK.names.mesh, {
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13180` → after: `L13746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13746) · [Before (L13180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13180)

```diff
-         const Yx = vx.Xp.Cvx(Ex),
+         const RT = rT.Ph.WYT(wT),
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13182` → after: `L13748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13748) · [Before (L13182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13182)

```diff
-         vx.uF.T_(jx, "growingBlock", {
+         rT.lK.YTT(FT, "growingBlock", {
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13186` → after: `L13752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13752) · [Before (L13186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13186)

```diff
-         }), this.hK.set(cx, {
+         }), this.rd.set(oT, {
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13188` → after: `L13754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13754) · [Before (L13188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13188)

```diff
-           fT: Ex,
+           mV: wT,
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13196` → after: `L13762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13762) · [Before (L13196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13196)

```diff
-         for (const xx of [...this.hK.values()]) this.remove(xx.pos[0], xx.pos[1], xx.pos[2])
+         for (const TT of [...this.rd.values()]) this.remove(TT.pos[0], TT.pos[1], TT.pos[2])
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13206` → after: `L13772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13772) · [Before (L13206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13206)

```diff
-             return Kx.Xp.iJ(Kx.xh.FHx(xx, Ex, Hx))
+             return dT.Ph.pH(dT.rm.XdT(TT, wT, NT))
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13211` → after: `L13777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13777) · [Before (L13211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13211)

```diff
-           return !(null === (xx = (0, hx.e)().fR) || void 0 === xx || !xx.ezBridging) && YE.d.get("clientEscMenuOptions").ezBridging
+           return !(null === (TT = (0, mT.e)().Wk) || void 0 === TT || !TT.ezBridging) && Rw.b.get("clientEscMenuOptions").ezBridging
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13217-L13219` → after: `L13783-L13785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13783-L13785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13783-L13785) · [Before (L13217-L13219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13217-L13219)

```diff
-           if (Kx.Um) return null;
-           if (Kx.Scx) return null;
-           const rx = Kx.uF.kG(Kx.gM),
+           if (dT.E1) return null;
+           if (dT.kVT) return null;
+           const yT = dT.lK.XM(dT.wZ),
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13221` → after: `L13787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13787) · [Before (L13221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13221)

```diff
-             Bx = YE.d.get("isTouchScreen") || (0, eH.k)() ? void 0 : rx,
+             xT = Rw.b.get("isTouchScreen") || (0, JN.j)() ? void 0 : yT,
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13223-L13227` → after: `L13789-L13793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13789-L13793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13789-L13793) · [Before (L13223-L13227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13223-L13227)

```diff
-           Kx.uox(null !== (Ex = Kx.FEx) && void 0 !== Ex ? Ex : Kx.camera.N7(), ox);
-           const fx = null !== (Hx = Kx.pox) && void 0 !== Hx ? Hx : Kx.camera.XKx(),
-             cx = (Kx.FEx ? Kx.camera.DEx : 0) + (0, hx.d)().getBlockReach(Kx.gM),
-             Tx = Kx.pickBlock(ox, fx, cx, ((Ex, Hx, rx, ox) => !!Kx.ucx(Ex) || !(rx > vx || Kx.uF.XEx(Hx, rx, ox, Kx.Xp.Cvx(xx))) && (!!rr.has(Hx, rx, ox) || (0, IH.i)(this.isSolidAt, Hx, rx, ox, Bx))));
-           if (!Tx || Kx.ucx(Tx.dL)) return null;
+           dT.EGT(null !== (wT = dT.lNT) && void 0 !== wT ? wT : dT.camera.K4(), YT);
+           const GT = null !== (NT = dT.fGT) && void 0 !== NT ? NT : dT.camera.EyT(),
+             oT = (dT.lNT ? dT.camera.UNT : 0) + (0, mT.d)().getBlockReach(dT.wZ),
+             VT = dT.pickBlock(YT, GT, oT, ((wT, NT, yT, YT) => !!dT.UVT(wT) || !(yT > rT || dT.lK.bNT(NT, yT, YT, dT.Ph.WYT(TT))) && (!!Yy.has(NT, yT, YT) || (0, qN.l)(this.isSolidAt, NT, yT, YT, xT))));
+           if (!VT || dT.UVT(VT.H6)) return null;
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13230-L13231` → after: `L13796-L13797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13796-L13797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13796-L13797) · [Before (L13230-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13230-L13231)

```diff
-           const px = (0, IH.k)(ox, fx, Tx.position);
-           return px > cx ? null : this.canPlaceAt(Tx.position, Tx.dL, xx) ? Kx.PP(ox, fx, px + IH.b, Kx.ucx) ? null : {
+           const hT = (0, qN.p)(YT, GT, VT.position);
+           return hT > oT ? null : this.canPlaceAt(VT.position, VT.H6, TT) ? dT.XW(YT, GT, hT + qN.c, dT.UVT) ? null : {
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13239-L13240` → after: `L13805-L13806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13805-L13806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13805-L13806) · [Before (L13239-L13240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13239-L13240)

```diff
-           if (!xx || Ex.acx) return void this.hide();
-           this.hadTargetLastFrame = !0, null !== xx.tower || Ex.Rcx || Ex.Op.zvx(!1, null, null);
+           if (!TT || wT.lVT) return void this.hide();
+           this.hadTargetLastFrame = !0, null !== TT.tower || wT.bVT || wT.Hh.hYT(!1, null, null);
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13242-L13243` → after: `L13808-L13809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13808-L13809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13808-L13809) · [Before (L13242-L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13242-L13243)

```diff
-             Kx = Ex.iHx(xx.cell, null, vr);
-           (0, aH.p)(Hx, Kx[0] + .5, Kx[1] + .5, Kx[2] + .5), (0, kx.e)(Ex, Hx, xx.cell[0], xx.cell[1], xx.cell[2]), Hx.JQ(!0)
+             dT = wT.pdT(TT.cell, null, Gy);
+           (0, kN.o)(NT, dT[0] + .5, dT[1] + .5, dT[2] + .5), (0, sT.g)(wT, NT, TT.cell[0], TT.cell[1], TT.cell[2]), NT.PU(!0)
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13246` → after: `L13812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13812) · [Before (L13246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13246)

```diff
-           return Ex !== Hx && (0, hx.d)().playerCanPlaceItem((0, hx.e)().gM, xx[0], xx[1], xx[2], Hx)
+           return wT !== NT && (0, mT.d)().playerCanPlaceItem((0, mT.e)().wZ, TT[0], TT[1], TT[2], NT)
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13250` → after: `L13816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13816) · [Before (L13250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13250)

```diff
-           null === (xx = this.ghostMesh) || void 0 === xx || xx.JQ(!1), this.hadTargetLastFrame && (this.hadTargetLastFrame = !1, (0, hx.e)().xcx(!0))
+           null === (TT = this.ghostMesh) || void 0 === TT || TT.PU(!1), this.hadTargetLastFrame && (this.hadTargetLastFrame = !1, (0, mT.e)().xVT(!0))
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13255` → after: `L13821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13821) · [Before (L13255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13255)

```diff
-               Op: Ex
+               Hh: wT
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13257-L13261` → after: `L13823-L13827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13823-L13827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13823-L13827) · [Before (L13257-L13261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13257-L13261)

```diff
-               xx: Hx
-             } = Ex, Kx = (0, sH.h)(Ex, "ezBridgeGhost", (0, xK.b)({
-               width: tH.f,
-               height: tH.f,
-               depth: tH.f
+               AN: NT
+             } = wT, dT = (0, Nd.e)(wT, "ezBridgeGhost", (0, dd.b)({
+               width: UN.h,
+               height: UN.h,
+               depth: UN.h
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13263` → after: `L13829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13829) · [Before (L13263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13263)

```diff
-               ...UK.e,
+               ...vd.b,
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13266-L13267` → after: `L13832-L13833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13832-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13832-L13833) · [Before (L13266-L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13266-L13267)

```diff
-               transparencyMode: yK.l.alphaBlend,
-               alpha: tH.j,
+               transparencyMode: nd.h.alphaBlend,
+               alpha: UN.k,
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13273` → after: `L13839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13839) · [Before (L13273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13273)

```diff
-               xx: Hx,
+               AN: NT,
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13277` → after: `L13843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13843) · [Before (L13277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13277)

```diff
-             const vx = (0, sH.h)(Ex, "ezBridgeGhostOutline", (0, RH.e)((0, tH.c)().map((xx => {
+             const rT = (0, Nd.e)(wT, "ezBridgeGhostOutline", (0, XN.g)((0, UN.e)().map((TT => {
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13285` → after: `L13851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13851) · [Before (L13285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13285)

```diff
-             return vx.KJ = !1, vx.PJ = !0, vx.gHx = !0, vx.material = (0, iH.d)({
+             return rT.WH = !1, rT.RH = !0, rT.bdT = !0, rT.material = (0, QN.d)({
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13287` → after: `L13853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13853) · [Before (L13287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13287)

```diff
-               xx: Hx,
+               AN: NT,
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13289` → after: `L13855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13855) · [Before (L13289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13289)

```diff
-             }).mirror, vx.parent = Kx, Ex.UHx(vx), Kx.KJ = !1, Kx.PJ = !0, Kx.gHx = !0, Ex.UHx(Kx), Kx.JQ(!1), Kx
+             }).mirror, rT.parent = dT, wT.idT(rT), dT.WH = !1, dT.RH = !0, dT.bdT = !0, wT.idT(dT), dT.PU(!1), dT
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13305` → after: `L13871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13871) · [Before (L13305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13305)

```diff
-           const vx = Array.isArray(rx) ? rx : cr;
+           const rT = Array.isArray(yT) ? yT : my;
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13325` → after: `L13891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13891) · [Before (L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13325)

```diff
-     var Pr = Hx(3572),
+     var Ry = NT(3631),
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13327` → after: `L13893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13893) · [Before (L13327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13327)

```diff
-       jr = Hx(41321);
+       Ay = NT(41107);
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13333` → after: `L13899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13899) · [Before (L13333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13333)

```diff
-         return 32 === xx && Ex.isBloxdWasmReady() ? new Yr(xx, Ex, Ex.getBloxdWasm().wP.xj(), Hx) : Yr.js(xx)
+         return 32 === TT && wT.isBloxdWasmReady() ? new Dy(TT, wT, wT.getBloxdWasm().jW.GF(), NT) : Dy.js(TT)
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13336` → after: `L13902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13902) · [Before (L13336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13336)

```diff
-         this.size = xx, this.wasm = Ex, this.Dp = Kx, this.volume = void 0, this.xh = void 0, this.held = new Map, this.unsubscribe = [], this.volume = xx * xx * xx, this.xh = Hx, Ex && this.unsubscribe.push(Ex.onBloxdWasmMemoryGrown((xx => {
+         this.size = TT, this.wasm = wT, this.Kh = dT, this.volume = void 0, this.rm = void 0, this.held = new Map, this.unsubscribe = [], this.volume = TT * TT * TT, this.rm = NT, wT && this.unsubscribe.push(wT.onBloxdWasmMemoryGrown((TT => {
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13343` → after: `L13909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13909) · [Before (L13343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13343)

```diff
-         return this.xh
+         return this.rm
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13345-L13346` → after: `L13911-L13912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13911-L13912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13911-L13912) · [Before (L13345-L13346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13345-L13346)

```diff
-       Qcx() {
-         return this.xh ? null : this.newArray()
+       EVT() {
+         return this.rm ? null : this.newArray()
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13349` → after: `L13915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13915) · [Before (L13349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13349)

```diff
-         if (xx && (this.held.has(xx) || !this.xh)) return xx;
+         if (TT && (this.held.has(TT) || !this.rm)) return TT;
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13351` → after: `L13917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13917) · [Before (L13351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13351)

```diff
-           const Hx = Ex.yZ(!xx);
+           const NT = wT.JB(!TT);
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13354` → after: `L13920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13920) · [Before (L13354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13354)

```diff
-             ptr: Ex.Yj(Hx)
+             ptr: wT.kF(NT)
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13357` → after: `L13923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13923) · [Before (L13357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13357)

```diff
-         if (!Ex) return null !== xx && void 0 !== xx ? xx : this.newArray();
+         if (!wT) return null !== TT && void 0 !== TT ? TT : this.newArray();
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13365-L13366` → after: `L13931-L13932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13931-L13932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13931-L13932) · [Before (L13365-L13366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13365-L13366)

```diff
-         return Ex && this.xh ? {
-           xh: this.xh,
+         return wT && this.rm ? {
+           rm: this.rm,
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13371` → after: `L13937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13937) · [Before (L13371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13371)

```diff
-         if (!this.xh) return null;
+         if (!this.rm) return null;
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13376` → after: `L13942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13942) · [Before (L13376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13376)

```diff
-       Sfx(xx, Ex, Hx, Kx) {
+       XoT(TT, wT, NT, dT) {
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13379` → after: `L13945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13945) · [Before (L13379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13379)

```diff
-           Kx.Hj(xx, Ex, Hx, rx.slot)
+           dT.VF(TT, wT, NT, yT.slot)
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13385` → after: `L13951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13951) · [Before (L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13385)

```diff
-           xx.OZ(Ex.slot)
+           TT.TF(wT.slot)
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13390-L13391` → after: `L13956-L13957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13956-L13957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13956-L13957) · [Before (L13390-L13391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13390-L13391)

```diff
-           Hx = Ex && this.call("encoding a chunk", (xx => xx.eZ(Ex.slot)));
-         return null !== Hx && void 0 !== Hx ? Hx : jr.encode(xx.data)
+           NT = wT && this.call("encoding a chunk", (TT => TT.tB(wT.slot)));
+         return null !== NT && void 0 !== NT ? NT : Ay.encode(TT.data)
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13398-L13399` → after: `L13964-L13965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13964-L13965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13964-L13965) · [Before (L13398-L13399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13398-L13399)

```diff
-         const Hx = null !== (xx = null === (Ex = this.xh) || void 0 === Ex ? void 0 : Ex.WZ()) && void 0 !== xx ? xx : 0;
-         if (Hx !== this.held.size) throw new Error(`The chunk store holds ${Hx} slots for ${this.held.size} arrays`)
+         const NT = null !== (TT = null === (wT = this.rm) || void 0 === wT ? void 0 : wT.wF()) && void 0 !== TT ? TT : 0;
+         if (NT !== this.held.size) throw new Error(`The chunk store holds ${NT} slots for ${this.held.size} arrays`)
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13405` → after: `L13971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13971) · [Before (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13405)

```diff
-         if (!this.xh) return null;
+         if (!this.rm) return null;
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13407` → after: `L13973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13973) · [Before (L13407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13407)

```diff
-           return Ex(this.xh)
+           return wT(this.rm)
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13411` → after: `L13977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13977) · [Before (L13411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13411)

```diff
-           return this.Dp(new Error(`The wasm chunk store failed ${xx} (${Ex}), so chunks are plain arrays from now on`)), null
+           return this.Kh(new Error(`The wasm chunk store failed ${TT} (${wT}), so chunks are plain arrays from now on`)), null
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13420-L13421` → after: `L13986-L13987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R13986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L13986-L13987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L13986-L13987) · [Before (L13420-L13421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13420-L13421)

```diff
-         if (!this.xh) return;
-         this.xh = null;
+         if (!this.rm) return;
+         this.rm = null;
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13435` → after: `L14001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14001) · [Before (L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13435)

```diff
-         this.aP = [], this.Icx = new wE.f, this.Ucx = {
+         this.gW = [], this.pVT = new gw.f, this.JVT = {
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13438` → after: `L14004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14004) · [Before (L13438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13438)

```diff
-         }, this.kcx = {
+         }, this.OVT = {
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13441` → after: `L14007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14007) · [Before (L13441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13441)

```diff
-         }, this.Jcx = {
+         }, this.ZVT = {
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13444` → after: `L14010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14010) · [Before (L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13444)

```diff
-         }, this.ecx = !1, this.mcx = null, this.Ocx = [], this.Wcx = [], this.icx = new Map, this.zcx = [NaN, NaN, NaN], this.Ncx = !1
+         }, this.IVT = !1, this.tVT = null, this.QVT = [], this.HVT = [], this.ThT = new Map, this.whT = [NaN, NaN, NaN], this.NhT = !1
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13446` → after: `L14012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14012) · [Before (L13446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13446)

```diff
-       Ccx(xx, Ex, Hx) {
+       dhT(TT, wT, NT) {
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13449` → after: `L14015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14015) · [Before (L13449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13449)

```diff
-         this.mcx = rx, this.Ocx = [];
+         this.tVT = yT, this.QVT = [];
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13452-L13453` → after: `L14018-L14019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14018-L14019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14018-L14019) · [Before (L13452-L13453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13452-L13453)

```diff
-             for (var cx = -vx; cx <= vx; cx++) rx(ox, fx, cx) && this.Ocx.push([ox, fx, cx]);
-         for (var Tx of (br(this.Icx, Kx, Hx(Kx[0], Kx[1])), this.aP)) Tx.fHx = 0
+             for (var oT = -rT; oT <= rT; oT++) yT(YT, GT, oT) && this.QVT.push([YT, GT, oT]);
+         for (var VT of (gy(this.pVT, dT, NT(dT[0], dT[1])), this.gW)) VT.ydT = 0
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13455` → after: `L14021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14021) · [Before (L13455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13455)

```diff
-       OKx(xx, Ex) {
+       tyT(TT, wT) {
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13458` → after: `L14024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14024) · [Before (L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13458)

```diff
-           var [rx, vx, Bx] = Ex.Prx(Math.floor(Kx[0]), Math.floor(Kx[1]), Math.floor(Kx[2]));
+           var [yT, rT, xT] = wT.ArT(Math.floor(dT[0]), Math.floor(dT[1]), Math.floor(dT[2]));
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13463` → after: `L14029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14029) · [Before (L13463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13463)

```diff
-             fHx: 0
+             ydT: 0
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13466` → after: `L14032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14032) · [Before (L13466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13466)

```diff
-         var ox = this.aP;
+         var YT = this.gW;
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13470` → after: `L14036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14036) · [Before (L13470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13470)

```diff
-             cx && (fx.fHx = cx.fHx)
+             oT && (GT.ydT = oT.ydT)
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13472-L13473` → after: `L14038-L14039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14038-L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14038-L14039) · [Before (L13472-L13473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13472-L13473)

```diff
-           for (var Tx of ox) !ar(Hx, Tx.i, Tx.j, Tx.k) && this.Wcx.length < 16 && this.Wcx.push(Tx);
-           this.aP = Hx
+           for (var VT of YT) !Xy(NT, VT.i, VT.j, VT.k) && this.HVT.length < 16 && this.HVT.push(VT);
+           this.gW = NT
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13477` → after: `L14043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14043) · [Before (L13477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13477)

```diff
-         return this.aP.length > 0 || this.Wcx.length > 0
+         return this.gW.length > 0 || this.HVT.length > 0
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13480` → after: `L14046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14046) · [Before (L13480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13480)

```diff
-         this.aP.length > 0 && this.icx.set(xx + "|" + Ex + "|" + Hx, performance.now() + 5e3)
+         this.gW.length > 0 && this.ThT.set(TT + "|" + wT + "|" + NT, performance.now() + 5e3)
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13482-L13483` → after: `L14048-L14049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14048-L14049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14048-L14049) · [Before (L13482-L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13482-L13483)

```diff
-       cHx(xx, Ex, Hx) {
-         if (0 === this.icx.size) return !1;
+       rdT(TT, wT, NT) {
+         if (0 === this.ThT.size) return !1;
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13485-L13486` → after: `L14051-L14052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14051-L14052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14051-L14052) · [Before (L13485-L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13485-L13486)

```diff
-           rx = this.icx.get(Kx);
-         return void 0 !== rx && (performance.now() < rx || (this.icx.delete(Kx), !1))
+           yT = this.ThT.get(dT);
+         return void 0 !== yT && (performance.now() < yT || (this.ThT.delete(dT), !1))
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13488-L13491` → after: `L14054-L14057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14054-L14057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14054-L14057) · [Before (L13488-L13491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13488-L13491)

```diff
-       Vcx(xx) {
-         if (this.ecx) {
-           for (var Ex of this.aP) Rr(this.Ocx, Ex, xx);
-           this.ecx = !1
+       aVT(TT) {
+         if (this.IVT) {
+           for (var wT of this.gW) Uy(this.QVT, wT, TT);
+           this.IVT = !1
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13493-L13494` → after: `L14059-L14060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14059-L14060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14059-L14060) · [Before (L13493-L13494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13493-L13494)

```diff
-         for (var Hx of this.Wcx) Rr(this.Ocx, Hx, xx);
-         this.Wcx.length = 0
+         for (var NT of this.HVT) Uy(this.QVT, NT, TT);
+         this.HVT.length = 0
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13496-L13500` → after: `L14062-L14066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14062-L14066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14062-L14066) · [Before (L13496-L13500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13496-L13500)

```diff
-       Mcx(xx, Ex, Hx, Kx) {
-         var rx = this.zcx;
-         Ex[0] === rx[0] && Ex[1] === rx[1] && Ex[2] === rx[2] || (rx[0] = Ex[0], rx[1] = Ex[1], rx[2] = Ex[2], this.icx.clear()), !Hx && this.aP.length > 0 && !this.Ncx && (console.warn("noa: second loading centres set without a chunkRequestArea, so they load chunks however far a … [truncated]
-         for (var vx = Hx || [1 / 0, 1 / 0], Bx = this.kcx, ox = this.Jcx, fx = 0; fx < 3; fx++) ox.min[fx] = Bx.min[fx], ox.max[fx] = Bx.max[fx];
-         for (tr(Bx, xx, vx, Gr, Kx), tr(this.Ucx, xx, vx, dr, Kx), fx = 0; fx < 3; fx++) Bx.min[fx] === ox.min[fx] && Bx.max[fx] === ox.max[fx] || (this.ecx = !0)
+       CVT(TT, wT, NT, dT) {
+         var yT = this.whT;
+         wT[0] === yT[0] && wT[1] === yT[1] && wT[2] === yT[2] || (yT[0] = wT[0], yT[1] = wT[1], yT[2] = wT[2], this.ThT.clear()), !NT && this.gW.length > 0 && !this.NhT && (console.warn("noa: second loading centres set without a chunkRequestArea, so they load chunks however far a … [truncated]
+         for (var rT = NT || [1 / 0, 1 / 0], xT = this.OVT, YT = this.ZVT, GT = 0; GT < 3; GT++) YT.min[GT] = xT.min[GT], YT.max[GT] = xT.max[GT];
+         for (ly(xT, TT, rT, fy, dT), ly(this.JVT, TT, rT, uy, dT), GT = 0; GT < 3; GT++) xT.min[GT] === YT.min[GT] && xT.max[GT] === YT.max[GT] || (this.IVT = !0)
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13503-L13505` → after: `L14069-L14071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14069-L14071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14069-L14071) · [Before (L13503-L13505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13503-L13505)

```diff
-         if (!Ar(this.kcx, xx, Ex, Hx)) return !1;
-         for (var Kx = this.aP, rx = 0; rx < Kx.length; rx++)
-           if (this.mcx(xx - Kx[rx].i, Ex - Kx[rx].j, Hx - Kx[rx].k)) return !0;
+         if (!by(this.OVT, TT, wT, NT)) return !1;
+         for (var dT = this.gW, yT = 0; yT < dT.length; yT++)
+           if (this.tVT(TT - dT[yT].i, wT - dT[yT].j, NT - dT[yT].k)) return !0;
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13508-L13510` → after: `L14074-L14076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14074-L14076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14074-L14076) · [Before (L13508-L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13508-L13510)

```diff
-       ETx(xx, Ex, Hx, Kx, rx) {
-         var vx = this.aP;
-         xx.DBx(((xx, Bx, ox) => {
+       rhT(TT, wT, NT, dT, yT) {
+         var rT = this.gW;
+         TT.vYT(((TT, xT, YT) => {
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13544-L13549` → after: `L14110-L14115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14110-L14115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14110-L14115) · [Before (L13544-L13549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13544-L13549)

```diff
-       lp: 32,
-       oR: [2, 2],
-       Wk: [3, 3],
-       HTx: !1,
-       KTx: !1,
-       pM: null
+       ph: 32,
+       Vk: [2, 2],
+       yI: [3, 3],
+       xhT: !1,
+       YhT: !1,
+       mI: null
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13553-L13555` → after: `L14119-L14121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14119-L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14119-L14121) · [Before (L13553-L13555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13553-L13555)

```diff
-         super(), Ex = Object.assign({}, Qr, Ex), this.Oh = xx, this.rTx = !1, this.sG = !1, this.Ip = qE, this.KTx = !!Ex.KTx, this.pM = Ex.pM, this.HTx = !!Ex.HTx, this.Ofx = 50, this.BTx = 50, this.fTx = 3, this.cTx = 2, this.TTx = this.cTx / this.fTx, this.pTx = 3, this.yp = E … [truncated]
-         var Hx = this.yp;
-         this.Prx = Nr, this.wTx = Cr, this.DTx = sr, this.FTx = xv, 0 === (Hx & Hx - 1) && (this.XTx = 0 | Math.log2(Hx), this.qTx = Hx - 1 | 0, this.DTx = Ev, this.FTx = Hv), this.gTx = new Set, this.VTx = new Set, this.ITx = [], this.lTx = new Set, this.yTx = new Set, this.UTx  … [truncated]
+         super(), wT = Object.assign({}, ey, wT), this.Hm = TT, this.ohT = !1, this.Yk = !1, this.ah = iw, this.YhT = !!wT.YhT, this.mI = wT.mI, this.xhT = !!wT.xhT, this.HoT = 50, this.hhT = 50, this.WhT = 3, this.BhT = 2, this.FhT = this.BhT / this.WhT, this.RhT = 3, this.nh = w … [truncated]
+         var NT = this.nh;
+         this.ArT = Tr, this.chT = wr, this.KhT = Nr, this.jhT = dr, 0 === (NT & NT - 1) && (this.PhT = 0 | Math.log2(NT), this.qhT = NT - 1 | 0, this.KhT = yr, this.jhT = rr), this.zhT = new Set, this.shT = new Set, this.ahT = [], this.phT = new Set, this.nhT = new Set, this.vhT  … [truncated]
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13558-L13560` → after: `L14124-L14126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14124-L14126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14124-L14126) · [Before (L13558-L13560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13558-L13560)

```diff
-     nr.prototype.mTx = function(xx, Ex, Hx) {
-       return this.sKx.Zrx(this.DTx(xx), this.DTx(Ex), this.DTx(Hx))
-     }, nr.prototype.FHx = function() {
+     Ly.prototype.IhT = function(TT, wT, NT) {
+       return this.yrT.DrT(this.KhT(TT), this.KhT(wT), this.KhT(NT))
+     }, Ly.prototype.XdT = function() {
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13564-L13566` → after: `L14130-L14132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14130-L14132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14130-L14132) · [Before (L13564-L13566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13564-L13566)

```diff
-       var Kx = this.mTx(xx, Ex, Hx);
-       return Kx ? Kx.Vh.get(this.FTx(xx), this.FTx(Ex), this.FTx(Hx)) : 0
-     }, nr.prototype.iJ = function() {
+       var dT = this.IhT(TT, wT, NT);
+       return dT ? dT.am.get(this.jhT(TT), this.jhT(wT), this.jhT(NT)) : 0
+     }, Ly.prototype.pH = function() {
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13570-L13571` → after: `L14136-L14137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14136-L14137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14136-L14137) · [Before (L13570-L13571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13570-L13571)

```diff
-       return !!this.IZ(xx, Ex, Hx)
-     }, nr.prototype.IZ = function() {
+       return !!this.nB(TT, wT, NT)
+     }, Ly.prototype.nB = function() {
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13575` → after: `L14141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14141) · [Before (L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13575)

```diff
-       var Kx = this.mTx(xx, Ex, Hx);
+       var dT = this.IhT(TT, wT, NT);
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13577-L13579` → after: `L14143-L14145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14143-L14145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14143-L14145) · [Before (L13577-L13579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13577-L13579)

```diff
-       const rx = Kx.get(this.FTx(xx), this.FTx(Ex), this.FTx(Hx));
-       return Xr(xx, Ex, Hx, rx, this.Oh.Xp.Tj(rx), this.tcx, this.qH, this.kTx)
-     }, nr.prototype.LTx = function() {
+       const yT = dT.get(this.jhT(TT), this.jhT(wT), this.jhT(NT));
+       return Ky(TT, wT, NT, yT, this.Hm.Ph.AF(yT), this.gVT, this.lN, this.JhT)
+     }, Ly.prototype.thT = function() {
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13583-L13585` → after: `L14149-L14151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14149-L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14149-L14151) · [Before (L13583-L13585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13583-L13585)

```diff
-       var Kx = this.FHx(xx, Ex, Hx);
-       return this.Oh.Xp.LTx(Kx)
-     }, nr.prototype.OTx = function() {
+       var dT = this.XdT(TT, wT, NT);
+       return this.Hm.Ph.thT(dT)
+     }, Ly.prototype.QhT = function() {
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13589-L13591` → after: `L14155-L14157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14155-L14157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14155-L14157) · [Before (L13589-L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13589-L13591)

```diff
-       var Kx = this.FHx(xx, Ex, Hx);
-       return this.Oh.Xp.OTx(Kx)
-     }, nr.prototype.WTx = function() {
+       var dT = this.XdT(TT, wT, NT);
+       return this.Hm.Ph.QhT(dT)
+     }, Ly.prototype.HhT = function() {
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13595-L13597` → after: `L14161-L14163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14161-L14163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14161-L14163) · [Before (L13595-L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13595-L13597)

```diff
-       var Kx = this.FHx(xx, Ex, Hx);
-       return this.Oh.Xp.iTx(Kx)
-     }, nr.prototype.qcx = function() {
+       var dT = this.XdT(TT, wT, NT);
+       return this.Hm.Ph.TmT(dT)
+     }, Ly.prototype.qVT = function() {
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13602-L13604` → after: `L14168-L14170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14168-L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14168-L14170) · [Before (L13602-L13604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13602-L13604)

```diff
-       var rx = this.mTx(Ex, Hx, Kx);
-       if (rx) return rx.set(this.FTx(Ex), this.FTx(Hx), this.FTx(Kx), xx)
-     }, nr.prototype.tfx = function(xx) {
+       var yT = this.IhT(wT, NT, dT);
+       if (yT) return yT.set(this.jhT(wT), this.jhT(NT), this.jhT(dT), TT)
+     }, Ly.prototype.LoT = function(TT) {
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13606-L13607` → after: `L14172-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14172-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14172-L14173) · [Before (L13606-L13607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13606-L13607)

```diff
-       var Hx = Ex ? Ex.wcx : (xx, Ex, Hx, Kx) => {
-           this.qcx(Kx, xx, Ex, Hx)
+       var NT = wT ? wT.cVT : (TT, wT, NT, dT) => {
+           this.qVT(dT, TT, wT, NT)
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13617` → after: `L14183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14183) · [Before (L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13617)

```diff
-       this.MTx && function(xx, Ex) {
+       this.OhT && function(TT, wT) {
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13626` → after: `L14192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14192) · [Before (L13626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13626)

```diff
-       }(xx, 32) >= 32 && (Kx = this.MTx.tfx(this, xx, Ex, Hx)), Kx && function(xx, Ex, Hx) {
+       }(TT, 32) >= 32 && (dT = this.OhT.LoT(this, TT, wT, NT)), dT && function(TT, wT, NT) {
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13643-L13645` → after: `L14209-L14211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14209-L14211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14209-L14211) · [Before (L13643-L13645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13643-L13645)

```diff
-     }, nr.prototype.Ufx = function(xx, Ex, Hx) {
-       return !!this.mTx(xx, Ex, Hx)
-     }, nr.prototype.zTx = function(xx) {
+     }, Ly.prototype.JoT = function(TT, wT, NT) {
+       return !!this.IhT(TT, wT, NT)
+     }, Ly.prototype.wmT = function(TT) {
```

#### 1504. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13649` → after: `L14215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14215) · [Before (L13649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13649)

```diff
-             if (this.iJ(Kx, rx, vx)) return !1;
+             if (this.pH(dT, yT, rT)) return !1;
```

#### 1505. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13651` → after: `L14217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14217) · [Before (L13651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13651)

```diff
-     }, nr.prototype.Qq = function(xx, Ex) {
+     }, Ly.prototype.Aq = function(TT, wT) {
```

#### 1506. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13654-L13657` → after: `L14220-L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14220-L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14220-L14223) · [Before (L13654-L13657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13654-L13657)

```diff
-         if (xx.Mfx.remove(Bx, ox, fx), cx !== xx.Oh.Lfx) return Or(xx, Hx);
-         if (!xx.Jfx.includes(Bx, ox, fx)) return Or(xx, Hx);
-         if (xx.tTx.includes(Bx, ox, fx)) return Or(xx, Hx);
-         var Tx = xx.Fq;
+         if (TT.CoT.remove(xT, YT, GT), oT !== TT.Hm.QoT) return Iy(TT, NT);
+         if (!TT.ZoT.includes(xT, YT, GT)) return Iy(TT, NT);
+         if (TT.ghT.includes(xT, YT, GT)) return Iy(TT, NT);
+         var VT = TT.Cz;
```

#### 1507. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13659` → after: `L14225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14225) · [Before (L13659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13659)

```diff
-         var px = xx.sKx.Zrx(Bx, ox, fx);
+         var hT = TT.yrT.DrT(xT, YT, GT);
```

#### 1508. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13661` → after: `L14227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14227) · [Before (L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13661)

```diff
-           var hx = px.Vh;
+           var mT = hT.am;
```

#### 1509. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13663` → after: `L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14229) · [Before (L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13663)

```diff
-             px.Zfx(Hx, rx, vx)
+             hT.uoT(NT, yT, rT)
```

#### 1510. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13665` → after: `L14231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14231) · [Before (L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13665)

```diff
-             hx !== Hx && Tx.release(px.Vh === Hx ? hx : Hx)
+             mT !== NT && VT.release(hT.am === NT ? mT : NT)
```

#### 1511. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13668` → after: `L14234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14234) · [Before (L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13668)

```diff
-           var Px = xx.yp;
+           var WT = TT.nh;
```

#### 1512. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13670` → after: `L14236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14236) · [Before (L13670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13670)

```diff
-             px = new qE(xx.Oh, Ex, Bx, ox, fx, Px, Hx, Kx, rx, vx)
+             hT = new iw(TT.Hm, wT, xT, YT, GT, WT, NT, dT, yT, rT)
```

#### 1513. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13674` → after: `L14240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14240) · [Before (L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13674)

```diff
-           xx.sKx.bBx(Bx, ox, fx, px), Tx.Sfx(Bx, ox, fx, Hx), xx.Oh.Op.oBx(px), xx.emit("chunkAdded", px)
+           TT.yrT.sYT(xT, YT, GT, hT), VT.XoT(xT, YT, GT, NT), TT.Hm.Hh.fYT(hT), TT.emit("chunkAdded", hT)
```

#### 1514. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13677-L13679` → after: `L14243-L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14243-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14243-L14245) · [Before (L13677-L13679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13677-L13679)

```diff
-             vx = xx.JTx.get(rx);
-           (void 0 === vx || Hx > vx) && xx.JTx.set(rx, Hx)
-         })(xx, Bx, ox, fx), px.sox && function(xx, Ex) {
+             rT = TT.ChT.get(yT);
+           (void 0 === rT || NT > rT) && TT.ChT.set(yT, NT)
+         })(TT, xT, YT, GT), hT.xoT && function(TT, wT) {
```

#### 1515. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13681-L13684` → after: `L14247-L14250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14247-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14247-L14250) · [Before (L13681-L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13681-L13684)

```diff
-             var vx = xx.sKx.Zrx(Ex.i + Hx, Ex.j + Kx, Ex.k + rx);
-             if (vx && !vx.sox) {
-               var Bx = Hx + Kx + rx < 0 ? Ex : vx;
-               Bx.jrx = !0, Bx.Oox = !0
+             var rT = TT.yrT.DrT(wT.i + NT, wT.j + dT, wT.k + yT);
+             if (rT && !rT.xoT) {
+               var xT = NT + dT + yT < 0 ? wT : rT;
+               xT.MrT = !0, xT.ToT = !0
```

#### 1516. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13688-L13689` → after: `L14254-L14255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14254-L14255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14254-L14255) · [Before (L13688-L13689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13688-L13689)

```diff
-         Lr(xx, px), vv(xx, Bx, ox, fx, px), xx.uTx.size > 0 && xx.uTx.delete(Bx + "|" + ox + "|" + fx) && px.dfx(px.sox);
-         return cv("Lp"), !0
+         Zy(TT, hT), Gr(TT, xT, YT, GT, hT), TT.UhT.size > 0 && TT.UhT.delete(xT + "|" + YT + "|" + GT) && hT.UoT(hT.xoT);
+         return mr("Qh"), !0
```

#### 1517. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13691` → after: `L14257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14257) · [Before (L13691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13691)

```diff
-     }, nr.prototype.YV = function(xx, Ex, Hx) {
+     }, Ly.prototype.Ip = function(TT, wT, NT) {
```

#### 1518. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13693-L13696` → after: `L14259-L14262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14259-L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14259-L14262) · [Before (L13693-L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13693-L13696)

```diff
-       if (Bx !== this.Oh.Lfx) return !1;
-       var ox = this.sKx.Zrx(Kx, rx, vx);
-       return !!ox && (this.Oh.mF.NTx(ox, Ex, Hx), !0)
-     }, nr.prototype.Nk = function() {
+       if (xT !== this.Hm.QoT) return !1;
+       var YT = this.yrT.DrT(dT, yT, rT);
+       return !!YT && (this.Hm.aK.NmT(YT, wT, NT), !0)
+     }, Ly.prototype.xI = function() {
```

#### 1519. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13699-L13704` → after: `L14265-L14270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14265-L14270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14265-L14270) · [Before (L13699-L13704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13699-L13704)

```diff
-       var Hx = Array.isArray(xx) ? xx : [xx, xx],
-         Kx = Array.isArray(Ex) ? Ex : [Ex, Ex];
-       Kx[0] < Hx[0] + 1 && (Kx[0] = Hx[0] + 1), Kx[1] < Hx[1] + 1 && (Kx[1] = Hx[1] + 1), this.Lvx = Hx, this.lHx = Kx, this.hTx = Bv(Hx[0], Hx[1]), this.PTx = Bv(Kx[0], Kx[1]), br(this.ycx, Hx, this.hTx), Kv(this, this.ycx, 0, 0, 0, !0), this.nTx.Ccx(Hx, 1, Bv), Kv(this, this.nT … [truncated]
-     }, nr.prototype.gcx = function(xx) {
-       this.nTx.OKx(xx, this)
-     }, nr.prototype.zfx = function() {
+       var NT = Array.isArray(TT) ? TT : [TT, TT],
+         dT = Array.isArray(wT) ? wT : [wT, wT];
+       dT[0] < NT[0] + 1 && (dT[0] = NT[0] + 1), dT[1] < NT[1] + 1 && (dT[1] = NT[1] + 1), this.YYT = NT, this.LdT = dT, this.ShT = or(NT[0], NT[1]), this.AhT = or(dT[0], dT[1]), gy(this.vVT, NT, this.ShT), xr(this, this.vVT, 0, 0, 0, !0), this.ihT.dhT(NT, 1, or), xr(this, this.ih … [truncated]
+     }, Ly.prototype.sVT = function(TT) {
+       this.ihT.tyT(TT, this)
+     }, Ly.prototype.NVT = function() {
```

#### 1520. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13708-L13710` → after: `L14274-L14276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14274-L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14274-L14276) · [Before (L13708-L13710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13708-L13710)

```diff
-       var [Kx, rx, vx] = this.Prx(xx, Ex, Hx);
-       this.nTx.nG(Kx, rx, vx)
-     }, nr.prototype.ifx = function(xx) {
+       var [dT, yT, rT] = this.ArT(TT, wT, NT);
+       this.ihT.nD(dT, yT, rT)
+     }, Ly.prototype.wVT = function(TT) {
```

#### 1521. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13712` → after: `L14278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14278) · [Before (L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13712)

```diff
-       this.Mfx.remove(Ex, Hx, Kx), rx === this.Oh.Lfx && this.Jfx.includes(Ex, Hx, Kx) && !this.sKx.Zrx(Ex, Hx, Kx) && (ir(this, Ex, Hx, Kx), this.aTx.remove(Ex, Hx, Kx), this.GTx.set(Ex + "|" + Hx + "|" + Kx, performance.now()))
+       this.CoT.remove(wT, NT, dT), yT === this.Hm.QoT && this.ZoT.includes(wT, NT, dT) && !this.yrT.DrT(wT, NT, dT) && (Qy(this, wT, NT, dT), this.lhT.remove(wT, NT, dT), this.XhT.set(wT + "|" + NT + "|" + dT, performance.now()))
```

#### 1522. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13719-L13721` → after: `L14285-L14287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14285-L14287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14285-L14287) · [Before (L13719-L13721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13719-L13721)

```diff
-     nr.prototype.Wfx = function() {
-       0 !== this.GTx.size && (this.GTx.clear(), this.efx = 0)
-     }, nr.prototype.CTx = function(xx) {
+     Ly.prototype.TVT = function() {
+       0 !== this.XhT.size && (this.XhT.clear(), this.IoT = 0)
+     }, Ly.prototype.dmT = function(TT) {
```

#### 1523. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13723-L13724` → after: `L14289-L14290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14289-L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14289-L14290) · [Before (L13723-L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13723-L13724)

```diff
-         for (var Hx = xx.Prx(Ex.base[0], Ex.base[1], Ex.base[2]), Kx = xx.Prx(Ex.max[0], Ex.max[1], Ex.max[2]), rx = 0; rx < 3; rx++) Number.isFinite(Ex.base[rx]) || (Hx[rx] = Ex.base[rx]), Number.isFinite(Ex.max[rx]) || (Kx[rx] = Ex.max[rx]);
-         xx.Jfx.forEach((Ex => {
+         for (var NT = TT.ArT(wT.base[0], wT.base[1], wT.base[2]), dT = TT.ArT(wT.max[0], wT.max[1], wT.max[2]), yT = 0; yT < 3; yT++) Number.isFinite(wT.base[yT]) || (NT[yT] = wT.base[yT]), Number.isFinite(wT.max[yT]) || (dT[yT] = wT.max[yT]);
+         TT.ZoT.forEach((wT => {
```

#### 1524. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13726` → after: `L14292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14292) · [Before (L13726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13726)

```diff
-           rx < Hx[0] || rx > Kx[0] || vx < Hx[1] || vx > Kx[1] || Bx < Hx[2] || Bx > Kx[2] || (xx.RTx.add(rx, vx, Bx), xx.tTx.remove(rx, vx, Bx), xx.aTx.remove(rx, vx, Bx), mr(xx, rx, vx, Bx))
+           yT < NT[0] || yT > dT[0] || rT < NT[1] || rT > dT[1] || xT < NT[2] || xT > dT[2] || (TT.bhT.add(yT, rT, xT), TT.ghT.remove(yT, rT, xT), TT.lhT.remove(yT, rT, xT), Cy(TT, yT, rT, xT))
```

#### 1525. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13729` → after: `L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14295) · [Before (L13729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13729)

```diff
-         xx.efx = 0
+         TT.IoT = 0
```

#### 1526. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13731` → after: `L14297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14297) · [Before (L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13731)

```diff
-     }, nr.prototype.vTx = function() {
+     }, Ly.prototype.VhT = function() {
```

#### 1527. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13735-L13738` → after: `L14301-L14304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14301-L14304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14301-L14304) · [Before (L13735-L13738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13735-L13738)

```diff
-       if (!this.KTx) throw Dr;
-       var [Kx, rx, vx] = this.Prx(xx, Ex, Hx);
-       Ur(this, Kx, rx, vx), this.Jfx.add(Kx, rx, vx), this.aTx.add(Kx, rx, vx)
-     }, nr.prototype.mfx = function() {
+       if (!this.YhT) throw iy;
+       var [dT, yT, rT] = this.ArT(TT, wT, NT);
+       py(this, dT, yT, rT), this.ZoT.add(dT, yT, rT), this.lhT.add(dT, yT, rT)
+     }, Ly.prototype.toT = function() {
```

#### 1528. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13742-L13745` → after: `L14308-L14311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14308-L14311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14308-L14311) · [Before (L13742-L13745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13742-L13745)

```diff
-       var [Kx, rx, vx] = this.Prx(xx, Ex, Hx);
-       this.tTx.add(Kx, rx, vx), this.aTx.remove(Kx, rx, vx), mr(this, Kx, rx, vx), this.Mfx.remove(Kx, rx, vx);
-       for (var Bx = Kx + "|" + rx + "|" + vx, ox = !!this.sKx.Zrx(Kx, rx, vx) || this.uTx.has(Bx); !Jr(this););
-       ox && this.uTx.add(Bx), this.efx = 0
+       var [dT, yT, rT] = this.ArT(TT, wT, NT);
+       this.ghT.add(dT, yT, rT), this.lhT.remove(dT, yT, rT), Cy(this, dT, yT, rT), this.CoT.remove(dT, yT, rT);
+       for (var xT = dT + "|" + yT + "|" + rT, YT = !!this.yrT.DrT(dT, yT, rT) || this.UhT.has(xT); !Jy(this););
+       YT && this.UhT.add(xT), this.IoT = 0
```

#### 1529. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13765` → after: `L14331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14331) · [Before (L13765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13765)

```diff
-       const px = `${xx}|${Ex}|${Hx}`;
+       const hT = `${TT}|${wT}|${NT}`;
```

#### 1530. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13772` → after: `L14338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14338) · [Before (L13772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13772)

```diff
-       return Bx.has(Kx) ? Tx : (ox.has(Kx), !Tx)
+       return xT.has(dT) ? VT : (YT.has(dT), !VT)
```

#### 1531. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13776` → after: `L14342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14342) · [Before (L13776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13776)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.Oh.entities.kG(xx.Oh.gM);
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT.Hm.entities.XM(TT.Hm.wZ);
```

#### 1532. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13778` → after: `L14344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14344) · [Before (L13778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13778)

```diff
-       return xx.Prx(Math.floor(Hx), Math.floor(Kx), Math.floor(rx))
+       return TT.ArT(Math.floor(NT), Math.floor(dT), Math.floor(yT))
```

#### 1533. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13780-L13782` → after: `L14346-L14348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14346-L14348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14346-L14348) · [Before (L13780-L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13780-L13782)

```diff
-     nr.prototype.sTx = function(xx, Ex, Hx) {
-       return this.Oh.fR.canChange ? qr(xx, Ex, Hx, this.FHx(xx, Ex, Hx), this.lTx, this.gTx, this.yTx, this.VTx, this.UTx, this.ITx, !1) : qr(xx, Ex, Hx, this.FHx(xx, Ex, Hx), this.gTx, this.lTx, this.VTx, this.yTx, this.ITx, this.UTx, !0)
-     }, nr.prototype.zp = function() {
+     Ly.prototype.ymT = function(TT, wT, NT) {
+       return this.Hm.Wk.canChange ? jy(TT, wT, NT, this.XdT(TT, wT, NT), this.phT, this.zhT, this.nhT, this.shT, this.vhT, this.ahT, !1) : jy(TT, wT, NT, this.XdT(TT, wT, NT), this.zhT, this.phT, this.shT, this.nhT, this.ahT, this.vhT, !0)
+     }, Ly.prototype.wm = function() {
```

#### 1534. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13784` → after: `L14350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14350) · [Before (L13784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13784)

```diff
-         Ex = this.Oh.entities.kG(this.Oh.gM),
+         wT = this.Hm.entities.XM(this.Hm.wZ),
```

#### 1535. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13786-L13787` → after: `L14352-L14353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14352-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14352-L14353) · [Before (L13786-L13787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13786-L13787)

```diff
-         vx = this.jTx;
-       if ((Hx !== vx[0] || Kx !== vx[1] || rx !== vx[2]) && (this.emit("playerEnteredChunk", Hx, Kx, rx), this.jTx = [Hx, Kx, rx], this.efx = 0, this.Wfx()), this.GTx.size > 0 && function(xx, Ex) {
+         rT = this.MhT;
+       if ((NT !== rT[0] || dT !== rT[1] || yT !== rT[2]) && (this.emit("playerEnteredChunk", NT, dT, yT), this.MhT = [NT, dT, yT], this.IoT = 0, this.TVT()), this.XhT.size > 0 && function(TT, wT) {
```

#### 1536. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13789-L13794` → after: `L14355-L14360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14355-L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14355-L14360) · [Before (L13789-L13794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13789-L13794)

```diff
-           xx.GTx.forEach(((Kx, rx) => {
-             Ex - Kx >= 1e3 && (xx.GTx.delete(rx), Hx = !0)
-           })), Hx && (xx.efx = 0)
-         }(this, xx), this.ZTx !== this.Oh.Lfx && (this.GTx.clear(), this.KTx || (this.kfx(), this.efx = 0, Jr(this)), this.ZTx = this.Oh.Lfx), fv("start"), cv("start"), this.KTx || (this.nTx.isActive() && (this.nTx.Mcx(Ex, [Hx, Kx, rx], this.pM, this.yp), function(xx, Ex, Hx, Kx) … [truncated]
-           var rx = xx.PTx,
-             vx = xx.nTx,
+           TT.XhT.forEach(((dT, yT) => {
+             wT - dT >= 1e3 && (TT.XhT.delete(yT), NT = !0)
+           })), NT && (TT.IoT = 0)
+         }(this, TT), this.DhT !== this.Hm.QoT && (this.XhT.clear(), this.YhT || (this.OoT(), this.IoT = 0, Jy(this)), this.DhT = this.Hm.QoT), hr("start"), mr("start"), this.YhT || (this.ihT.isActive() && (this.ihT.CVT(wT, [NT, dT, yT], this.mI, this.nh), function(TT, wT, NT, dT) … [truncated]
+           var yT = TT.AhT,
+             rT = TT.ihT,
```

#### 1537. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13796-L13798` → after: `L14362-L14364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14362-L14364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14362-L14364) · [Before (L13796-L13798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13796-L13798)

```diff
-           vx.Vcx(((ox, fx, cx) => {
-             xx.Jfx.includes(ox, fx, cx) && !xx.tTx.includes(ox, fx, cx) && (rx(ox - Ex, fx - Hx, cx - Kx) || vx.bp(ox, fx, cx) || (xx.tTx.add(ox, fx, cx), xx.aTx.remove(ox, fx, cx), mr(xx, ox, fx, cx), Bx = !0))
-           })), Bx && Kv(xx, xx.tTx, Ex, Hx, Kx)
+           rT.aVT(((YT, GT, oT) => {
+             TT.ZoT.includes(YT, GT, oT) && !TT.ghT.includes(YT, GT, oT) && (yT(YT - wT, GT - NT, oT - dT) || rT.eh(YT, GT, oT) || (TT.ghT.add(YT, GT, oT), TT.lhT.remove(YT, GT, oT), Cy(TT, YT, GT, oT), xT = !0))
+           })), xT && xr(TT, TT.ghT, wT, NT, dT)
```

#### 1538. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13800-L13802` → after: `L14366-L14368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14366-L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14366-L14368) · [Before (L13800-L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13800-L13802)

```diff
-           var rx = xx.PTx,
-             vx = xx.tTx,
-             Bx = vx.count() + xx.RTx.count(),
+           var yT = TT.AhT,
+             rT = TT.ghT,
+             xT = rT.count() + TT.bhT.count(),
```

#### 1539. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13805` → after: `L14371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14371) · [Before (L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13805)

```diff
-           var fx = xx.Jfx.np;
+           var GT = TT.ZoT.Eh;
```

#### 1540. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13808` → after: `L14374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14374) · [Before (L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13808)

```diff
-             var hx = fx[xx.STx++ % fx.length],
+             var mT = GT[TT.fhT++ % GT.length],
```

#### 1541. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13812` → after: `L14378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14378) · [Before (L13812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13812)

```diff
-             if (!vx.includes(Px, Zx, jx) && (!rx(Px - Ex, Zx - Hx, jx - Kx) && !xx.nTx.bp(Px, Zx, jx) && (xx.tTx.add(Px, Zx, jx), xx.aTx.remove(Px, Zx, jx), mr(xx, Px, Zx, jx), Tx = !0, ++Bx > ox))) break
+             if (!rT.includes(WT, BT, FT) && (!yT(WT - wT, BT - NT, FT - dT) && !TT.ihT.eh(WT, BT, FT) && (TT.ghT.add(WT, BT, FT), TT.lhT.remove(WT, BT, FT), Cy(TT, WT, BT, FT), VT = !0, ++xT > YT))) break
```

#### 1542. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13814` → after: `L14380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14380) · [Before (L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13814)

```diff
-           xx.STx = xx.STx % fx.length, Tx && Kv(xx, vx, Ex, Hx, Kx)
+           TT.fhT = TT.fhT % GT.length, VT && xr(TT, rT, wT, NT, dT)
```

#### 1543. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13816` → after: `L14382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14382) · [Before (L13816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13816)

```diff
-           var rx = xx.aTx;
+           var yT = TT.lhT;
```

#### 1544. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13818` → after: `L14384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14384) · [Before (L13818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13818)

```diff
-           for (var vx = xx.nTx, Bx = vx.aP, ox = 0; ox < Bx.length && rx.count() < Vr; ox++) {
+           for (var rT = TT.ihT, xT = rT.gW, YT = 0; YT < xT.length && yT.count() < qy; YT++) {
```

#### 1545. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13820` → after: `L14386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14386) · [Before (L13820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13820)

```diff
-             fx.fHx = Ir(xx, vx.Icx.np, fx.fHx, fx.i, fx.j, fx.k, vx.Ucx)
+             GT.ydT = zy(TT, rT.pVT.Eh, GT.ydT, GT.i, GT.j, GT.k, rT.JVT)
```

#### 1546. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13822-L13824` → after: `L14388-L14390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14388-L14390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14388-L14390) · [Before (L13822-L13824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13822-L13824)

```diff
-           rx.count() < Vr && (xx.efx = Ir(xx, xx.ycx.np, xx.efx, Ex, Hx, Kx, null));
-           vx.ETx(rx, rv, Ex, Hx, Kx)
-         }(this, Hx, Kx, rx), fv("addQueue")), this.Oh.mF.Epx(), this.oTx > 0) this.oTx--;
+           yT.count() < qy && (TT.IoT = zy(TT, TT.vVT.Eh, TT.IoT, wT, NT, dT, null));
+           rT.rhT(yT, Yr, wT, NT, dT)
+         }(this, NT, dT, yT), hr("addQueue")), this.Hm.aK.rmT(), this.mhT > 0) this.mhT--;
```

#### 1547. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13829` → after: `L14395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14395) · [Before (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13829)

```diff
-             Hx = xx.ATx.count() + xx.bTx.count() + xx.QTx.count();
+             NT = TT.ehT.count() + TT.LhT.count() + TT.EhT.count();
```

#### 1548. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13831` → after: `L14397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14397) · [Before (L13831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13831)

```diff
-           var Kx = xx.Jfx.np;
+           var dT = TT.ZoT.Eh;
```

#### 1549. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13834` → after: `L14400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14400) · [Before (L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13834)

```diff
-             var Bx = Kx[xx.dTx++ % Kx.length],
+             var xT = dT[TT.khT++ % dT.length],
```

#### 1550. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13838` → after: `L14404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14404) · [Before (L13838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13838)

```diff
-               Tx = xx.sKx.Zrx(ox, fx, cx);
+               VT = TT.yrT.DrT(YT, GT, oT);
```

#### 1551. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13842` → after: `L14408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14408) · [Before (L13842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13842)

```diff
-           xx.dTx %= Kx.length
+           TT.khT %= dT.length
```

#### 1552. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13845` → after: `L14411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14411) · [Before (L13845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13845)

```diff
-           fx = Bx + this.eTx;
+           GT = xT + this.ZhT;
```

#### 1553. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13849` → after: `L14415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14415) · [Before (L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13849)

```diff
-         this.eTx -= xx, this.eTx <= 0 ? (this.oTx = this.fTx - 1, this.eTx = this.cTx) : this.eTx = Math.min(this.eTx + this.TTx, this.cTx)
+         this.ZhT -= TT, this.ZhT <= 0 ? (this.mhT = this.WhT - 1, this.ZhT = this.BhT) : this.ZhT = Math.min(this.ZhT + this.FhT, this.BhT)
```

#### 1554. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13851-L13852` → after: `L14417-L14418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14417-L14418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14417-L14418) · [Before (L13851-L13852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13851-L13852)

```diff
-       var hx = this.sKx.Zrx(Hx, Kx, rx);
-       this.rTx = !!hx, cv("end", this), fv("end")
+       var mT = this.yrT.DrT(NT, dT, yT);
+       this.ohT = !!mT, mr("end", this), hr("end")
```

#### 1555. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13855` → after: `L14421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14421) · [Before (L13855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13855)

```diff
-         Ex = xx + this.pTx,
+         wT = TT + this.RhT,
```

#### 1556. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13857` → after: `L14423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14423) · [Before (L13857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13857)

```diff
-       this.Oh.mF.rfx(Ex, Hx, Kx, rx);
+       this.Hm.aK.hoT(wT, NT, dT, yT);
```

#### 1557. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13862` → after: `L14428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14428) · [Before (L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13862)

```diff
-     }, nr.prototype.Hpx = function() {
+     }, Ly.prototype.xmT = function() {
```

#### 1558. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13866-L13869` → after: `L14432-L14435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14432-L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14432-L14435) · [Before (L13866-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13866-L13869)

```diff
-       var [Kx, rx, vx] = this.Prx(xx, Ex, Hx);
-       return this.sKx.Zrx(Kx, rx, vx)
-     }, nr.prototype.afx = function(xx, Ex) {
-       this.Oh.mF.Gfx(xx), Lr(this, xx, Ex)
+       var [dT, yT, rT] = this.ArT(TT, wT, NT);
+       return this.yrT.DrT(dT, yT, rT)
+     }, Ly.prototype.goT = function(TT, wT) {
+       this.Hm.aK.loT(TT), Zy(this, TT, wT)
```

#### 1559. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13879` → after: `L14445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14445) · [Before (L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13879)

```diff
-         if (lr(xx, Kx, rx, vx, px, hx, Px, Bx), xx.aTx.count() >= Vr) break
+         if (sy(TT, dT, yT, rT, hT, mT, WT, xT), TT.lhT.count() >= qy) break
```

#### 1560. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13887` → after: `L14453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14453) · [Before (L13887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13887)

```diff
-         rx && !Ar(rx, Ex, Hx, Kx) || xx.Jfx.includes(Ex, Hx, Kx) || xx.GTx.size > 0 && xx.GTx.has(Ex + "|" + Hx + "|" + Kx) || rx && xx.nTx.cHx(Ex, Hx, Kx) || (Ur(xx, Ex, Hx, Kx), xx.Jfx.add(Ex, Hx, Kx), xx.aTx.add(Ex, Hx, Kx, !0))
+         yT && !by(yT, wT, NT, dT) || TT.ZoT.includes(wT, NT, dT) || TT.XhT.size > 0 && TT.XhT.has(wT + "|" + NT + "|" + dT) || yT && TT.ihT.rdT(wT, NT, dT) || (py(TT, wT, NT, dT), TT.ZoT.add(wT, NT, dT), TT.lhT.add(wT, NT, dT, !0))
```

#### 1561. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13891` → after: `L14457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14457) · [Before (L13891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13891)

```diff
-       var rx = xx.Jfx.nBx(Ex, Hx, Kx);
+       var yT = TT.ZoT.pYT(wT, NT, dT);
```

#### 1562. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13894` → after: `L14460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14460) · [Before (L13894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13894)

```diff
-         vx === Ex && Bx === Hx && ox === Kx || (xx.aTx.remove(vx, Bx, ox), xx.Mfx.remove(vx, Bx, ox), xx.RTx.remove(vx, Bx, ox), ir(xx, vx, Bx, ox))
+         rT === wT && xT === NT && YT === dT || (TT.lhT.remove(rT, xT, YT), TT.CoT.remove(rT, xT, YT), TT.bhT.remove(rT, xT, YT), Qy(TT, rT, xT, YT))
```

#### 1563. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13900-L13905` → after: `L14466-L14471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14466-L14471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14466-L14471) · [Before (L13900-L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13900-L13905)

```diff
-       var Ex = xx.aTx;
-       if (Ex.kp()) return !0;
-       var Hx = xx.Mfx.count(),
-         Kx = xx.ATx.count();
-       if (Hx >= xx.Ofx) return !0;
-       if (Kx >= xx.BTx) return !0;
+       var wT = TT.lhT;
+       if (wT.isEmpty()) return !0;
+       var NT = TT.CoT.count(),
+         dT = TT.ehT.count();
+       if (NT >= TT.HoT) return !0;
+       if (dT >= TT.hhT) return !0;
```

#### 1564. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13908-L13910` → after: `L14474-L14476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14474-L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14474-L14476) · [Before (L13908-L13910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13908-L13910)

```diff
-         var rx = xx.yp,
-           vx = xx.Fq.Qcx(),
-           Bx = xx.Oh.Lfx,
+         var yT = TT.nh,
+           rT = TT.Cz.EVT(),
+           xT = TT.Hm.QoT,
```

#### 1565. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13915-L13918` → after: `L14481-L14484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14481-L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14481-L14484) · [Before (L13915-L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13915-L13918)

```diff
-           px = xx.Mfx.nBx(Ex, Hx, Kx);
-         !px || px[0] === Ex && px[1] === Hx && px[2] === Kx || xx.Mfx.remove(px[0], px[1], px[2]);
-         xx.Mfx.add(Ex, Hx, Kx), xx.emit("worldDataNeeded", ox, vx, fx, cx, Tx, Bx), cv("request")
-       }(xx, rx, vx, Bx), Ex.kp()
+           hT = TT.CoT.pYT(wT, NT, dT);
+         !hT || hT[0] === wT && hT[1] === NT && hT[2] === dT || TT.CoT.remove(hT[0], hT[1], hT[2]);
+         TT.CoT.add(wT, NT, dT), TT.emit("worldDataNeeded", YT, rT, GT, oT, VT, xT), mr("request")
+       }(TT, yT, rT, xT), wT.isEmpty()
```

#### 1566. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13922-L13923` → after: `L14488-L14489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14488-L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14488-L14489) · [Before (L13922-L13923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13922-L13923)

```diff
-       var Ex = xx.RTx;
-       if (Ex.kp() && (Ex = xx.tTx), Ex.kp()) return !0;
+       var wT = TT.bhT;
+       if (wT.isEmpty() && (wT = TT.ghT), wT.isEmpty()) return !0;
```

#### 1567. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13925` → after: `L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14491) · [Before (L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13925)

```diff
-       return ir(xx, Hx, Kx, rx), Ex.kp()
+       return Qy(TT, NT, dT, yT), wT.isEmpty()
```

#### 1568. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13929` → after: `L14495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14495) · [Before (L13929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13929)

```diff
-       var Hx = xx.QTx.np,
+       var NT = TT.EhT.Eh,
```

#### 1569. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13931-L13933` → after: `L14497-L14499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14497-L14499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14497-L14499) · [Before (L13931-L13933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13931-L13933)

```diff
-         rx = Kx ? xx.sKx.Zrx(Kx[0], Kx[1], Kx[2]) : null;
-       if (xx.Oh.mF.hrx(!(rx && rx.Bfx))) return ! function(xx) {
-         for (var Ex = xx.QTx.np, Hx = Ex.length - 1; Hx >= 0; Hx--) {
+         yT = dT ? TT.yrT.DrT(dT[0], dT[1], dT[2]) : null;
+       if (TT.Hm.aK.SrT(!(yT && yT.WoT))) return ! function(TT) {
+         for (var wT = TT.EhT.Eh, NT = wT.length - 1; NT >= 0; NT--) {
```

#### 1570. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13935-L13936` → after: `L14501-L14502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14501-L14502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14501-L14502) · [Before (L13935-L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13935-L13936)

```diff
-             rx = xx.sKx.Zrx(Kx[0], Kx[1], Kx[2]);
-           if (rx && !rx.jrx && !xx.tTx.includes(Kx[0], Kx[1], Kx[2])) return zr(xx, rx), !0
+             yT = TT.yrT.DrT(dT[0], dT[1], dT[2]);
+           if (yT && !yT.MrT && !TT.ghT.includes(dT[0], dT[1], dT[2])) return Hy(TT, yT), !0
```

#### 1571. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13940-L13941` → after: `L14506-L14507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14506-L14507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14506-L14507) · [Before (L13940-L13941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13940-L13941)

```diff
-       var vx = xx.QTx;
-       if (vx.kp() && (vx = xx.bTx), vx.kp() && !Ex && (vx = xx.ATx), vx.kp()) return !0;
+       var rT = TT.EhT;
+       if (rT.isEmpty() && (rT = TT.LhT), rT.isEmpty() && !wT && (rT = TT.ehT), rT.isEmpty()) return !0;
```

#### 1572. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13943-L13944` → after: `L14509-L14510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14509-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14509-L14510) · [Before (L13943-L13944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13943-L13944)

```diff
-       if (!xx.tTx.includes(Bx, ox, fx)) {
-         var cx = xx.sKx.Zrx(Bx, ox, fx);
+       if (!TT.ghT.includes(xT, YT, GT)) {
+         var oT = TT.yrT.DrT(xT, YT, GT);
```

#### 1573. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13950` → after: `L14516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14516) · [Before (L13950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13950)

```diff
-       xx.ATx.remove(Ex, Hx, Kx), xx.bTx.remove(Ex, Hx, Kx), xx.QTx.remove(Ex, Hx, Kx)
+       TT.ehT.remove(wT, NT, dT), TT.LhT.remove(wT, NT, dT), TT.EhT.remove(wT, NT, dT)
```

#### 1574. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13954-L13960` → after: `L14520-L14526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14520-L14526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14520-L14526) · [Before (L13954-L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13954-L13960)

```diff
-       if (!Ex.jrx && !Ex.Wox) return !1;
-       if (xx.QTx.includes(Ex.i, Ex.j, Ex.k)) return !1;
-       if (Hx) return xx.ATx.remove(Ex.i, Ex.j, Ex.k), xx.bTx.remove(Ex.i, Ex.j, Ex.k), xx.QTx.add(Ex.i, Ex.j, Ex.k), !0;
-       if (xx.ATx.includes(Ex.i, Ex.j, Ex.k)) return !1;
-       if (xx.bTx.includes(Ex.i, Ex.j, Ex.k)) return !1;
-       var Kx = 26 === Ex.Efx ? xx.bTx : xx.ATx;
-       if (Kx.add(Ex.i, Ex.j, Ex.k), xx.YTx++, xx.YTx > 20) {
+       if (!wT.MrT && !wT.woT) return !1;
+       if (TT.EhT.includes(wT.i, wT.j, wT.k)) return !1;
+       if (NT) return TT.ehT.remove(wT.i, wT.j, wT.k), TT.LhT.remove(wT.i, wT.j, wT.k), TT.EhT.add(wT.i, wT.j, wT.k), !0;
+       if (TT.ehT.includes(wT.i, wT.j, wT.k)) return !1;
+       if (TT.LhT.includes(wT.i, wT.j, wT.k)) return !1;
+       var dT = 26 === wT.GoT ? TT.LhT : TT.ehT;
+       if (dT.add(wT.i, wT.j, wT.k), TT.uhT++, TT.uhT > 20) {
```

#### 1575. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13962` → after: `L14528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14528) · [Before (L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13962)

```diff
-         xx.nTx.ETx(Kx, rv, rx, vx, Bx), xx.YTx = 0
+         TT.ihT.rhT(dT, Yr, yT, rT, xT), TT.uhT = 0
```

#### 1576. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13968` → after: `L14534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14534) · [Before (L13968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13968)

```diff
-       return xx.Fq.release(Ex), !1
+       return TT.Cz.release(wT), !1
```

#### 1577. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13970-L13972` → after: `L14536-L14538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14536-L14538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14536-L14538) · [Before (L13970-L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13970-L13972)

```diff
-     nr.prototype.kfx = function() {
-       for (this.RTx.bC(this.Jfx), this.tTx.empty(), this.aTx.empty(), this.ATx.empty(), this.bTx.empty(), this.QTx.empty(), this.JTx.clear(), this.GTx.clear(), this.uTx.clear(), this.sG = !1; !Jr(this););
-       this.efx = 0
+     Ly.prototype.OoT = function() {
+       for (this.bhT.I9(this.ZoT), this.ghT.empty(), this.lhT.empty(), this.ehT.empty(), this.LhT.empty(), this.EhT.empty(), this.ChT.clear(), this.XhT.clear(), this.UhT.clear(), this.Yk = !1; !Jy(this););
+       this.IoT = 0
```

#### 1578. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13984` → after: `L14550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14550) · [Before (L13984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13984)

```diff
-       var rx = xx.sKx.Zrx(Ex, Hx, Kx);
+       var yT = TT.yrT.DrT(wT, NT, dT);
```

#### 1579. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13986-L13987` → after: `L14552-L14553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14552-L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14552-L14553) · [Before (L13986-L13987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13986-L13987)

```diff
-         var vx = rx.Vh;
-         xx.emit("chunkBeingRemoved", rx.qHx, rx.Vh, rx.Wy), xx.Oh.Op.fBx(rx), rx.dispose(), xx.Fq.release(vx), cv("dispose"), vv(xx, Ex, Hx, Kx, null)
+         var rT = yT.am;
+         TT.emit("chunkBeingRemoved", yT.ldT, yT.am, yT.zC), TT.Hm.Hh.kYT(yT), yT.dispose(), TT.Cz.release(rT), mr("dispose"), Gr(TT, wT, NT, dT, null)
```

#### 1580. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13989` → after: `L14555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14555) · [Before (L13989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13989)

```diff
-       xx.sKx.QBx(Ex, Hx, Kx), xx.Jfx.remove(Ex, Hx, Kx), xx.uTx.size > 0 && xx.uTx.delete(Ex + "|" + Hx + "|" + Kx), xx.tTx.remove(Ex, Hx, Kx), mr(xx, Ex, Hx, Kx),
+       TT.yrT.aYT(wT, NT, dT), TT.ZoT.remove(wT, NT, dT), TT.UhT.size > 0 && TT.UhT.delete(wT + "|" + NT + "|" + dT), TT.ghT.remove(wT, NT, dT), Cy(TT, wT, NT, dT),
```

#### 1581. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13992` → after: `L14558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14558) · [Before (L13992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13992)

```diff
-             vx = xx.JTx.get(rx);
+             rT = TT.ChT.get(yT);
```

#### 1582. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13996` → after: `L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14562) · [Before (L13996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13996)

```diff
-           xx.Jfx.np.forEach((function(xx) {
+           TT.ZoT.Eh.forEach((function(TT) {
```

#### 1583. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L13998-L13999` → after: `L14564-L14565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14564-L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14564-L14565) · [Before (L13998-L13999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L13998-L13999)

```diff
-           })), null !== Bx ? xx.JTx.set(rx, Bx) : xx.JTx.delete(rx)
-         }(xx, Ex, Hx, Kx), xx.Oh.Gcx()
+           })), null !== xT ? TT.ChT.set(yT, xT) : TT.ChT.delete(yT)
+         }(TT, wT, NT, dT), TT.Hm.XVT()
```

#### 1584. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14003` → after: `L14569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14569) · [Before (L14003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14003)

```diff
-       mr(xx, Ex.i, Ex.j, Ex.k), Ex.qfx(), cv("mesh")
+       Cy(TT, wT.i, wT.j, wT.k), wT.soT(), mr("mesh")
```

#### 1585. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14007` → after: `L14573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14573) · [Before (L14007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14007)

```diff
-       return [this.DTx(xx), this.DTx(Ex), this.DTx(Hx)]
+       return [this.KhT(TT), this.KhT(wT), this.KhT(NT)]
```

#### 1586. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14011` → after: `L14577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14577) · [Before (L14011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14011)

```diff
-       return [this.FTx(xx), this.FTx(Ex), this.FTx(Hx)]
+       return [this.jhT(TT), this.jhT(wT), this.jhT(NT)]
```

#### 1587. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14015` → after: `L14581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14581) · [Before (L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14015)

```diff
-       return 0 | Math.floor(xx / this.yp)
+       return 0 | Math.floor(TT / this.nh)
```

#### 1588. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14019` → after: `L14585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14585) · [Before (L14019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14019)

```diff
-       var Ex = this.yp,
+       var wT = this.nh,
```

#### 1589. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14025` → after: `L14591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14591) · [Before (L14025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14025)

```diff
-       return xx >> this.XTx
+       return TT >> this.PhT
```

#### 1590. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14029` → after: `L14595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14595) · [Before (L14029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14029)

```diff
-       return xx & this.qTx
+       return TT & this.qhT
```

#### 1591. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14034` → after: `L14600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14600) · [Before (L14034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14034)

```diff
-       void 0 === Hx && ([Hx, Kx, rx] = gr(xx)), Ex.DBx(((xx, Ex, vx) => rv(Hx - xx, Kx - Ex, rx - vx)), vx)
+       void 0 === NT && ([NT, dT, yT] = Py(TT)), wT.vYT(((TT, wT, rT) => Yr(NT - TT, dT - wT, yT - rT)), rT)
```

#### 1592. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14039` → after: `L14605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14605) · [Before (L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14039)

```diff
-       for (var vx = !rx || rx && !rx.sox, Bx = -1; Bx <= 1; Bx++)
+       for (var rT = !yT || yT && !yT.xoT, xT = -1; xT <= 1; xT++)
```

#### 1593. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14043` → after: `L14609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14609) · [Before (L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14043)

```diff
-               var cx = xx.sKx.Zrx(Ex + Bx, Hx + ox, Kx + fx);
+               var oT = TT.yrT.DrT(wT + xT, NT + YT, dT + GT);
```

#### 1594. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14045-L14047` → after: `L14611-L14613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14611-L14613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14611-L14613) · [Before (L14045-L14047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14045-L14047)

```diff
-                 vx && (cx.jrx = !0, cx.Oox = !0, xx.Oh.mF.Gfx(cx)), rx && !rx.xfx.get(Bx, ox, fx) && (rx.Efx++, rx.xfx.set(Bx, ox, fx, cx));
-                 var Tx = cx.xfx.get(-Bx, -ox, -fx);
-                 rx && !Tx && (cx.Efx++, cx.xfx.set(-Bx, -ox, -fx, rx), 26 === cx.Efx && Lr(xx, cx)), !rx && Tx && (cx.Efx--, cx.xfx.set(-Bx, -ox, -fx, null))
+                 rT && (oT.MrT = !0, oT.ToT = !0, TT.Hm.aK.loT(oT)), yT && !yT.YoT.get(xT, YT, GT) && (yT.GoT++, yT.YoT.set(xT, YT, GT, oT));
+                 var VT = oT.YoT.get(-xT, -YT, -GT);
+                 yT && !VT && (oT.GoT++, oT.YoT.set(-xT, -YT, -GT, yT), 26 === oT.GoT && Zy(TT, oT)), !yT && VT && (oT.GoT--, oT.YoT.set(-xT, -YT, -GT, null))
```

#### 1595. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14055` → after: `L14621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14621) · [Before (L14055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14055)

```diff
-       return xx === Ex ? (xx, Ex, Kx) => xx * xx + Ex * Ex + Kx * Kx <= Hx : xx > Ex ? (xx, Kx, rx) => !(Math.abs(Kx) > Ex) && xx * xx + Kx * Kx + rx * rx <= Hx : (xx, Ex, rx) => {
+       return TT === wT ? (TT, wT, dT) => TT * TT + wT * wT + dT * dT <= NT : TT > wT ? (TT, dT, yT) => !(Math.abs(dT) > wT) && TT * TT + dT * dT + yT * yT <= NT : (TT, wT, yT) => {
```

#### 1596. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14068-L14069` → after: `L14634-L14635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14634-L14635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14634-L14635) · [Before (L14068-L14069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14068-L14069)

```diff
-         var Hx = xx.sKx.Zrx(Ex[0], Ex[1], Ex[2]);
-         Hx && (Bx++, fx.push(Hx.Hfx), Hx.Cox && rx++, Hx.sox && vx++, 26 === Hx.Efx && ox++)
+         var NT = TT.yrT.DrT(wT[0], wT[1], wT[2]);
+         NT && (xT++, GT.push(NT.ooT), NT.roT && yT++, NT.xoT && rT++, 26 === NT.GoT && YT++)
```

#### 1597. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14080` → after: `L14646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14646) · [Before (L14080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14080)

```diff
-     nr.prototype.Kpx = function(xx, Ex) {
+     Ly.prototype.YmT = function(TT, wT) {
```

#### 1598. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14082-L14085` → after: `L14648-L14651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14648-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14648-L14651) · [Before (L14082-L14085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14082-L14085)

```diff
-         Kx = this.JTx.get(Hx);
-       return void 0 !== Kx ? Kx : null
-     }, nr.prototype.Dp = function() {
-       console.log("World report - playerChunkLoaded: ", this.rTx), ov(this, "  known:     ", this.Jfx.np, !0), ov(this, "  to request:", this.aTx.np, 0), ov(this, "  to remove: ", this.tTx.np, 0), ov(this, "  invalid:   ", this.RTx.np, 0), ov(this, "  creating:  ", this.Mfx.np, 0 … [truncated]
+         dT = this.ChT.get(NT);
+       return void 0 !== dT ? dT : null
+     }, Ly.prototype.Kh = function() {
+       console.log("World report - playerChunkLoaded: ", this.ohT), Vr(this, "  known:     ", this.ZoT.Eh, !0), Vr(this, "  to request:", this.lhT.Eh, 0), Vr(this, "  to remove: ", this.ghT.Eh, 0), Vr(this, "  invalid:   ", this.bhT.Eh, 0), Vr(this, "  creating:  ", this.CoT.Eh, 0 … [truncated]
```

#### 1599. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14087` → after: `L14653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14653) · [Before (L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14087)

```diff
-     var fv = (0, wE.i)(0, "world ticks:", 1),
+     var hr = (0, gw.j)(0, "world ticks:", 1),
```

#### 1600. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14089-L14090` → after: `L14655-L14656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14655-L14656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14655-L14656) · [Before (L14089-L14090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14089-L14090)

```diff
-       Tv = Hx(8833),
-       pv = Hx(917);
+       Wr = NT(8813),
+       Br = NT(926);
```

#### 1601. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14094-L14095` → after: `L14660-L14661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14660-L14661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14660-L14661) · [Before (L14094-L14095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14094-L14095)

```diff
-         const Ex = (0, pv.h)();
-         return null !== Ex && null !== (xx = (0, hx.e)().fR) && void 0 !== xx && xx.ezTowering && YE.d.get("clientEscMenuOptions").ezTowering ? Ex : null
+         const wT = (0, Br.d)();
+         return null !== wT && null !== (TT = (0, mT.e)().Wk) && void 0 !== TT && TT.ezTowering && Rw.b.get("clientEscMenuOptions").ezTowering ? wT : null
```

#### 1602. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14099` → after: `L14665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14665) · [Before (L14099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14099)

```diff
-           Kx = Hx.Um;
+           dT = NT.E1;
```

#### 1603. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14101-L14105` → after: `L14667-L14671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14667-L14671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14667-L14671) · [Before (L14101-L14105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14101-L14105)

```diff
-         if (!Hx.Xp.iJ(Kx.dL) || yx.h[Kx.dL].canBePlacedOver) return null;
-         const rx = Hx.gM,
-           [vx, Bx, ox] = Kx.bP;
-         if (Bx !== Math.floor(Hx.uF.kG(rx)[1])) return null;
-         const fx = Hx.uF.Hox(rx);
+         if (!NT.Ph.pH(dT.H6) || qT.i[dT.H6].canBePlacedOver) return null;
+         const yT = NT.wZ,
+           [rT, xT, YT] = dT.iW;
+         if (xT !== Math.floor(NT.lK.XM(yT)[1])) return null;
+         const GT = NT.lK.FGT(yT);
```

#### 1604. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14109` → after: `L14675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14675) · [Before (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14109)

```diff
-         if (Hx.uF.NKx(rx).resting[1] >= 0 && !0 !== Hx.Xp.Tj(Kx.dL)) return null;
+         if (NT.lK.NrT(yT).resting[1] >= 0 && !0 !== NT.Ph.AF(dT.H6)) return null;
```

#### 1605. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14111` → after: `L14677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14677) · [Before (L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14111)

```diff
-         const Tx = (xx, Ex, Kx) => Hx.xG([xx, Ex, Kx]),
+         const VT = (TT, wT, dT) => NT.mD([TT, wT, dT]),
```

#### 1606. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14113-L14115` → after: `L14679-L14681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14679-L14681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14679-L14681) · [Before (L14113-L14115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14113-L14115)

```diff
-         if (0 !== px && !yx.h[px].Th && !yx.h[px].canBePlacedOver || MH(Tx, Kx.position, Kx.normal, xx)) return null;
-         const Px = Hx.Xp.Cvx(xx);
-         return Hx.uF.XEx(vx, Bx, ox, Px) && (0, hx.d)().playerCanPlaceItem(rx, vx, Bx, ox, xx, !0) && this.liftsOnto(vx, Bx, ox, xx) ? {
+         if (0 !== hT && !qT.i[hT].Rm && !qT.i[hT].canBePlacedOver || nN(VT, dT.position, dT.normal, TT)) return null;
+         const WT = NT.Ph.WYT(TT);
+         return NT.lK.bNT(rT, xT, YT, WT) && (0, mT.d)().playerCanPlaceItem(yT, rT, xT, YT, TT, !0) && this.liftsOnto(rT, xT, YT, TT) ? {
```

#### 1607. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14123-L14124` → after: `L14689-L14690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14689-L14690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14689-L14690) · [Before (L14123-L14124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14123-L14124)

```diff
-           Ex = xx.gM,
-           Hx = xx.uF.Kox(Ex),
+           wT = TT.wZ,
+           NT = TT.lK.RGT(wT),
```

#### 1608. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14126` → after: `L14692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14692) · [Before (L14126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14126)

```diff
-         return !Hx._flying && !(0, Tv.f)(!0 === Kx.getClientPredictedOption(Ex, "creative"), Hx.physicsState.type) && Kx.getClientPredictedOption(Ex, "jumpAmount") > 0
+         return !NT._flying && !(0, Wr.e)(!0 === dT.getClientPredictedOption(wT, "creative"), NT.physicsState.type) && dT.getClientPredictedOption(wT, "jumpAmount") > 0
```

#### 1609. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14132-L14133` → after: `L14698-L14699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14698-L14699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14698-L14699) · [Before (L14132-L14133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14132-L14133)

```diff
-             xh: Bx,
-             gZ: ox
+             rm: xT,
+             aB: YT
```

#### 1610. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14135-L14136` → after: `L14701-L14702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14701-L14702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14701-L14702) · [Before (L14135-L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14135-L14136)

```diff
-           fx = rx.uF.NKx(rx.gM);
-         if (!((cx = fx).CKx && cx.IT > 0 && cx.depenetrate && null === cx.xvx)) return !1;
+           GT = yT.lK.NrT(yT.wZ);
+         if (!((oT = GT).drT && oT.aV > 0 && oT.depenetrate && null === oT.dxT)) return !1;
```

#### 1611. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14156-L14159` → after: `L14722-L14725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14722-L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14722-L14725) · [Before (L14156-L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14156-L14159)

```diff
-           if (Tx !== xx || px !== Ex || hx !== Hx) return Bx.IZ(Tx, px, hx);
-           const Px = rx.Xp.Tj(Kx);
-           return Xr(xx, Ex, Hx, Kx, Px, Bx.tcx, Bx.qH, Bx.kTx)
-         }), vx.Acx, fx.TZ);
+           if (VT !== TT || hT !== wT || mT !== NT) return xT.nB(VT, hT, mT);
+           const WT = yT.Ph.AF(dT);
+           return Ky(TT, wT, NT, dT, WT, xT.gVT, xT.lN, xT.JhT)
+         }), rT.eVT, GT.RB);
```

#### 1612. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14163-L14166` → after: `L14729-L14732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14729-L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14729-L14732) · [Before (L14163-L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14163-L14166)

```diff
-     Hx(42384);
-     (0, ix.l)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"), ix.o["Timed Spike Bomb"].id, (0, ix.l)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
-     Hx(43507), Hx(771);
-     var hv = Hx(40364);
+     NT(42143);
+     (0, ZT.l)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"), ZT.p["Timed Spike Bomb"].id, (0, ZT.l)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
+     NT(43229), NT(768);
+     var Fr = NT(37087);
```

#### 1613. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14170` → after: `L14736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14736) · [Before (L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14170)

```diff
-       Ex.iL = xx, Ex.sL = xx
+       wT.B5 = TT, wT.T_ = TT
```

#### 1614. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14172-L14175` → after: `L14738-L14741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14738-L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14738-L14741) · [Before (L14172-L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14172-L14175)

```diff
-     Hx(40725), Hx(43066);
-     Hx(42866);
-     fx().create(), fx().create(), new jx.l(0, .6, .5), new jx.l(0, .5 * -Math.PI, Math.PI), new jx.l(.12, .12, .12);
-     Hx(43512);
+     NT(40503), NT(42828);
+     NT(42632);
+     GT().create(), GT().create(), new FT.m(0, .6, .5), new FT.m(0, .5 * -Math.PI, Math.PI), new FT.m(.12, .12, .12);
+     NT(43233);
```

#### 1615. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14180` → after: `L14746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14746) · [Before (L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14180)

```diff
-     var jv = Hx(473);
+     var Ar = NT(438);
```

#### 1616. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14207` → after: `L14773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14773) · [Before (L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14207)

```diff
-         FZ: 2.5,
+         zB: 2.5,
```

#### 1617. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14238` → after: `L14804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14804) · [Before (L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14238)

```diff
-           blendMode: Mx.f.OneOne
+           blendMode: aT.g.OneOne
```

#### 1618. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14258` → after: `L14824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14824) · [Before (L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14258)

```diff
-     Zv.Freeze, Object.fromEntries(nx.r.map((xx => [(0, tx.fc)(xx), {
+     Sr.Freeze, Object.fromEntries(bT.p.map((TT => [(0, kT.ic)(TT), {
```

#### 1619. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14261` → after: `L14827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14827) · [Before (L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14261)

```diff
-     }]))), Object.fromEntries(jv.d.map((xx => [xx, tv])));
+     }]))), Object.fromEntries(Ar.j.map((TT => [TT, lr])));
```

#### 1620. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14273-L14274` → after: `L14839-L14840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14839-L14840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14839-L14840) · [Before (L14273-L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14273-L14274)

```diff
-       const Yx = xx.uF.vox(Ex.rrx),
-         Sx = xx.uF.bKx(Ex.rrx),
+       const RT = TT.lK.DGT(wT.orT),
+         ST = TT.lK.fyT(wT.orT),
```

#### 1621. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14279-L14281` → after: `L14845-L14847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14845-L14847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14845-L14847) · [Before (L14279-L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14279-L14281)

```diff
-           const Hx = xx.uF.Rox(Ex.rrx).selectedItem;
-           Zx = null === Hx || void 0 === Hx ? void 0 : Hx.typeObj, jx = null !== (Gx = null === Hx || void 0 === Hx || null === (ux = Hx.attributes) || void 0 === ux || null === (ax = ux.customAttributes) || void 0 === ax ? void 0 : ax.enchantmentTier) && void 0 !== Gx ? Gx : nul … [truncated]
-         } else Ex.networkedHeldItemName && (Zx = cx.v[Ex.networkedHeldItemName], jx = Ex.networkedHeldItemEnchantmentTier);
+           const NT = TT.lK.cGT(wT.orT).selectedItem;
+           BT = null === NT || void 0 === NT ? void 0 : NT.typeObj, FT = null !== (DT = null === NT || void 0 === NT || null === (MT = NT.attributes) || void 0 === MT || null === (uT = MT.customAttributes) || void 0 === uT ? void 0 : uT.enchantmentTier) && void 0 !== DT ? DT : nul … [truncated]
+         } else wT.networkedHeldItemName && (BT = oT.s[wT.networkedHeldItemName], FT = wT.networkedHeldItemEnchantmentTier);
```

#### 1622. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14283` → after: `L14849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14849) · [Before (L14283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14283)

```diff
-       const Rx = Sx && xx.uF.Sox(Ex.rrx).getSelectedSlotIndex() !== Ex._lastInvenIdx,
+       const fT = ST && TT.lK.gGT(wT.orT).getSelectedSlotIndex() !== wT._lastInvenIdx,
```

#### 1623. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14286-L14291` → after: `L14852-L14857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14852-L14857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14852-L14857) · [Before (L14286-L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14286-L14291)

```diff
-       (((null === (Hx = Zx) || void 0 === Hx ? void 0 : Hx.name) || null) !== Ex.heldItemName || Rx || bx) && (Ex.dD !== Ex.fistItem && ((null === (Qx = Zx) || void 0 === Qx ? void 0 : Qx.meta.rootId) !== xx.bloxd.getMetaInfo(Ex.heldItemName).rootId || Rx || bx) && Ex.dD.reset(), … [truncated]
-       Sx && (Ex._lastInvenIdx = xx.uF.Sox(Ex.rrx).getSelectedSlotIndex()), Ex.heldItemName = null !== (Kx = null === (rx = Zx) || void 0 === rx ? void 0 : rx.name) && void 0 !== Kx ? Kx : null, Ex.heldItemEnchantmentTier = jx;
-       const gx = Zx && !(0, cx.s)(Zx.type) ? Zx.xY : void 0,
-         Vx = dx ? (0, Bx.g)(Ex.rrx) : null,
-         Ix = Vx ? cx.v[Vx].xY : void 0,
-         lx = dx && null !== (vx = null === (ox = xx.Yh[xx.gM]) || void 0 === ox || null === (px = ox[Ex.rrx]) || void 0 === px ? void 0 : px._glowingEffect) && void 0 !== vx && vx ? VH : void 0;
+       (((null === (NT = BT) || void 0 === NT ? void 0 : NT.name) || null) !== wT.heldItemName || fT || UT) && (wT.uE !== wT.fistItem && ((null === (lT = BT) || void 0 === lT ? void 0 : lT.meta.rootId) !== TT.bloxd.getMetaInfo(wT.heldItemName).rootId || fT || UT) && wT.uE.reset(), … [truncated]
+       ST && (wT._lastInvenIdx = TT.lK.gGT(wT.orT).getSelectedSlotIndex()), wT.heldItemName = null !== (dT = null === (yT = BT) || void 0 === yT ? void 0 : yT.name) && void 0 !== dT ? dT : null, wT.heldItemEnchantmentTier = FT;
+       const cT = BT && !(0, oT.p)(BT.type) ? BT.YR : void 0,
+         KT = AT ? (0, xT.l)(wT.orT) : null,
+         jT = KT ? oT.s[KT].YR : void 0,
+         PT = AT && null !== (rT = null === (YT = TT.um[TT.wZ]) || void 0 === YT || null === (hT = YT[wT.orT]) || void 0 === hT ? void 0 : hT._glowingEffect) && void 0 !== rT && rT ? PN : void 0;
```

#### 1624. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14294-L14295` → after: `L14860-L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14860-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14860-L14861) · [Before (L14294-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14294-L14295)

```diff
-         const rx = null !== xx && void 0 !== xx ? xx : fx().create();
-         return fx().max(rx, null !== Ex && void 0 !== Ex ? Ex : fx().ZERO, null !== Hx && void 0 !== Hx ? Hx : fx().ZERO), fx().max(rx, rx, null !== Kx && void 0 !== Kx ? Kx : fx().ZERO), fx().scale(rx, rx, gH), rx
+         const yT = null !== TT && void 0 !== TT ? TT : GT().create();
+         return GT().max(yT, null !== wT && void 0 !== wT ? wT : GT().ZERO, null !== NT && void 0 !== NT ? NT : GT().ZERO), GT().max(yT, yT, null !== dT && void 0 !== dT ? dT : GT().ZERO), GT().scale(yT, yT, jN), yT
```

#### 1625. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14297-L14298` → after: `L14863-L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14863-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14863-L14864) · [Before (L14297-L14298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14297-L14298)

```diff
-       const yx = null !== (hx = null === (Px = xx.uF.xox(Ex.rrx)) || void 0 === Px ? void 0 : Px.isReplayLocalPlayer) && void 0 !== hx && hx;
-       if (Ex.rrx === xx.gM || yx) {
+       const qT = null !== (mT = null === (WT = TT.lK.WGT(wT.orT)) || void 0 === WT ? void 0 : WT.isReplayLocalPlayer) && void 0 !== mT && mT;
+       if (wT.orT === TT.wZ || qT) {
```

#### 1626. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14300-L14301` → after: `L14866-L14867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14866-L14867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14866-L14867) · [Before (L14300-L14301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14300-L14301)

```diff
-           nvx: Hx
-         } = xx.Op, {
+           jxT: NT
+         } = TT.Hh, {
```

#### 1627. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14305-L14309` → after: `L14871-L14875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14871-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14871-L14875) · [Before (L14305-L14309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14305-L14309)

```diff
-         } = xx.fR;
-         fx().copy(xx.Op.Dvx, null !== lx && void 0 !== lx ? lx : fx().ZERO);
-         const ox = dx ? Kx : null,
-           Tx = dx && "number" === typeof rx ? rx : null,
-           px = dx && "number" === typeof vx ? vx : null,
+         } = TT.Wk;
+         GT().copy(TT.Hh.axT, null !== PT && void 0 !== PT ? PT : GT().ZERO);
+         const YT = AT ? dT : null,
+           VT = AT && "number" === typeof yT ? yT : null,
+           hT = AT && "number" === typeof rT ? rT : null,
```

#### 1628. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14311-L14313` → after: `L14877-L14879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14877-L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14877-L14879) · [Before (L14311-L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14311-L14313)

```diff
-             const Hx = Ex && !(0, cx.s)(Ex.type) ? Dv(Ex) : null,
-               Kx = (0, Bx.g)(xx),
-               rx = Kx ? Dv(cx.v[Kx]) : null;
+             const NT = wT && !(0, oT.p)(wT.type) ? ir(wT) : null,
+               dT = (0, xT.l)(TT),
+               yT = dT ? ir(oT.s[dT]) : null;
```

#### 1629. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14321-L14322` → after: `L14887-L14888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14887-L14888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14887-L14888) · [Before (L14321-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14321-L14322)

```diff
-           }(Ex.rrx, Zx) : null;
-         if (hx ? (xx.Op.Xvx = null !== Tx && void 0 !== Tx ? Tx : hx.range, xx.Op.wvx = null !== px ? Qv(px) : hx.coneCos) : (xx.Op.Xvx = null !== Tx && void 0 !== Tx ? Tx : 0, xx.Op.wvx = 0), ox) fx().scale(Hx, (0, tx.L)(ox), 15);
+           }(wT.orT, BT) : null;
+         if (mT ? (TT.Hh.JxT = null !== VT && void 0 !== VT ? VT : mT.range, TT.Hh.sxT = null !== hT ? er(hT) : mT.coneCos) : (TT.Hh.JxT = null !== VT && void 0 !== VT ? VT : 0, TT.Hh.sxT = 0), YT) GT().scale(NT, (0, kT.M)(YT), 15);
```

#### 1630. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14326-L14327` → after: `L14892-L14893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14892-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14892-L14893) · [Before (L14326-L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14326-L14327)

```diff
-             Dvx: Ex
-           } = xx.Op;
+             axT: wT
+           } = TT.Hh;
```

#### 1631. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14335` → after: `L14901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14901) · [Before (L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14335)

```diff
-       if (!xx || void 0 === xx.spotlightRange || !xx.xY) return null;
+       if (!TT || void 0 === TT.spotlightRange || !TT.YR) return null;
```

#### 1632. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14338` → after: `L14904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14904) · [Before (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14338)

```diff
-         colour: xx.xY,
+         colour: TT.YR,
```

#### 1633. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14343` → after: `L14909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14909) · [Before (L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14343)

```diff
-     var Fv = Hx(42717);
+     var cr = NT(42483);
```

#### 1634. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14346` → after: `L14912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14912) · [Before (L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14346)

```diff
-         this.bloxd = xx, this.eId = Ex, this.lifeformType = void 0, this.Oh = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = Hx, this.Oh = xx.Oh
+         this.bloxd = TT, this.eId = wT, this.lifeformType = void 0, this.Hm = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = NT, this.Hm = TT.Hm
```

#### 1635. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14350` → after: `L14916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14916) · [Before (L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14350)

```diff
-         !this.bloxd.getEntityName(this.eId) && Ex.defaultName && this.bloxd.setEntityName(this.eId, Ex.defaultName), this.Oh.uF.add([xx.x, xx.y, xx.z], Ex.physicsBodyDimensions.width, Ex.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.Oh.uF.T_(this.eId, this.Oh. … [truncated]
+         !this.bloxd.getEntityName(this.eId) && wT.defaultName && this.bloxd.setEntityName(this.eId, wT.defaultName), this.Hm.lK.add([TT.x, TT.y, TT.z], wT.physicsBodyDimensions.width, wT.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.Hm.lK.YTT(this.eId, this.Hm … [truncated]
```

#### 1636. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14353-L14356` → after: `L14919-L14922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14919-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14919-L14922) · [Before (L14353-L14356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14353-L14356)

```diff
-           const Hx = this.Oh.Op.YC,
-             Kx = null !== (xx = null === (Ex = this.Oh.uF.Y5(this.eId)) || void 0 === Ex ? void 0 : Ex.ZC) && void 0 !== xx ? xx : null,
-             rx = (0, Jx.c)(this.eId);
-           null === Kx && console.error(`Error: ${this.eId} not ready for pickability change to ${rx}`), Hx.setPickable(Kx, rx)
+           const NT = this.Hm.Hh.K9,
+             dT = null !== (TT = null === (wT = this.Hm.lK.NTT(this.eId)) || void 0 === wT ? void 0 : wT.G9) && void 0 !== TT ? TT : null,
+             yT = (0, pT.f)(this.eId);
+           null === dT && console.error(`Error: ${this.eId} not ready for pickability change to ${yT}`), NT.setPickable(dT, yT)
```

#### 1637. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14358` → after: `L14924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14924) · [Before (L14358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14358)

```diff
-         this.canAttackSub = Ax.l.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Hx), this.interactableSub = Ax.l.subscribe(`otherEntitySettings|${this.eId}|interactable`, Hx), this.multilineTextBoxSub = (0, Fv.d)(this.Oh, this.eId), (0, Bx.i)(this.lifeformType, this.Oh, t … [truncated]
+         this.canAttackSub = XT.h.subscribe(`otherEntitySettings|${this.eId}|canAttack`, NT), this.interactableSub = XT.h.subscribe(`otherEntitySettings|${this.eId}|interactable`, NT), this.multilineTextBoxSub = (0, cr.i)(this.Hm, this.eId), (0, xT.p)(this.lifeformType, this.Hm, t … [truncated]
```

#### 1638. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14361` → after: `L14927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14927) · [Before (L14361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14361)

```diff
-         const Hx = this.Oh.uF.Hox(this.eId);
+         const NT = this.Hm.lK.FGT(this.eId);
```

#### 1639. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14365-L14366` → after: `L14931-L14932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14931-L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14931-L14932) · [Before (L14365-L14366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14365-L14366)

```diff
-             if ("yRotation" === xx ? Hx.heading = Ex : void 0 !== Hx[xx] && (Hx[xx] = Ex), "armSwinging" === xx && Ex) {
-               const xx = this.Oh.uF.Yox(this.eId);
+             if ("yRotation" === TT ? NT.heading = wT : void 0 !== NT[TT] && (NT[TT] = wT), "armSwinging" === TT && wT) {
+               const TT = this.Hm.lK.bGT(this.eId);
```

#### 1640. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14368` → after: `L14934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14934) · [Before (L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14368)

```diff
-             } else if ("xRotation" === xx || "yRotation" === xx || "zRotation" === xx)(0, Fv.f)(this.Oh, this.eId, xx, Ex);
+             } else if ("xRotation" === TT || "yRotation" === TT || "zRotation" === TT)(0, cr.j)(this.Hm, this.eId, TT, wT);
```

#### 1641. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14371-L14372` → after: `L14937-L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14937-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14937-L14938) · [Before (L14371-L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14371-L14372)

```diff
-               const xx = this.Oh.uF.qox(this.eId);
-               xx.networkedHeldItemName = Ex, nv(this.Oh, xx)
+               const TT = this.Hm.lK.pGT(this.eId);
+               TT.networkedHeldItemName = wT, Lr(this.Hm, TT)
```

#### 1642. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14374-L14375` → after: `L14940-L14941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14940-L14941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14940-L14941) · [Before (L14374-L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14374-L14375)

```diff
-               const xx = this.Oh.uF.qox(this.eId);
-               xx.networkedHeldItemEnchantmentTier = Ex, nv(this.Oh, xx)
+               const TT = this.Hm.lK.pGT(this.eId);
+               TT.networkedHeldItemEnchantmentTier = wT, Lr(this.Hm, TT)
```

#### 1643. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14381` → after: `L14947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14947) · [Before (L14381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14381)

```diff
-         this.Oh.uF.deleteEntity(this.eId), Ax.l.ap(`lifeformDisposed|${(0,vx.e)(this.eId)}`), "Player" === this.lifeformType && Ax.l.ap("playerNamesUpdated"), Ax.l.unsubscribe(this.canAttackSub), Ax.l.unsubscribe(this.interactableSub), Ax.l.unsubscribe(this.multilineTextBoxSub)
+         this.Hm.lK.deleteEntity(this.eId), XT.h.Xh(`lifeformDisposed|${(0,rT.b)(this.eId)}`), "Player" === this.lifeformType && XT.h.Xh("playerNamesUpdated"), XT.h.unsubscribe(this.canAttackSub), XT.h.unsubscribe(this.interactableSub), XT.h.unsubscribe(this.multilineTextBoxSub)
```

#### 1644. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14384-L14386` → after: `L14950-L14952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14950-L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14950-L14952) · [Before (L14384-L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14384-L14386)

```diff
-         this.bloxd.setEntityName(this.eId, xx), this.bloxd.setEntityName((0, vx.e)(this.eId), xx);
-         const Ex = this.Oh.uF;
-         if (Ex.Vox(this.eId)) Ax.l.ap(`entityNameChanged|${this.eId}`);
+         this.bloxd.setEntityName(this.eId, TT), this.bloxd.setEntityName((0, rT.b)(this.eId), TT);
+         const wT = this.Hm.lK;
+         if (wT.vGT(this.eId)) XT.h.Xh(`entityNameChanged|${this.eId}`);
```

#### 1645. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14389` → after: `L14955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14955) · [Before (L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14389)

```diff
-           Ex.T_(this.eId, Ex.names.entityName, {
+           wT.YTT(this.eId, wT.names.entityName, {
```

#### 1646. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14393` → after: `L14959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14959) · [Before (L14393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14393)

```diff
-         "Player" === this.lifeformType && Ax.l.ap("playerNamesUpdated")
+         "Player" === this.lifeformType && XT.h.Xh("playerNamesUpdated")
```

#### 1647. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14396-L14397` → after: `L14962-L14963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14962-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14962-L14963) · [Before (L14396-L14397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14396-L14397)

```diff
-     var qv, gv, Vv = Hx(43082),
-       Iv = Hx(42999);
+     var jr = NT(42841),
+       Pr = NT(42770);
```

#### 1648. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14407` → after: `L14973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14973) · [Before (L14407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14407)

```diff
-             const Kx = xx.uF.getState(Ex, "rigAnimation");
+             const dT = TT.lK.getState(wT, "rigAnimation");
```

#### 1649. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14409-L14410` → after: `L14975-L14976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14975-L14976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14975-L14976) · [Before (L14409-L14410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14409-L14410)

```diff
-           }(this.Oh, this.eId, null !== (Hx = nx.l[Ex]) && void 0 !== Hx ? Hx : null)
-         } else "armSwinging" === xx && Ex && !this.Oh.uF.Yox(this.eId) && FH(this.Oh, this.eId, Iv.j)
+           }(this.Hm, this.eId, null !== (NT = bT.j[wT]) && void 0 !== NT ? NT : null)
+         } else "armSwinging" === TT && wT && !this.Hm.lK.bGT(this.eId) && iN(this.Hm, this.eId, Pr.j)
```

#### 1650. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14414` → after: `L14980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14980) · [Before (L14414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14414)

```diff
-         return this.Oh.uF.getState(this.eId, xx.meshMetadata.type).ZC
+         return this.Hm.lK.getState(this.eId, TT.meshMetadata.type).G9
```

#### 1651. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14417` → after: `L14983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14983) · [Before (L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14417)

```diff
-         Bx.c[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, xx)
+         xT.d[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, TT)
```

#### 1652. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14420-L14426` → after: `L14986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14986) · [Before (L14420-L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14420-L14426)

```diff
-     const yv = [0, 1, 8, 255, "length", "b", 2, 237, 239, "e", "undefined", void 0, "c", 12, 217, 68, 63, 6, "fromCodePoint", 7, "push", "a", 3, "f", 187, 222, 5, 156, 34, 130, 91, 8191, 88, 13, 14, "d", 111, 165, 9, "g", 228, 162];
- 
-     function Uv(...xx) {
-       return xx[yv[4]] = yv[1], typeof Lv !== yv[10] && Lv ? (new Lv).decode(new Ov(xx[yv[0]])) : typeof Wv !== yv[10] && Wv ? Wv.from(xx[yv[0]]).toString("utf-8") : Nv(xx[yv[0]])
-     }
- 
-     function kv() {}
+     const zr = [0, 1, 8, 255, "length", "c", 3, 4, "f", "undefined", "a", void 0, 2, "d", 73, 103, 63, 6, "fromCodePoint", 7, 12, "push", 46, 121, "i", "g", 91, 187, 8191, 88, 13, 14, 223, "b", "h", 178, 5, 215, 81, 60];
```

#### 1653. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14431-L14489` → after: `L14991-L15023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R14991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L14991-L15023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L14991-L15023) · [Before (L14431-L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14431-L14489)

```diff
-     Mv(qv = {}, gv = ["=4aYLO2*r(yV?(a", "6cKa)B}oErA;BGU9<fRf&`1T9.@I)(o@{;h@Z+ZXl", "XU6_Xb&*W#4j{h", "]msPz6RdJ1cpb<S.R;s>|(wXmwP3T4.0osS;1m?=s#v/)~@Q7Ds>wmJA", "?qay{{~Yq_$z2h", 'ds@V4gx3"?!X%15zI7`[X"V*(Up+%#AQ|cO~/>^n9.SF,WokXpG/.', '"9B@+^O=>DUf3"$', "J7W~Xr:", "b;Z;#+CzPU … [truncated]
-         Mv(xx[yv[4]] = yv[0], xx[-yv[8]] = [function() {
-           return globalThis
-         }, function() {
-           return global
-         }, function() {
-           return window
-         }, function() {
-           return new Function("return this")()
-         }], xx[yv[5]] = yv[11], xx[yv[6]] = []);
-         try {
-           Mv(xx[yv[5]] = Object, xx[yv[6]][yv[20]]("".__proto__.constructor.name))
-         } catch (gv) {}
-         xx: for (xx[-yv[7]] = yv[0]; xx[-yv[7]] < xx[-yv[8]][yv[4]]; xx[-yv[7]]++) try {
-           for (xx[yv[5]] = xx[-yv[8]][xx[-yv[7]]](), xx[yv[9]] = yv[0]; xx[yv[9]] < xx[yv[6]][yv[4]]; xx[yv[9]]++)
-             if (typeof xx[yv[5]][xx[yv[6]][xx[yv[9]]]] === yv[10]) continue xx;
- ... (43 more removed lines; see GitHub link above)
+     sr({}, ['7aU`~1|_vz,LM"_!076zMx9J_nW)NXR_YI5[S8vwxG', "[,Cs9g6", "Y_gFlk4Th9sK(PDN7=>", "l%KFL~b5h&/yR0Z_3W>PeUNZp{(V/{i^Hh](eBn+GuF)k>", '+"a_wgm+k?12D"^otDp=H1Vt3&/d[o+X!]!XA(F/ERSyji[', ":MsaZtc52Bt|D0Pou4YaE(XT;{xA&N+", "{z#[vIu(z%~3I{{Gn86j5rz+s<s%koi^_uv`te@K!9", "xDP|! … [truncated]
+       sr(TT[zr[4]] = zr[0], TT[zr[7]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], TT[zr[1]] = zr[11], TT[zr[5]] = []);
+       try {
+         sr(TT[zr[1]] = Object, TT[zr[5]][zr[21]]("".__proto__.constructor.name))
+       } catch (wT) {}
+       TT: for (TT[zr[6]] = zr[0]; TT[zr[6]] < TT[zr[7]][zr[4]]; TT[zr[6]]++) try {
+         for (TT[zr[1]] = TT[zr[7]][TT[zr[6]]](), TT[zr[8]] = zr[0]; TT[zr[8]] < TT[zr[5]][zr[4]]; TT[zr[8]]++)
+           if (typeof TT[zr[1]][TT[zr[5]][TT[zr[8]]]] === zr[9]) continue TT;
+ ... (17 more added lines; see GitHub link above)
```

#### 1654. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14494` → after: `L15028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15028) · [Before (L14494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14494)

```diff
-           xx: Hx,
+           AN: NT,
```

#### 1655. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14501` → after: `L15035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15035) · [Before (L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14501)

```diff
-           } = rx[vx], Bx = mH.d.getTexture(`${Ex}${vx}_Atlas`, OH.i.LIFEFORM_ATLAS).url, {
+           } = yT[rT], xT = CN.d.getTexture(`${wT}${rT}_Atlas`, IN.i.LIFEFORM_ATLAS).url, {
```

#### 1656. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14504-L14505` → after: `L15038-L15039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15038-L15039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15038-L15039) · [Before (L14504-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14504-L14505)

```diff
-             name: `${Ex}${vx}SpriteSheet`,
-             xx: Hx,
+             name: `${wT}${rT}SpriteSheet`,
+             AN: NT,
```

#### 1657. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14513` → after: `L15047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15047) · [Before (L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14513)

```diff
-                 samplingMode: NH.g.nearestNearestMipLinear,
+                 samplingMode: Td.c.nearestNearestMipLinear,
```

#### 1658. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14522` → after: `L15056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15056) · [Before (L14522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14522)

```diff
-               (0, sv.b)(Ex, xx, 1, 1), (0, yK.p)(Ex, xB.e), (0, EB.d)(Ex, (0, hx.e)().Op), (0, HB.e)(Ex), (0, yK.K)(Ex)
+               (0, Qr.e)(wT, TT, 1, 1), (0, nd.k)(wT, Hr.c), (0, Tx.e)(wT, (0, mT.e)().Hh), (0, wx.d)(wT), (0, nd.B)(wT)
```

#### 1659. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14531` → after: `L15065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15065) · [Before (L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14531)

```diff
-         if (!Kx) return void console.error(`No texture metadata found for variation "${Hx}" of mob type "${Ex}"`);
+         if (!dT) return void console.error(`No texture metadata found for variation "${NT}" of mob type "${wT}"`);
```

#### 1660. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14547` → after: `L15081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15081) · [Before (L14547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14547)

```diff
-     const vB = [1, 2, 0, "h", "c", 9, 8, "e", 6, 219, 255, "length", "d", 167, 98, "undefined", void 0, 4, 118, "b", "a", 63, "fromCodePoint", 7, 12, "push", 210, 20, 91, 5, 39, 8191, 88, 13, 14, 234, "f", null, 46, 166, 10, 41, 82, 11, 140, "i", 86, 69, !0, !1, 128, 67, "j", "g" … [truncated]
+     const yx = ["b", 0, 1, "h", "c", 178, 231, 244, 68, "f", 151, 8, 255, "length", 2, "d", 148, 4, "undefined", void 0, 196, "a", 63, 6, "fromCodePoint", 7, 12, "push", 3, 36, "g", 91, 224, 8191, 88, 13, 14, 76, 9, 5, 60, 203, "e", 121, 43, 172, 242, 197, null, 82, 225, 127, 128 … [truncated]
```

#### 1661. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14550` → after: `L15084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15084) · [Before (L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14550)

```diff
-       return xx[vB[11]] = vB[0], typeof Lv !== vB[15] && Lv ? (new Lv).decode(new Ov(xx[vB[2]])) : typeof Wv !== vB[15] && Wv ? Wv.from(xx[vB[2]]).toString("utf-8") : Nv(xx[vB[2]])
+       return TT[yx[13]] = yx[2], typeof vr !== yx[18] && vr ? (new vr).decode(new Jr(TT[yx[1]])) : typeof Or !== yx[18] && Or ? Or.from(TT[yx[1]]).toString("utf-8") : Ir(TT[yx[1]])
```

#### 1662. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14558-L14559` → after: `L15092-L15093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15092-L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15092-L15093) · [Before (L14558-L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14558-L14559)

```diff
-     fB(Jv = {}, ev = ['%|oL*Sq%COx=A<T|gJU6$80V[|E@:Jg"w29?TH^u$s!7|}O', "a9sFw~i76O4B9M[&)nyXlc?|GOa:fL*L.SGX^<vYM!u4/Rc&l5(6o@YUi5i", "~SA?6/px)]{3c9Yrc:BFe8]0Z", 'Lf7n?c2Il+.RLS{"dt.;bzRDTF(?NarkRzT`JgbOtvKGU1qXlQ25', 'n*+7(#oTl;Z~7P#6#G/De7_VyapE"Sg"f6*yd@qI%3%*fLa', "ftC`#VP … [truncated]
-       fB(xx[vB[11]] = vB[2], xx[-vB[13]] = [function() {
+     Yx(ar = {}, pr = ["LNjZ}twpm.9fWnWvS8~5RX&z=xpxXElY^<RYWXdp5", 'FfN<tj:R+05wSnVWop"2VL|=2$&J<hZ"1|nB8jd3;6kZe7', "RbuOvhgvelge8|Td5%Y3iT^e&^_:;", "0<ZO5`YklTIW?N^JOxZ2XjGb/J7UE|S(v[%X[*.{_HDG9>", '3oI3W[+kO8eAJ>u"LP2&j.AYK:|Xzq>^z$b*{9vke$~#Wn$d>dDN?E?@|', ";:Ob{[7_v8(AyQuvJp … [truncated]
+       Yx(TT[yx[13]] = yx[1], TT[yx[16]] = [function() {
```

#### 1663. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14567` → after: `L15101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15101) · [Before (L14567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14567)

```diff
-       }], xx[vB[0]] = vB[16], xx[vB[4]] = []);
+       }], TT[yx[2]] = yx[19], TT[yx[14]] = []);
```

#### 1664. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14569` → after: `L15103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15103) · [Before (L14569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14569)

```diff
-         fB(xx[vB[0]] = Object, xx[vB[4]][vB[25]]("".__proto__.constructor.name))
+         Yx(TT[yx[2]] = Object, TT[yx[14]][yx[27]]("".__proto__.constructor.name))
```

#### 1665. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14571-L14574` → after: `L15105-L15108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15105-L15108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15105-L15108) · [Before (L14571-L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14571-L14574)

```diff
-       xx: for (xx[vB[12]] = vB[2]; xx[vB[12]] < xx[-vB[13]][vB[11]]; xx[vB[12]]++) try {
-         for (xx[vB[0]] = xx[-vB[13]][xx[vB[12]]](), xx[-vB[14]] = vB[2]; xx[-vB[14]] < xx[vB[4]][vB[11]]; xx[-vB[14]]++)
-           if (typeof xx[vB[0]][xx[vB[4]][xx[-vB[14]]]] === vB[15]) continue xx;
-         return xx[vB[0]]
+       TT: for (TT[yx[15]] = yx[1]; TT[yx[15]] < TT[yx[16]][yx[13]]; TT[yx[15]]++) try {
+         for (TT[yx[2]] = TT[yx[16]][TT[yx[15]]](), TT[yx[17]] = yx[1]; TT[yx[17]] < TT[yx[14]][yx[13]]; TT[yx[17]]++)
+           if (typeof TT[yx[2]][TT[yx[14]][TT[yx[17]]]] === yx[18]) continue TT;
+         return TT[yx[2]]
```

#### 1666. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14576-L14579` → after: `L15110-L15112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15110-L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15110-L15112) · [Before (L14576-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14576-L14579)

```diff
-       return xx[vB[0]] || this
-     }() || {}, Lv = mv.TextDecoder, Ov = mv.Uint8Array, Wv = mv.Rp, iv = mv.String || String, zv = mv.Array || Array, Nv = function() {
-       var xx, Ex, Hx = new zv(vB[50]);
-       return fB(xx = iv[vB[22]] || iv.fromCharCode, Ex = []),
+       return TT[yx[2]] || this
+     }() || {}, vr = nr.TextDecoder, Jr = nr.Uint8Array, Or = nr.Uh, Cr = nr.String || String, Zr = nr.Array || Array, Ir = function(...TT) {
+       return Yx(TT[yx[13]] = yx[1], TT[-yx[17]] = new Zr(yx[52]), TT[-yx[7]] = Cr[yx[24]] || Cr.fromCharCode, TT[yx[4]] = []),
```

#### 1667. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14581-L14582` → after: `L15114-L15115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15114-L15115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15114-L15115) · [Before (L14581-L14582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14581-L14582)

```diff
-           for (fB(Kx[vB[11]] = vB[0], Kx[vB[20]] = vB[16], Kx[vB[19]] = vB[16], Kx[vB[18]] = Kx[vB[2]][vB[11]], Ex[vB[11]] = vB[2]), Kx[vB[17]] = vB[2]; Kx[vB[17]] < Kx[vB[18]];) fB(Kx[vB[19]] = Kx[vB[2]][Kx[vB[17]]++], Kx[vB[19]] <= vB[63] ? Kx[vB[20]] = Kx[vB[19]] : Kx[vB[19]]  … [truncated]
-           return Ex.join("")
+           for (Yx(wT[yx[13]] = yx[2], wT[yx[21]] = yx[19], wT[-yx[20]] = yx[19], wT[yx[4]] = wT[yx[1]][yx[13]], TT[yx[4]][yx[13]] = yx[1]), wT[yx[15]] = yx[1]; wT[yx[15]] < wT[yx[4]];) Yx(wT[-yx[20]] = wT[yx[1]][wT[yx[15]]++], wT[-yx[20]] <= yx[51] ? wT[yx[21]] = wT[-yx[20]] : wT … [truncated]
+           return TT[yx[4]].join("")
```

#### 1668. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14586-L14589` → after: `L15119-L15122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15119-L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15119-L15122) · [Before (L14586-L14589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14586-L14589)

```diff
-         return xx[vB[11]] = vB[0], typeof Jv[xx[vB[2]]] === vB[15] ? Jv[xx[vB[2]]] = function(...xx) {
-           for (fB(xx[vB[11]] = vB[0], xx[vB[20]] = 'ezRKSFCHgaBqUfsOMmXQYrt{T|:N5IndWioAbhP$Ek)u&]J`!pcD<Z/lv3Vj_2G6Lw9"+,1;*y48.#>}(@=?0^[x~7%', xx[vB[1]] = "" + (xx[vB[2]] || ""), xx[vB[4]] = xx[vB[1]].length, xx[vB[17]] = [], xx[vB[29]] = vB[2], xx[vB[30]] = vB[2], xx[vB[27]]  … [truncated]
-             if (xx[-vB[26]] = xx[vB[20]].indexOf(xx[vB[1]][xx[vB[6]]]), xx[-vB[26]] !== -vB[0])
-               if (xx[vB[27]] < vB[2]) xx[vB[27]] = xx[-vB[26]];
+         return TT[yx[13]] = yx[2], typeof ar[TT[yx[1]]] === yx[18] ? ar[TT[yx[1]]] = function(...TT) {
+           for (Yx(TT[yx[13]] = yx[2], TT[yx[21]] = 'NkP[ZIBqCtTJVeEbcdg730]m^"5Y)n>L1G`$6sS.xhow~#9}+|:vQUF%H@2(_WR=jDiy,AK*z/4X!pfu;lM?8rOa{&<', TT[yx[14]] = "" + (TT[yx[1]] || ""), TT[yx[28]] = TT[yx[14]].length, TT[yx[17]] = [], TT[yx[32]] = yx[1], TT[yx[23]] = yx[1], TT[yx[30 … [truncated]
+             if (TT[-yx[29]] = TT[yx[21]].indexOf(TT[yx[14]][TT[yx[11]]]), TT[-yx[29]] !== -yx[2])
+               if (TT[yx[30]] < yx[1]) TT[yx[30]] = TT[-yx[29]];
```

#### 1669. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14591` → after: `L15124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15124) · [Before (L14591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14591)

```diff
-                 fB(xx[vB[27]] += xx[-vB[26]] * vB[28], xx[vB[29]] |= xx[vB[27]] << xx[vB[30]], xx[vB[30]] += (xx[vB[27]] & vB[31]) > vB[32] ? vB[33] : vB[34]);
+                 Yx(TT[yx[30]] += TT[-yx[29]] * yx[31], TT[yx[32]] |= TT[yx[30]] << TT[yx[23]], TT[yx[23]] += (TT[yx[30]] & yx[33]) > yx[34] ? yx[35] : yx[36]);
```

#### 1670. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14593-L14605` → after: `L15126-L15134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15126-L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15126-L15134) · [Before (L14593-L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14593-L14605)

```diff
-                   fB(xx[vB[17]].push(xx[vB[29]] & vB[10]), xx[vB[29]] >>= vB[6], xx[vB[30]] -= vB[6])
-                 } while (xx[vB[30]] > vB[23]);
-                 xx[vB[27]] = -vB[0]
-               } return xx[vB[27]] > -vB[0] && xx[vB[17]].push((xx[vB[29]] | xx[vB[27]] << xx[vB[30]]) & vB[10]), BB(xx[vB[17]])
-         }(ev[xx[vB[2]]]) : Jv[xx[vB[2]]]
-       }
-       if ([][vB[11]] = vB[2], xx(95) in oB && function(...xx) {
-           function Ex() {}
-           xx[vB[11]] = vB[2], fB(xx[vB[41]] = function(...xx) {
-             for (fB(xx[vB[11]] = vB[1], xx[vB[1]] = vB[2], xx[-vB[38]] = vB[2], xx[vB[4]] = new Ex(vB[2]), xx[-vB[39]] = xx[vB[4]], xx[-vB[35]] = xx[vB[2]], xx[vB[36]] = xx[vB[0]]); xx[-vB[35]] !== vB[37] || xx[vB[36]] !== vB[37];) fB(xx[-vB[38]] = (xx[-vB[35]] ? xx[-vB[35]].val  … [truncated]
-             return xx[vB[1]] && (xx[-vB[39]].next = new Ex(xx[vB[1]])), xx[vB[4]].next
-           }, console.log(xx[vB[41]]))
-         }(), vB[48]) {
+                   Yx(TT[yx[17]].push(TT[yx[32]] & yx[12]), TT[yx[32]] >>= yx[11], TT[yx[23]] -= yx[11])
+                 } while (TT[yx[23]] > yx[25]);
+                 TT[yx[30]] = -yx[2]
+               } return TT[yx[30]] > -yx[2] && TT[yx[17]].push((TT[yx[32]] | TT[yx[30]] << TT[yx[23]]) & yx[12]), rx(TT[yx[17]])
+         }(pr[TT[yx[1]]]) : ar[TT[yx[1]]]
+       }
+       if ([][yx[13]] = yx[1], TT(117) + "9" in xx && function(...TT) {
+           TT[yx[13]] = yx[1]
+         }(), yx[53]) {
```

#### 1671. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14607-L14609` → after: `L15136-L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15136-L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15136-L15138) · [Before (L14607-L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14607-L14609)

```diff
-           for (fB(xx[vB[11]] = vB[0], xx[vB[0]] = '&!=1^v.@r,hEn4T$X>HqJpW0a*;O]_M2Q{kcK<R%#CYoji3B7FP:A`uz8m~?gUbG[V"Z5}6eLIS(|9D/xt)yNwls+df', xx[vB[42]] = "" + (xx[vB[2]] || ""), xx[vB[43]] = xx[vB[42]].length, xx[vB[44]] = [], xx[vB[29]] = vB[2], xx[vB[8]] = vB[2], xx[-vB[29] … [truncated]
-             if (xx[vB[38]] = xx[vB[0]].indexOf(xx[vB[42]][xx[vB[3]]]), xx[vB[38]] !== -vB[0])
-               if (xx[-vB[29]] < vB[2]) xx[-vB[29]] = xx[vB[38]];
+           for (Yx(TT[yx[13]] = yx[2], TT[yx[2]] = 'LuHbAaiUeRpJKQX<nz{lT(=*4j[f`tF1o8+&W.I0Y,v%@7_P!}s$MB?>Zwd~V:9km)2#qyGc3D;"C]|g^NESx/rh5O6', TT[yx[14]] = "" + (TT[yx[1]] || ""), TT[yx[4]] = TT[yx[14]].length, TT[yx[17]] = [], TT[yx[39]] = yx[1], TT[yx[23]] = yx[1], TT[yx[30]] … [truncated]
+             if (TT[yx[41]] = TT[yx[2]].indexOf(TT[yx[14]][TT[yx[3]]]), TT[yx[41]] !== -yx[2])
+               if (TT[yx[30]] < yx[1]) TT[yx[30]] = TT[yx[41]];
```

#### 1672. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14611` → after: `L15140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15140) · [Before (L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14611)

```diff
-                 fB(xx[-vB[29]] += xx[vB[38]] * vB[28], xx[vB[29]] |= xx[-vB[29]] << xx[vB[8]], xx[vB[8]] += (xx[-vB[29]] & vB[31]) > vB[32] ? vB[33] : vB[34]);
+                 Yx(TT[yx[30]] += TT[yx[41]] * yx[31], TT[yx[39]] |= TT[yx[30]] << TT[yx[23]], TT[yx[23]] += (TT[yx[30]] & yx[33]) > yx[34] ? yx[35] : yx[36]);
```

#### 1673. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14613-L14616` → after: `L15142-L15149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15142-L15149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15142-L15149) · [Before (L14613-L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14613-L14616)

```diff
-                   fB(xx[vB[44]].push(xx[vB[29]] & vB[10]), xx[vB[29]] >>= vB[6], xx[vB[8]] -= vB[6])
-                 } while (xx[vB[8]] > vB[23]);
-                 xx[-vB[29]] = -vB[0]
-               } return xx[-vB[29]] > -vB[0] && xx[vB[44]].push((xx[vB[29]] | xx[-vB[29]] << xx[vB[8]]) & vB[10]), BB(xx[vB[44]])
+                   Yx(TT[yx[17]].push(TT[yx[39]] & yx[12]), TT[yx[39]] >>= yx[11], TT[yx[23]] -= yx[11])
+                 } while (TT[yx[23]] > yx[25]);
+                 TT[yx[30]] = -yx[2]
+               } return TT[yx[30]] > -yx[2] && TT[yx[17]].push((TT[yx[39]] | TT[yx[30]] << TT[yx[23]]) & yx[12]), rx(TT[yx[17]])
+         }
+ 
+         function NT(...TT) {
+           return TT[yx[13]] = yx[2], typeof ar[TT[yx[1]]] === yx[18] ? ar[TT[yx[1]]] = wT(pr[TT[yx[1]]]) : ar[TT[yx[1]]]
```

#### 1674. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14620` → after: `L15153-L15165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15153-L15165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15153-L15165) · [Before (L14620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14620)

```diff
-           return xx[vB[11]] = vB[0], typeof Jv[xx[vB[2]]] === vB[15] ? Jv[xx[vB[2]]] = Ex(ev[xx[vB[2]]]) : Jv[xx[vB[2]]]
+           Yx(TT[yx[13]] = yx[1], TT[yx[25]] = function(...TT) {
+             for (Yx(TT[yx[13]] = yx[2], TT[yx[2]] = TT[yx[1]].length, TT[yx[0]] = [], TT[yx[28]] = yx[1], TT[yx[15]] = yx[1], TT[yx[1]].sort(((TT, wT) => TT - wT))), TT[yx[42]] = yx[1]; TT[yx[42]] < TT[yx[2]]; TT[yx[42]]++)
+               if (!(TT[yx[42]] > yx[1] && TT[yx[1]][TT[yx[42]]] === TT[yx[1]][TT[yx[42]] - yx[2]]))
+                 for (Yx(TT[yx[28]] = TT[yx[42]] + yx[2], TT[yx[15]] = TT[yx[2]] - yx[2]); TT[yx[28]] < TT[yx[15]];)
+                   if (TT[yx[1]][TT[yx[42]]] + TT[yx[1]][TT[yx[28]]] + TT[yx[1]][TT[yx[15]]] < yx[1]) TT[yx[28]]++;
+                   else if (TT[yx[1]][TT[yx[42]]] + TT[yx[1]][TT[yx[28]]] + TT[yx[1]][TT[yx[15]]] > yx[1]) TT[yx[15]]--;
+             else {
+               for (TT[yx[0]].push([TT[yx[1]][TT[yx[42]]], TT[yx[1]][TT[yx[28]]], TT[yx[1]][TT[yx[15]]]]); TT[yx[28]] < TT[yx[15]] && TT[yx[1]][TT[yx[28]]] === TT[yx[1]][TT[yx[28]] + yx[2]];) TT[yx[28]]++;
+               for (; TT[yx[28]] < TT[yx[15]] && TT[yx[1]][TT[yx[15]]] === TT[yx[1]][TT[yx[15]] - yx[2]];) TT[yx[15]]--;
+               Yx(TT[yx[28]]++, TT[yx[15]]--)
+             }
+             return TT[yx[0]]
+           }, console.log(TT[yx[25]]))
```

#### 1675. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14622-L14624` → after: `L15167-L15191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15167-L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15167-L15191) · [Before (L14622-L14624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14622-L14624)

```diff
-         let Kx = vB[49];
-         fB(setInterval((() => {
-           if (!Kx && (0, hx[vB[7]])()) {
+         TT(120) in xx && dT();
+         let yT = yx[54];
+         Yx(setInterval(((...TT) => {
+           if (TT[yx[13]] = yx[1], function(...TT) {
+               return TT[yx[13]] = yx[2], typeof ar[TT[yx[1]]] === yx[18] ? ar[TT[yx[1]]] = function(...TT) {
+                 for (Yx(TT[yx[13]] = yx[2], TT[yx[2]] = 'wMAZjODg;!rVak[?K(Hn"B$hLYi8T}+GRP@vCo~x>uSX{`m)z*1:IQF67yd|,cEJ2N5e4/.U]l9=W3p&b0#%s<tf^_q', TT[yx[43]] = "" + (TT[yx[1]] || ""), TT[yx[28]] = TT[yx[43]].length, TT[yx[15]] = [], TT[yx[11]] = yx[1], TT[yx[44]] = yx[1], TT[ … [truncated]
+                   if (TT[yx[38]] = TT[yx[2]].indexOf(TT[yx[43]][TT[yx[3]]]), TT[yx[38]] !== -yx[2])
+                     if (TT[yx[30]] < yx[1]) TT[yx[30]] = TT[yx[38]];
+                     else {
+                       Yx(TT[yx[30]] += TT[yx[38]] * yx[31], TT[yx[11]] |= TT[yx[30]] << TT[yx[44]], TT[yx[44]] += (TT[yx[30]] & yx[33]) > yx[34] ? yx[35] : yx[36]);
+                       do {
+                         Yx(TT[yx[15]].push(TT[yx[11]] & yx[12]), TT[yx[11]] >>= yx[11], TT[yx[44]] -= yx[11])
+                       } while (TT[yx[44]] > yx[25]);
+                       TT[yx[30]] = -yx[2]
+                     } return TT[yx[30]] > -yx[2] && TT[yx[15]].push((TT[yx[11]] | TT[yx[30]] << TT[yx[44]]) & yx[12]), rx(TT[yx[15]])
+               }(pr[TT[yx[1]]]) : ar[TT[yx[1]]]
+ ... (9 more added lines; see GitHub link above)
```

#### 1676. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14626-L14628` → after: `L15193-L15195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15193-L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15193-L15195) · [Before (L14626-L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14626-L14628)

```diff
-               for (fB(xx[vB[11]] = vB[0], xx[-vB[13]] = 'bKPvjl;1:d,}(*fHtrQG{9uV_?.C4)+L7i<eq>Og"xU&h38E~nNBR=p[F]Jy%X$DsY`k|26@#cWoSwzI0!Z5^/ATaMm', xx[vB[19]] = "" + (xx[vB[2]] || ""), xx[vB[4]] = xx[vB[19]].length, xx[vB[12]] = [], xx[vB[7]] = vB[2], xx[vB[47]] = vB[2], xx[vB … [truncated]
-                 if (xx[vB[45]] = xx[-vB[13]].indexOf(xx[vB[19]][xx[vB[3]]]), xx[vB[45]] !== -vB[0])
-                   if (xx[vB[46]] < vB[2]) xx[vB[46]] = xx[vB[45]];
+               for (Yx(TT[yx[13]] = yx[2], TT[yx[2]] = 'n.ZeVhqHYIfirQbsDjLdCJtTcRFKlXUpENGBmSAaW6oPO4M?}kg[^u`*v0:2w9;x+>~@%/87z{5_y=$3<"(1|]!#)&,', TT[yx[14]] = "" + (TT[yx[1]] || ""), TT[yx[28]] = TT[yx[14]].length, TT[yx[15]] = [], TT[yx[39]] = yx[1], TT[yx[23]] = yx[1], TT[yx … [truncated]
+                 if (TT[-yx[47]] = TT[yx[2]].indexOf(TT[yx[14]][TT[yx[11]]]), TT[-yx[47]] !== -yx[2])
+                   if (TT[yx[25]] < yx[1]) TT[yx[25]] = TT[-yx[47]];
```

#### 1677. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14630` → after: `L15197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15197) · [Before (L14630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14630)

```diff
-                     fB(xx[vB[46]] += xx[vB[45]] * vB[28], xx[vB[7]] |= xx[vB[46]] << xx[vB[47]], xx[vB[47]] += (xx[vB[46]] & vB[31]) > vB[32] ? vB[33] : vB[34]);
+                     Yx(TT[yx[25]] += TT[-yx[47]] * yx[31], TT[yx[39]] |= TT[yx[25]] << TT[yx[23]], TT[yx[23]] += (TT[yx[25]] & yx[33]) > yx[34] ? yx[35] : yx[36]);
```

#### 1678. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14632-L14635` → after: `L15199-L15202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15199-L15202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15199-L15202) · [Before (L14632-L14635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14632-L14635)

```diff
-                       fB(xx[vB[12]].push(xx[vB[7]] & vB[10]), xx[vB[7]] >>= vB[6], xx[vB[47]] -= vB[6])
-                     } while (xx[vB[47]] > vB[23]);
-                     xx[vB[46]] = -vB[0]
-                   } return xx[vB[46]] > -vB[0] && xx[vB[12]].push((xx[vB[7]] | xx[vB[46]] << xx[vB[47]]) & vB[10]), BB(xx[vB[12]])
+                       Yx(TT[yx[15]].push(TT[yx[39]] & yx[12]), TT[yx[39]] >>= yx[11], TT[yx[23]] -= yx[11])
+                     } while (TT[yx[23]] > yx[25]);
+                     TT[yx[25]] = -yx[2]
+                   } return TT[yx[25]] > -yx[2] && TT[yx[15]].push((TT[yx[39]] | TT[yx[25]] << TT[yx[23]]) & yx[12]), rx(TT[yx[15]])
```

#### 1679. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14639` → after: `L15206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15206) · [Before (L14639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14639)

```diff
-               return xx[vB[11]] = vB[0], typeof Jv[xx[vB[2]]] === vB[15] ? Jv[xx[vB[2]]] = Ex(ev[xx[vB[2]]]) : Jv[xx[vB[2]]]
+               return TT[yx[13]] = yx[2], typeof ar[TT[yx[1]]] === yx[18] ? ar[TT[yx[1]]] = wT(pr[TT[yx[1]]]) : ar[TT[yx[1]]]
```

#### 1680. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14642-L14649` → after: `L15226-L15233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15226-L15233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15226-L15233) · [Before (L14642-L14649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14642-L14649)

```diff
-               l7: xx(vB[60]),
-               [xx(97) + Hx(vB[14]) + "15"]: Hx(99) + Hx(100),
-               bq: Hx(101),
-               "1j": Hx(102) + Hx(103),
-               [Hx(104)]: Hx(105) + "j9",
-               [Hx(106) + Hx(vB[57]) + "6"]: Hx(108) + "qx",
-               "1n": Hx(109),
-               [Hx(110) + Hx(111)]: Hx(112) + vB[19]
+               l7: NT(123),
+               [NT(124) + NT(125) + "15"]: NT(126) + NT(yx[51]),
+               bq: NT(yx[52]),
+               "1j": NT(129) + NT(130),
+               [NT(131)]: NT(132) + "j9",
+               [NT(yx[63]) + NT(134) + "6"]: NT(135) + "qx",
+               "1n": NT(136),
+               [NT(137) + NT(138)]: NT(139) + yx[0]
```

#### 1681. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14651` → after: `L15235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15235) · [Before (L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14651)

```diff
-             fB(Kx = vB[48], (0, px[Hx(113)])(Px.ac, rx))
+             Yx(yT = yx[53], (0, hT[NT(140)])(WT.ec, rT))
```

#### 1682. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14653-L14654` → after: `L15237-L15238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15237-L15238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15237-L15238) · [Before (L14653-L14654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14653-L14654)

```diff
-         }), 12688), (0, px[Hx(114) + Hx(115)])((() => {
-           Kx = vB[49]
+         }), 10687), (0, hT[NT(141) + NT(142)])((() => {
+           yT = yx[54]
```

#### 1683. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14658` → after: `L15242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15242) · [Before (L14658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14658)

```diff
-       if (vB[48]) {
+       if (yx[53]) {
```

#### 1684. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14660-L14662` → after: `L15244-L15246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15244-L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15244-L15246) · [Before (L14660-L14662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14660-L14662)

```diff
-           for (fB(xx[vB[11]] = vB[0], xx[vB[20]] = '=JOYtq_lhr^5e,$<g%x0~.D:y@L3A(oVw6k8!?"+4d>BQ;SC[97ac}|vjNZHUMu2#i])TKG/pE*&Ibmn{XFf1zRWPs`', xx[vB[1]] = "" + (xx[vB[2]] || ""), xx[vB[4]] = xx[vB[1]].length, xx[vB[12]] = [], xx[vB[50]] = vB[2], xx[vB[8]] = vB[2], xx[-vB[13]]  … [truncated]
-             if (xx[vB[52]] = xx[vB[20]].indexOf(xx[vB[1]][xx[vB[51]]]), xx[vB[52]] !== -vB[0])
-               if (xx[-vB[13]] < vB[2]) xx[-vB[13]] = xx[vB[52]];
+           for (Yx(TT[yx[13]] = yx[2], TT[yx[21]] = '*idDnCNR^jkrSF1B$]QPzh@;fA3}mg.tw4)6<?L#pJHxE!=X&GW(7Tov25e~y`/buY+VU0a9lq,M|Z%8c_OK[I:"s>{', TT[yx[14]] = "" + (TT[yx[1]] || ""), TT[yx[28]] = TT[yx[14]].length, TT[yx[55]] = [], TT[-yx[56]] = yx[1], TT[yx[23]] = yx[1], TT[yx[2 … [truncated]
+             if (TT[yx[57]] = TT[yx[21]].indexOf(TT[yx[14]][TT[yx[3]]]), TT[yx[57]] !== -yx[2])
+               if (TT[yx[25]] < yx[1]) TT[yx[25]] = TT[yx[57]];
```

#### 1685. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L14664` → after: `L15248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R15248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L15248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L15248) · [Before (L14664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L14664)

```diff
-                 fB(xx[-vB[13]] += xx[vB[52]] * vB[28], xx[vB[50]] |= xx[-vB[13]] << xx[vB[8]], xx[vB[8]] += (xx[-vB[13]] & vB[31]) > vB[32] ? vB[33] : vB[34]);
+                 Yx(TT[yx[25]] += TT[yx[57]] * yx[31], TT[-yx[56]] |= TT[yx[25]] << TT[yx[23]], TT[yx[23]] += (TT[yx[25]] & yx[33]) > yx[34] ? yx[35] : yx[36]);
```
